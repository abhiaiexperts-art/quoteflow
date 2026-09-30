import Link from "next/link";
import { Scale, ArrowRight, CheckCircle2 } from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compare Quotation & Proposal Software | QuoteFlow Alternatives",
  description:
    "Factual, transparent comparisons between QuoteFlow and other quotation, proposal, and invoicing software solutions.",
  alternates: {
    canonical: "/compare",
  },
};

export default function CompareHubPage() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs items={[{ name: "Compare", href: "/compare" }]} />
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-4xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider">
          <Scale className="w-3.5 h-3.5" />
          Factual Comparisons
        </span>
        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          Compare QuoteFlow to Alternatives
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          See how QuoteFlow compares against popular document and proposal tools in pricing, quote turnaround speed, and follow-up automation.
        </p>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
        <div className="p-8 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-[var(--color-ink)]">QuoteFlow vs PandaDoc</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-semibold border border-emerald-200/80">
              Free Alternative Available
            </span>
          </div>
          <p className="text-sm text-[var(--color-body)] leading-relaxed">
            PandaDoc specializes in heavy enterprise contracts and eSignatures at ~$19 to $49/user/month. QuoteFlow is built for fast commercial quotations, instant live calculations, and automated reminder sequences.
          </p>
          <div className="pt-2">
            <Link
              href="/compare/quoteflow-vs-pandadoc"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--color-primary)] hover:underline"
            >
              Read In-Depth PandaDoc Comparison <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <QuoteCtaBanner
        title="Experience the QuoteFlow difference"
        description="Fast, focused quotation software without enterprise contract bloat."
        primaryButtonText="Create a Quote for Free"
        primaryButtonHref="/free-quotation-software#quote-maker"
      />
    </div>
  );
}
