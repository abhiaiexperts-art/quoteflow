import Link from "next/link";
import { 
  AlertTriangle, 
  RotateCcw, 
  Home, 
  LifeBuoy, 
  ShieldAlert,
  ArrowRight
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "500 — Server Error | QuoteFlow",
  description: "An unexpected server error occurred. Please try again or contact QuoteFlow support.",
};

export default function ServerErrorPage() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-body)] flex flex-col transition-colors">
      <MarketingNavbar createQuoteHref="/#quote-maker" />

      <main className="flex-1 flex flex-col justify-center px-6 lg:px-8 py-20 max-w-4xl mx-auto w-full text-center">
        {/* Error Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs font-semibold text-red-700 dark:text-red-400 mx-auto mb-6 shadow-xs">
          <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400" />
          <span>Error 500 • Internal Server Error</span>
        </div>

        {/* Big Stylized 500 Display */}
        <div className="relative select-none">
          <span className="text-7xl sm:text-9xl font-extrabold text-[var(--color-hairline)]/80 tracking-widest font-[family-name:var(--font-cormorant)] block">
            500
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)] font-[family-name:var(--font-cormorant)] mt-[-2.5rem] sm:mt-[-3.5rem] relative z-10 text-balance">
            Internal Server Error
          </h1>
        </div>

        <p className="mt-5 text-sm sm:text-base text-[var(--color-muted)] max-w-lg mx-auto leading-relaxed">
          The server encountered an unexpected condition that prevented it from fulfilling your proposal request. We are already looking into it.
        </p>

        {/* Recovery Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-xs sm:text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-all shadow-xs"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-xs sm:text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
          >
            <LifeBuoy className="w-4 h-4 text-[var(--color-primary)]" />
            <span>Contact Support</span>
          </Link>
        </div>

        {/* Helpful Troubleshooting Advice */}
        <div className="mt-14 max-w-xl mx-auto p-5 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-left shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink)] mb-2 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-[var(--color-primary)]" />
            What can you do?
          </p>
          <ul className="text-xs text-[var(--color-muted)] space-y-1.5 list-disc pl-5 leading-relaxed">
            <li>Reload the page in a few moments.</li>
            <li>Verify your internet connection and network proxy settings.</li>
            <li>If you need urgent assistance closing a proposal, reach out to <a href="mailto:support@quoteflow.com" className="text-[var(--color-primary)] hover:underline font-medium">support@quoteflow.com</a>.</li>
          </ul>
        </div>
      </main>

      <MarketingFooter />
    </div>
  );
}
