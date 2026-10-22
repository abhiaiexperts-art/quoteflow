"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Receipt,
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  ExternalLink,
  Trash2,
  Loader2,
  Check,
  ChevronRight,
  Filter,
} from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { updateInvoiceStatus, deleteInvoice, type InvoiceWithDetails } from "@/actions/invoices";
import type { InvoiceStatus } from "@/types";
import { toast } from "@/components/ui/toast";

interface Props {
  initialInvoices: InvoiceWithDetails[];
  defaultCurrency?: string;
}

export function InvoicesTable({ initialInvoices, defaultCurrency = "INR" }: Props) {
  const router = useRouter();
  const [invoices, setInvoices] = useState<InvoiceWithDetails[]>(initialInvoices);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | "all">("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Compute status counts
  const counts = useMemo(() => {
    const res = {
      all: invoices.length,
      unpaid: 0,
      paid: 0,
      overdue: 0,
      cancelled: 0,
      draft: 0,
    };
    const now = new Date();
    invoices.forEach((inv) => {
      if (inv.status === "paid") res.paid++;
      else if (inv.status === "cancelled") res.cancelled++;
      else if (inv.status === "draft") res.draft++;
      else {
        // unpaid or overdue
        if (inv.due_date && new Date(inv.due_date) < now) {
          res.overdue++;
        } else {
          res.unpaid++;
        }
      }
    });
    return res;
  }, [invoices]);

  // Filter invoices
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    const now = new Date();

    return invoices.filter((inv) => {
      // Status filter
      if (statusFilter !== "all") {
        if (statusFilter === "overdue") {
          const isOverdue = inv.status !== "paid" && inv.status !== "cancelled" && inv.due_date && new Date(inv.due_date) < now;
          if (!isOverdue) return false;
        } else if (inv.status !== statusFilter) {
          return false;
        }
      }

      // Search query
      if (q) {
        const matchNum = inv.invoice_number.toLowerCase().includes(q);
        const matchCustomer = inv.customer?.name.toLowerCase().includes(q);
        const matchCompany = inv.customer?.company?.toLowerCase().includes(q);
        const matchQuote = inv.quote?.quote_number.toLowerCase().includes(q);
        if (!matchNum && !matchCustomer && !matchCompany && !matchQuote) {
          return false;
        }
      }

      return true;
    });
  }, [invoices, search, statusFilter]);

  async function handleMarkPaid(id: string) {
    setUpdatingId(id);
    const res = await updateInvoiceStatus(id, "paid");
    setUpdatingId(null);

    if (res.success) {
      setInvoices((prev) =>
        prev.map((inv) => (inv.id === id ? { ...inv, status: "paid" } : inv))
      );
      toast.success("Invoice marked as paid!");
      router.refresh();
    } else {
      toast.error(res.error || "Failed to update status");
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    const res = await deleteInvoice(id);
    setDeletingId(null);
    setConfirmDeleteId(null);

    if (res.success) {
      setInvoices((prev) => prev.filter((inv) => inv.id !== id));
      toast.success("Invoice deleted");
      router.refresh();
    } else {
      toast.error(res.error || "Failed to delete invoice");
    }
  }

  const tabs: { label: string; value: InvoiceStatus | "all"; count: number }[] = [
    { label: "All", value: "all", count: counts.all },
    { label: "Unpaid", value: "unpaid", count: counts.unpaid },
    { label: "Paid", value: "paid", count: counts.paid },
    { label: "Overdue", value: "overdue", count: counts.overdue },
    { label: "Cancelled", value: "cancelled", count: counts.cancelled },
  ];

  return (
    <div className="space-y-4">
      {/* Controls: Search & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Filter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {tabs.map((tab) => {
            const isActive = statusFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setStatusFilter(tab.value)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-md)] text-xs font-medium transition-colors shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-[var(--color-primary)] text-white shadow-xs"
                    : "text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-dash-card)]"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[var(--color-hairline)] text-[var(--color-ink-light)]"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[var(--color-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search invoice or client..."
            className="w-full h-9 pl-9 pr-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] placeholder-[var(--color-muted)] outline-none focus:border-[var(--color-primary)] transition-colors"
          />
        </div>
      </div>

      {/* Table Container */}
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] overflow-hidden shadow-xs">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-12 h-12 rounded-xl bg-[var(--color-dash-bg)] text-[var(--color-muted)] flex items-center justify-center mx-auto mb-3">
              <Receipt className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-semibold text-[var(--color-ink)] mb-1">
              No invoices found
            </h3>
            <p className="text-xs text-[var(--color-muted)] max-w-sm mx-auto mb-4">
              {search || statusFilter !== "all"
                ? "No invoices match your selected filters. Try searching for something else or clearing filters."
                : "You don't have any invoices yet. Accept or convert an existing quotation to generate an invoice automatically."}
            </p>
            {search || statusFilter !== "all" ? (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("all");
                }}
                className="text-xs text-[var(--color-primary)] hover:underline font-medium cursor-pointer"
              >
                Clear all filters
              </button>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Link
                  href="/invoices/new"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-xs font-semibold hover:bg-[var(--color-primary-hover)] transition-colors shadow-xs"
                >
                  <Receipt className="w-3.5 h-3.5" />
                  <span>Generate Invoice</span>
                </Link>
                <Link
                  href="/quotes"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-xs font-medium hover:bg-[var(--color-dash-bg)] transition-colors"
                >
                  <span>Convert from Quote</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[var(--color-hairline)] bg-[var(--color-dash-bg)]/60 text-[var(--color-muted)]">
                  <th className="py-3 px-4 font-medium">Invoice #</th>
                  <th className="py-3 px-4 font-medium">Customer</th>
                  <th className="py-3 px-4 font-medium">Dates</th>
                  <th className="py-3 px-4 font-medium">Amount</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-hairline)]">
                {filtered.map((inv) => {
                  const isPaid = inv.status === "paid";
                  const isCancelled = inv.status === "cancelled";
                  const isOverdue =
                    !isPaid &&
                    !isCancelled &&
                    inv.due_date &&
                    new Date(inv.due_date) < new Date();

                  return (
                    <tr
                      key={inv.id}
                      className="hover:bg-[var(--color-dash-bg)]/40 transition-colors group"
                    >
                      {/* Invoice Number */}
                      <td className="py-3 px-4 font-medium">
                        <Link
                          href={`/invoices/${inv.id}`}
                          className="font-mono text-xs font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-primary)] flex items-center gap-1.5 transition-colors"
                        >
                          <Receipt className="w-3.5 h-3.5 text-[var(--color-muted)] group-hover:text-[var(--color-primary)]" />
                          <span>{inv.invoice_number}</span>
                        </Link>
                        {inv.quote && (
                          <span className="text-[10px] text-[var(--color-muted)] block mt-0.5">
                            From Quote {inv.quote.quote_number}
                          </span>
                        )}
                      </td>

                      {/* Customer */}
                      <td className="py-3 px-4">
                        <p className="font-medium text-[var(--color-ink)] truncate max-w-[180px]">
                          {inv.customer?.name || "Unknown Customer"}
                        </p>
                        {inv.customer?.company && (
                          <p className="text-[11px] text-[var(--color-muted)] truncate max-w-[180px]">
                            {inv.customer.company}
                          </p>
                        )}
                      </td>

                      {/* Dates */}
                      <td className="py-3 px-4 text-[11px]">
                        <span className="text-[var(--color-ink-light)] block">
                          Issued: {formatDate(inv.issue_date)}
                        </span>
                        {inv.due_date && (
                          <span
                            className={`block font-medium ${
                              isOverdue
                                ? "text-red-600 dark:text-red-400"
                                : "text-[var(--color-muted)]"
                            }`}
                          >
                            Due: {formatDate(inv.due_date)} {isOverdue && "(Overdue)"}
                          </span>
                        )}
                      </td>

                      {/* Amount */}
                      <td className="py-3 px-4 font-semibold text-[var(--color-ink)]">
                        {formatCurrency(Number(inv.total), inv.currency || defaultCurrency)}
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        {isPaid ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                            <CheckCircle2 className="w-3 h-3" />
                            Paid
                          </span>
                        ) : isOverdue ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20">
                            <AlertCircle className="w-3 h-3" />
                            Overdue
                          </span>
                        ) : isCancelled ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-gray-500/10 text-gray-500 border border-gray-500/20">
                            <XCircle className="w-3 h-3" />
                            Cancelled
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                            <Clock className="w-3 h-3" />
                            Unpaid
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {!isPaid && !isCancelled && (
                            <button
                              type="button"
                              onClick={() => handleMarkPaid(inv.id)}
                              disabled={updatingId === inv.id}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-[var(--radius-md)] bg-emerald-600 text-white text-[11px] font-medium hover:bg-emerald-700 transition-colors cursor-pointer disabled:opacity-50"
                              title="Mark this invoice as paid"
                            >
                              {updatingId === inv.id ? (
                                <Loader2 className="w-3 h-3 animate-spin" />
                              ) : (
                                <Check className="w-3 h-3" />
                              )}
                              <span>Paid</span>
                            </button>
                          )}

                          <Link
                            href={`/invoices/${inv.id}`}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[11px] font-medium text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)] transition-colors"
                          >
                            <span>View</span>
                            <ExternalLink className="w-3 h-3 text-[var(--color-muted)]" />
                          </Link>

                          {/* Delete action */}
                          {confirmDeleteId === inv.id ? (
                            <div className="inline-flex items-center gap-1 ml-1">
                              <button
                                type="button"
                                onClick={() => handleDelete(inv.id)}
                                disabled={deletingId === inv.id}
                                className="px-1.5 py-0.5 bg-red-600 text-white rounded text-[10px] hover:bg-red-700 cursor-pointer disabled:opacity-50"
                              >
                                {deletingId === inv.id ? (
                                  <Loader2 className="w-2.5 h-2.5 animate-spin" />
                                ) : (
                                  "Confirm"
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="text-[10px] text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer px-1"
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(inv.id)}
                              className="p-1 text-[var(--color-muted)] hover:text-red-600 transition-colors rounded cursor-pointer"
                              title="Delete invoice"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
