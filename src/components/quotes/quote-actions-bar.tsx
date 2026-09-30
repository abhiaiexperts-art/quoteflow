"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Printer, 
  Share2, 
  Edit3, 
  Trash2, 
  Check, 
  ChevronDown, 
  Loader2, 
  ExternalLink,
  Receipt,
  FileCheck2
} from "lucide-react";
import { updateQuoteStatus, deleteQuote } from "@/actions/quotes";
import type { QuoteStatus } from "@/types";
import { toast } from "@/components/ui/toast";

interface Props {
  quoteId: string;
  currentStatus: QuoteStatus;
  viewToken: string;
}

export function QuoteActionsBar({ quoteId, currentStatus, viewToken }: Props) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<QuoteStatus>(currentStatus);
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [converting, setConverting] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState<string | null>(null);

  async function handleConvertToInvoice() {
    setConverting(true);
    try {
      const res = await fetch(`/api/quotes/${quoteId}/invoice`, {
        method: "POST",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const invNum = data.invoice?.invoice_number || "Generated";
        setInvoiceNumber(invNum);
        toast.success(`Invoice ${invNum} created successfully!`);
        router.refresh();
      } else {
        toast.error(data.error || "Failed to convert quote to invoice");
      }
    } catch {
      toast.error("Error converting quote to invoice");
    } finally {
      setConverting(false);
    }
  }
  const [deleting, setDeleting] = useState(false);

  const publicUrl = typeof window !== "undefined"
    ? `${window.location.origin}/q/${viewToken}`
    : `/q/${viewToken}`;

  function handleCopyLink() {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    toast.success("Quote link copied to clipboard");
    setTimeout(() => setCopied(false), 2500);
  }

  function handlePrint() {
    window.print();
  }

  async function handleStatusChange(newStatus: QuoteStatus) {
    setLoadingStatus(true);
    const res = await updateQuoteStatus(quoteId, newStatus);
    setLoadingStatus(false);

    if (res.success) {
      setStatus(newStatus);
      toast.success(`Status updated to ${newStatus}`);
      router.refresh();
    } else {
      toast.error(res.error || "Failed to update status");
    }
  }

  async function handleDelete() {
    setDeleting(true);
    const res = await deleteQuote(quoteId);
    setDeleting(false);

    if (res.success) {
      toast.success("Quote deleted");
      router.push("/quotes");
    } else {
      toast.error(res.error || "Failed to delete quote");
      setConfirmDelete(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2 print:hidden">
      {/* Copy Public Link */}
      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)] transition-colors cursor-pointer"
        title="Copy customer view link"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-600" />
            Link Copied!
          </>
        ) : (
          <>
            <Share2 className="w-3.5 h-3.5 text-[var(--color-muted)]" />
            Share Link
          </>
        )}
      </button>

      {/* Preview Public Page */}
      <a
        href={publicUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)] transition-colors cursor-pointer"
        title="Open client-facing public view"
      >
        <ExternalLink className="w-3.5 h-3.5 text-[var(--color-muted)]" />
        Customer View
      </a>

      {/* Print / Save PDF */}
      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)] transition-colors cursor-pointer"
      >
        <Printer className="w-3.5 h-3.5 text-[var(--color-muted)]" />
        Print / PDF
      </button>

      {/* Edit Quote */}
      <Link
        href={`/quotes/${quoteId}/edit`}
        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)] transition-colors"
      >
        <Edit3 className="w-3.5 h-3.5 text-[var(--color-muted)]" />
        Edit
      </Link>

      {/* Convert to Invoice (Visible when accepted) */}
      {status === "accepted" && (
        <button
          type="button"
          onClick={handleConvertToInvoice}
          disabled={converting}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[var(--radius-md)] bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 transition-colors shadow-sm cursor-pointer disabled:opacity-50"
          title="Convert this accepted quotation into an Invoice"
        >
          {converting ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : invoiceNumber ? (
            <FileCheck2 className="w-3.5 h-3.5 text-white" />
          ) : (
            <Receipt className="w-3.5 h-3.5 text-white" />
          )}
          {invoiceNumber ? `Invoiced (${invoiceNumber})` : "Convert to Invoice"}
        </button>
      )}

      {/* Status Selector */}
      <div className="relative inline-flex items-center">
        <select
          value={status}
          onChange={(e) => handleStatusChange(e.target.value as QuoteStatus)}
          disabled={loadingStatus}
          className="h-9 pl-2.5 pr-7 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-medium text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)] cursor-pointer appearance-none capitalize"
        >
          <option value="draft">Status: Draft</option>
          <option value="sent">Status: Sent</option>
          <option value="viewed">Status: Viewed</option>
          <option value="accepted">Status: Accepted</option>
          <option value="rejected">Status: Rejected</option>
          <option value="expired">Status: Expired</option>
        </select>
        <ChevronDown className="w-3 h-3 text-[var(--color-muted)] absolute right-2 pointer-events-none" />
      </div>

      {/* Delete Quote */}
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
          title="Delete quote"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
