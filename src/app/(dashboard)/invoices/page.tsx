import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Receipt, Plus, DollarSign, Clock, AlertCircle, CheckCircle2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { InvoicesTable } from "@/components/invoices/invoices-table";
import type { InvoiceWithDetails } from "@/actions/invoices";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Invoices",
};

export default async function InvoicesPage() {
  const supabase = await createClient();

  const [invoicesResult, orgResult] = await Promise.all([
    supabase
      .from("invoices")
      .select(`
        *,
        customer:customers(id, name, email, phone, company, address, tax_id),
        quote:quotes(id, quote_number, title)
      `)
      .order("created_at", { ascending: false }),
    supabase.from("organizations").select("currency, quote_prefix").single(),
  ]);

  const invoices = (invoicesResult.data as unknown as InvoiceWithDetails[]) || [];
  const defaultCurrency = orgResult.data?.currency || "INR";

  // Calculate metrics
  const now = new Date();
  let totalInvoiced = 0;
  let totalPaid = 0;
  let totalUnpaid = 0;
  let totalOverdue = 0;

  invoices.forEach((inv) => {
    const amount = Number(inv.total) || 0;
    if (inv.status !== "cancelled") {
      totalInvoiced += amount;
    }

    if (inv.status === "paid") {
      totalPaid += amount;
    } else if (inv.status === "unpaid" || inv.status === "draft") {
      if (inv.due_date && new Date(inv.due_date) < now) {
        totalOverdue += amount;
      } else {
        totalUnpaid += amount;
      }
    }
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-ink)] tracking-tight">
            Invoices
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Manage billing, monitor receivables, and track paid invoices.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/invoices/new"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium hover:bg-[var(--color-primary-hover)] transition-colors self-start sm:self-auto shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Generate Invoice</span>
          </Link>
          <Link
            href="/quotes"
            className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm font-medium hover:bg-[var(--color-dash-bg)] transition-colors self-start sm:self-auto"
          >
            <span>From Quote</span>
          </Link>
        </div>
      </div>

      {/* Financial Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Invoiced */}
        <div className="p-4 rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-xs">
          <div className="flex items-center justify-between text-xs text-[var(--color-muted)] mb-2">
            <span>Total Invoiced</span>
            <Receipt className="w-4 h-4 text-[var(--color-primary)]" />
          </div>
          <div className="text-xl font-bold text-[var(--color-ink)]">
            {formatCurrency(totalInvoiced, defaultCurrency)}
          </div>
          <p className="text-[11px] text-[var(--color-muted)] mt-1">
            {invoices.length} total invoice{invoices.length === 1 ? "" : "s"}
          </p>
        </div>

        {/* Collected / Paid */}
        <div className="p-4 rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-xs">
          <div className="flex items-center justify-between text-xs text-emerald-600 dark:text-emerald-400 mb-2">
            <span>Revenue Collected</span>
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
            {formatCurrency(totalPaid, defaultCurrency)}
          </div>
          <p className="text-[11px] text-[var(--color-muted)] mt-1">
            Payments successfully settled
          </p>
        </div>

        {/* Outstanding Unpaid */}
        <div className="p-4 rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-xs">
          <div className="flex items-center justify-between text-xs text-amber-600 dark:text-amber-400 mb-2">
            <span>Awaiting Payment</span>
            <Clock className="w-4 h-4" />
          </div>
          <div className="text-xl font-bold text-amber-600 dark:text-amber-400">
            {formatCurrency(totalUnpaid, defaultCurrency)}
          </div>
          <p className="text-[11px] text-[var(--color-muted)] mt-1">
            Current open receivables
          </p>
        </div>

        {/* Overdue */}
        <div className="p-4 rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-xs">
          <div className="flex items-center justify-between text-xs text-red-600 dark:text-red-400 mb-2">
            <span>Overdue Amount</span>
            <AlertCircle className="w-4 h-4" />
          </div>
          <div className="text-xl font-bold text-red-600 dark:text-red-400">
            {formatCurrency(totalOverdue, defaultCurrency)}
          </div>
          <p className="text-[11px] text-[var(--color-muted)] mt-1">
            Past agreed due date
          </p>
        </div>
      </div>

      {/* Invoices List Table */}
      <InvoicesTable initialInvoices={invoices} defaultCurrency={defaultCurrency} />
    </div>
  );
}
