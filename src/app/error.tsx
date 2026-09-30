"use client";

import { useEffect } from "react";
import Link from "next/link";
import { 
  AlertTriangle, 
  RotateCcw, 
  Home, 
  LifeBuoy, 
  Terminal,
  ShieldAlert
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console / error monitoring
    console.error("[QuoteFlow Error Boundary Captured]:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-body)] flex flex-col transition-colors">
      <MarketingNavbar createQuoteHref="/#quote-maker" />

      <main className="flex-1 flex flex-col justify-center px-6 lg:px-8 py-20 max-w-4xl mx-auto w-full text-center">
        {/* Error Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs font-semibold text-red-700 dark:text-red-400 mx-auto mb-6 shadow-xs">
          <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400" />
          <span>Error 500 • Unexpected Server Exception</span>
        </div>

        {/* Big Stylized 500 Display */}
        <div className="relative select-none">
          <span className="text-7xl sm:text-9xl font-extrabold text-[var(--color-hairline)]/80 tracking-widest font-[family-name:var(--font-cormorant)] block">
            500
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)] font-[family-name:var(--font-cormorant)] mt-[-2.5rem] sm:mt-[-3.5rem] relative z-10 text-balance">
            Something went unexpectedly sideways.
          </h1>
        </div>

        <p className="mt-5 text-sm sm:text-base text-[var(--color-muted)] max-w-lg mx-auto leading-relaxed">
          We encountered an internal error while processing this request. Our edge infrastructure has recorded this incident for review.
        </p>

        {/* Diagnostic Code Box */}
        {error?.digest && (
          <div className="mt-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] text-[11px] font-mono text-[var(--color-muted)] mx-auto max-w-xs truncate">
            <Terminal className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Incident Digest: {error.digest}</span>
          </div>
        )}

        {/* Recovery Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-xs sm:text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-all shadow-xs cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-xs sm:text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-xs sm:text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
          >
            <LifeBuoy className="w-4 h-4 text-[var(--color-primary)]" />
            <span>Report to Support</span>
          </Link>
        </div>

        {/* Helpful Troubleshooting Advice */}
        <div className="mt-14 max-w-xl mx-auto p-5 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-left shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink)] mb-2 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-[var(--color-primary)]" />
            Quick Troubleshooting Steps
          </p>
          <ul className="text-xs text-[var(--color-muted)] space-y-1.5 list-disc pl-5 leading-relaxed">
            <li>Refresh the page in a few seconds or clear your browser cache.</li>
            <li>If you were generating a quote, your local input may be safely cached in local storage.</li>
            <li>If the issue persists, our support engineering team at <a href="mailto:support@quoteflow.com" className="text-[var(--color-primary)] hover:underline font-medium">support@quoteflow.com</a> can assist immediately.</li>
          </ul>
        </div>
      </main>

      <MarketingFooter />
    </div>
  );
}
