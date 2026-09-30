"use client";

import { useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { sendQuoteAction } from "@/actions/quotes";
import { Send, X, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import type { QuoteWithDetails } from "@/types";

import { toast } from "@/components/ui/toast";

interface Props {
  quote: QuoteWithDetails;
  businessName: string;
}

export function SendQuoteModal({ quote, businessName }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [recipientEmail, setRecipientEmail] = useState(quote.customer?.email || "");
  const [subject, setSubject] = useState(
    `Quotation ${quote.quote_number} from ${businessName}`
  );
  const [message, setMessage] = useState(
    `Hi ${quote.customer?.name || "Customer"},\n\nPlease review our quotation ${quote.quote_number}. Click the button below to view the full details and accept or discuss online.\n\nThank you for considering our proposal!`
  );
  const [scheduleFollowUp, setScheduleFollowUp] = useState(true);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!recipientEmail) {
      setError("Please enter a valid recipient email");
      toast.warning("Please enter a valid recipient email");
      return;
    }

    setLoading(true);
    setError(null);

    const result = await sendQuoteAction({
      quoteId: quote.id,
      recipientEmail,
      subject,
      message,
      scheduleFollowUp,
    });

    setLoading(false);

    if (result.success) {
      setSuccess(true);
      toast.success(`Quotation ${quote.quote_number} sent to ${recipientEmail}`);
      setTimeout(() => {
        setOpen(false);
        setSuccess(false);
        router.refresh();
      }, 1500);
    } else {
      setError(result.error || "Failed to send email");
      toast.error(result.error || "Failed to send email");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 h-9 px-4 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" />
        Send Quote
      </button>

      {mounted && open
        ? createPortal(
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-xs px-4"
              onClick={(e) => {
                if (e.target === e.currentTarget) setOpen(false);
              }}
            >
              <div
                className="w-full max-w-lg bg-[var(--color-surface-card)] rounded-2xl shadow-2xl border border-[var(--color-border)] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-2">
                <Send className="w-4 h-4 text-[var(--color-primary)]" />
                <h2 className="text-base font-semibold text-[var(--color-ink)]">
                  Send Quote {quote.quote_number}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 rounded-[var(--radius-sm)] text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSend} className="p-6 space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 text-xs text-[var(--color-error)] bg-[var(--color-error-bg)] rounded-[var(--radius-md)] border border-red-200 dark:border-red-900/40">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {success && (
                <div className="flex items-center gap-2 p-3 text-xs text-[var(--color-success)] bg-[var(--color-success-bg)] rounded-[var(--radius-md)] border border-emerald-200 dark:border-emerald-900/40">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Quotation sent successfully!</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[var(--color-ink)] mb-1">
                  Recipient Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="client@example.com"
                  className="w-full h-9 px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--color-ink)] mb-1">
                  Subject Line <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full h-9 px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--color-ink)] mb-1">
                  Custom Email Note
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)] resize-none"
                />
              </div>

              <div className="p-3 bg-amber-50/70 dark:bg-amber-950/30 rounded-[var(--radius-md)] border border-amber-200/80 dark:border-amber-800/40">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={scheduleFollowUp}
                    onChange={(e) => setScheduleFollowUp(e.target.checked)}
                    className="mt-0.5 rounded text-[var(--color-primary)] focus:ring-[var(--color-primary)]"
                  />
                  <div>
                    <span className="text-xs font-medium text-[var(--color-ink)] block">
                      Schedule automated follow-up
                    </span>
                    <span className="text-[11px] text-[var(--color-muted)] block mt-0.5">
                      QuoteFlow will automatically send a polite reminder 3 days after sending if the quotation remains unaccepted.
                    </span>
                  </div>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="h-9 px-3.5 rounded-[var(--radius-md)] text-xs font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading || success}
                  className="inline-flex items-center gap-2 h-9 px-5 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-xs font-medium hover:bg-[var(--color-primary-hover)] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Send Now
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      ) : null}
    </>
  );
}
