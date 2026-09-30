"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { respondToPublicQuote } from "@/actions/quotes";
import { 
  CheckCircle2, 
  XCircle, 
  Loader2, 
  Printer, 
  ThumbsUp, 
  ThumbsDown,
  PenTool,
  RotateCcw
} from "lucide-react";
import type { QuoteStatus } from "@/types";
import { useI18n } from "@/lib/i18n";

interface Props {
  viewToken: string;
  status: QuoteStatus;
  signatureImage?: string | null;
}

export function PublicQuoteResponse({ viewToken, status, signatureImage }: Props) {
  const router = useRouter();
  const { t } = useI18n();
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState<"accepted" | "rejected" | null>(null);
  const [note, setNote] = useState("");
  const [signerName, setSignerName] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Canvas for Digital Signature
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  useEffect(() => {
    if (modalOpen === "accepted" && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.strokeStyle = "#141413";
        ctx.lineWidth = 2.5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
      }
    }
  }, [modalOpen]);

  function startDrawing(e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  function draw(e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.lineTo(x, y);
    ctx.stroke();
    setHasSignature(true);
  }

  function stopDrawing() {
    setIsDrawing(false);
  }

  function clearSignature() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  }

  function applyTypedSignature(name: string) {
    setSignerName(name);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!name.trim()) {
      setHasSignature(false);
      return;
    }

    ctx.font = "italic 32px 'Brush Script MT', 'Dancing Script', cursive, sans-serif";
    ctx.fillStyle = "#1e293b";
    ctx.fillText(name, 20, 60);
    setHasSignature(true);
  }

  async function handleConfirm() {
    if (!modalOpen) return;

    let signatureDataUrl: string | undefined;
    if (modalOpen === "accepted") {
      const canvas = canvasRef.current;
      if (canvas && hasSignature) {
        signatureDataUrl = canvas.toDataURL("image/png");
      }
    }

    setLoading(true);
    setError(null);

    const res = await respondToPublicQuote(viewToken, modalOpen, note, signatureDataUrl);
    setLoading(false);

    if (res.success) {
      setModalOpen(null);
      router.refresh();
    } else {
      setError(res.error || t("errors.generic"));
    }
  }

  function handlePrint() {
    window.print();
  }

  if (status === "accepted") {
    return (
      <div className="space-y-4 print:hidden">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-[var(--radius-md)] bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 text-emerald-800 dark:text-emerald-300">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <p className="text-sm font-semibold">
                {t("quotes.acceptedMessage")}
              </p>
              <p className="text-xs text-emerald-700/80 dark:text-emerald-400/80">
                {t("quotes.digitalSignature")}: {t("quotes.signHere")}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] border border-emerald-300 dark:border-emerald-800 text-xs font-medium text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100/50 dark:hover:bg-emerald-900/30 cursor-pointer shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            {t("quotes.printPdf")}
          </button>
        </div>

        {/* Viral Backlink */}
        <div className="text-center text-xs text-[var(--color-muted)]">
          Powered by{" "}
          <Link href="/" className="underline hover:text-[var(--color-primary)] font-semibold">
            QuoteFlow
          </Link>{" "}
          • Professional Quotes & Automated Follow-ups
        </div>
      </div>
    );
  }

  if (status === "rejected") {
    return (
      <div className="space-y-4 print:hidden">
        <div className="flex items-center gap-2.5 p-4 rounded-[var(--radius-md)] bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 text-rose-800 dark:text-rose-300">
          <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
          <p className="text-sm font-semibold">
            {t("quotes.declinedMessage")}
          </p>
        </div>
        <div className="text-center text-xs text-[var(--color-muted)]">
          Powered by{" "}
          <Link href="/" className="underline hover:text-[var(--color-primary)] font-semibold">
            QuoteFlow
          </Link>{" "}
          • Professional Quotes & Automated Follow-ups
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-[var(--radius-lg)] bg-[var(--color-dash-card)] border border-[var(--color-border)] shadow-[var(--shadow-sm)] print:hidden">
        <div className="text-xs text-[var(--color-muted)]">
          {t("quotes.customerView")}
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)] transition-colors cursor-pointer flex-1 sm:flex-initial"
          >
            <Printer className="w-3.5 h-3.5 text-[var(--color-muted)]" />
            {t("common.print")}
          </button>

          <button
            type="button"
            onClick={() => setModalOpen("rejected")}
            className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-[var(--radius-md)] border border-rose-200 dark:border-rose-800/50 bg-[var(--color-surface-card)] text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer flex-1 sm:flex-initial"
          >
            <ThumbsDown className="w-3.5 h-3.5" />
            {t("quotes.declineQuotation")}
          </button>

          <button
            type="button"
            onClick={() => setModalOpen("accepted")}
            className="inline-flex items-center justify-center gap-1.5 h-9 px-5 rounded-[var(--radius-md)] bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors shadow-sm cursor-pointer w-full sm:w-auto"
          >
            <ThumbsUp className="w-3.5 h-3.5" />
            {t("quotes.acceptQuotation")}
          </button>
        </div>
      </div>

      {/* Confirmation & Digital Signature Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-3 sm:p-4 animate-in fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(null);
          }}
        >
          <div className="w-full max-w-lg bg-[var(--color-surface-card)] rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto border border-[var(--color-border)]">
            <h3 className="text-base font-bold text-[var(--color-ink)]">
              {modalOpen === "accepted" ? t("quotes.confirmAcceptance") : t("quotes.declineQuotation")}
            </h3>

            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              {modalOpen === "accepted"
                ? t("quotes.signHere")
                : t("quotes.declineQuotation")}
            </p>

            {error && (
              <div className="p-2.5 rounded text-xs bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 text-rose-700 dark:text-rose-300">
                {error}
              </div>
            )}

            {/* Digital Signature Pad (When Accepting) */}
            {modalOpen === "accepted" && (
              <div className="space-y-3 pt-1">
                <div>
                  <label className="block text-xs font-medium text-[var(--color-ink)] mb-1">
                    {t("customers.customerName")}
                  </label>
                  <input
                    type="text"
                    value={signerName}
                    onChange={(e) => applyTypedSignature(e.target.value)}
                    placeholder="e.g. Jane Doe"
                    className="w-full h-8 px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-[var(--color-ink)] flex items-center gap-1.5">
                      <PenTool className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                      {t("quotes.digitalSignature")}
                    </span>
                    <button
                      type="button"
                      onClick={clearSignature}
                      className="inline-flex items-center gap-1 text-[11px] text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      {t("quotes.clearSignature")}
                    </button>
                  </div>
                  <div className="border border-dashed border-[var(--color-border)] rounded-lg p-1 bg-[var(--color-surface-soft)]">
                    <canvas
                      ref={canvasRef}
                      width={440}
                      height={110}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                      className="w-full h-[110px] bg-white rounded cursor-crosshair touch-none"
                    />
                  </div>
                  <p className="text-[10px] text-[var(--color-muted)] mt-1">
                    {t("quotes.signHere")}
                  </p>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[var(--color-ink)] mb-1">
                {modalOpen === "accepted" ? t("quotes.notes") : t("quotes.notes")}
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                placeholder={
                  modalOpen === "accepted"
                    ? "e.g. Approved, PO# 4021."
                    : "e.g. Price is out of budget / timing does not work."
                }
                className="w-full px-3 py-2 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)] resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(null)}
                className="h-8 px-3 rounded-[var(--radius-md)] text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
              >
                {t("common.cancel")}
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                disabled={loading}
                className={`inline-flex items-center gap-1.5 h-8 px-5 rounded-[var(--radius-md)] text-xs font-medium text-white transition-colors cursor-pointer shadow-sm ${
                  modalOpen === "accepted"
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-rose-600 hover:bg-rose-700"
                }`}
              >
                {loading && <Loader2 className="w-3 h-3 animate-spin" />}
                {modalOpen === "accepted" ? t("quotes.confirmAcceptance") : t("quotes.declineQuotation")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
