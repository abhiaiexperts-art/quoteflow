"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Printer,
  ChevronDown,
  Loader2,
  Trash2,
  ArrowLeft,
  FileText,
  CheckCircle2,
} from "lucide-react";
import { updateInvoiceStatus, deleteInvoice } from "@/actions/invoices";
import type { InvoiceStatus } from "@/types";
import { toast } from "@/components/ui/toast";

interface Props {
  invoiceId: string;
  currentStatus: InvoiceStatus;
  quoteId?: string | null;
  quoteNumber?: string | null;
}

export function InvoiceActionsBar({
  invoiceId,
  currentStatus,
  quoteId,
  quoteNumber,
}: Props) {
  const router = useRouter();
  const [status, setStatus] = useState<InvoiceStatus>(currentStatus);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function handleStatusChange(newStatus: InvoiceStatus) {
    setUpdating(true);
    const res = await updateInvoiceStatus(invoiceId, newStatus);
    setUpdating(false);

    if (res.success) {
      setStatus(newStatus);
      toast.success(`Invoice status updated to ${newStatus}`);
      router.refresh();
    } else {
      toast.error(res.error || "Failed to update status");
    }
  }

  async function handleDelete() {
    setDeleting(true);
    const res = await deleteInvoice(invoiceId);
    setDeleting(false);

    if (res.success) {
      toast.success("Invoice deleted");
      router.push("/invoices");
    } else {
      toast.error(res.error || "Failed to delete invoice");
      setConfirmDelete(false);
    }
  }

  function handlePrint() {
    window.print();
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 print:hidden mb-6">
      {/* Back button */}
      <div className="flex items-center gap-2">
        <Link
          href="/invoices"
          className="inline-flex items-center gap-1.5 text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Invoices</span>
        </Link>
        {quoteId && quoteNumber && (
          <>
            <span className="text-[var(--color-hairline)]">•</span>
            <Link
              href={`/quotes/${quoteId}`}
              className="inline-flex items-center gap-1 text-xs text-[var(--color-primary)] hover:underline"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Quote {quoteNumber}</span>
            </Link>
          </>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-2">
        {/* Print / Save PDF */}
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)] transition-colors cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5 text-[var(--color-muted)]" />
          <span>Print / PDF</span>
        </button>

        {/* Quick Mark Paid */}
        {status !== "paid" && (
          <button
            type="button"
            onClick={() => handleStatusChange("paid")}
            disabled={updating}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[var(--radius-md)] bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 transition-colors shadow-xs cursor-pointer disabled:opacity-50"
          >
            {updating ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <CheckCircle2 className="w-3.5 h-3.5" />
            )}
            <span>Mark as Paid</span>
          </button>
        )}

        {/* Status Dropdown */}
        <div className="relative inline-flex items-center">
          <select
            value={status}
            onChange={(e) => handleStatusChange(e.target.value as InvoiceStatus)}
            disabled={updating}
            className="h-9 pl-2.5 pr-7 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-medium text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)] cursor-pointer appearance-none capitalize"
          >
            <option value="draft">Status: Draft</option>
            <option value="unpaid">Status: Unpaid</option>
            <option value="paid">Status: Paid</option>
            <option value="overdue">Status: Overdue</option>
            <option value="cancelled">Status: Cancelled</option>
          </select>
          <ChevronDown className="w-3 h-3 text-[var(--color-muted)] absolute right-2 pointer-events-none" />
        </div>

        {/* Delete */}
        {confirmDelete ? (
          <div className="flex items-center gap-1.5 ml-2">
            <span className="text-xs text-red-600">Delete?</span>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="h-8 px-2 rounded-[var(--radius-md)] bg-red-600 text-white text-xs font-medium hover:bg-red-700 cursor-pointer disabled:opacity-50"
            >
              {deleting ? <Loader2 className="w-3 h-3 animate-spin" /> : "Yes"}
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="h-8 px-2 text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
            >
              No
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="p-2 text-[var(--color-muted)] hover:text-red-600 transition-colors rounded-[var(--radius-md)] cursor-pointer"
            title="Delete invoice"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
