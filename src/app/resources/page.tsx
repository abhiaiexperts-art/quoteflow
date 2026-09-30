import Link from "next/link";
import { BookOpen, FileText, ArrowRight, HelpCircle } from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quotation Guides, Knowledge Base & Glossary | QuoteFlow Resources",
  description:
    "Explore comprehensive guides on quotations, invoicing, client follow-up cadences, and business pricing strategies.",
  alternates: {
    canonical: "/resources",
  },
};

export default function ResourcesHubPage() {
  const guides = [
    {
      title: "Quotation vs Invoice: Key Differences Explained",
      href: "/resources/guides/quote-vs-invoice",
      desc: "Understand timing, accounting recognition, and legal obligations between quotes and invoices.",
    },
    {
      title: "How to Follow Up on a Quotation: Timing, Cadence & Scripts",
      href: "/resources/guides/how-to-follow-up-on-quotes",
      desc: "Proven 3-step follow-up timeline and scripts to close deals without being pushy.",
    },
    {
      title: "What is a Quotation? Definition & Business Guide",
      href: "/resources/glossary/quotation",
      desc: "Comprehensive glossary definition, essential components, and legal implications.",
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs items={[{ name: "Resources", href: "/resources" }]} />
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-4xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider">
          <BookOpen className="w-3.5 h-3.5" />
          Knowledge Base
        </span>
        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          Quotation Resources & Educational Guides
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Learn best practices for quoting, proposal negotiation, tax calculations, and automated sales follow-ups.
        </p>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-8 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guides.map((g) => (
            <div
              key={g.href}
              className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
            >
              <div>
                <h2 className="text-base font-bold text-[var(--color-ink)] leading-snug">
                  {g.title}
                </h2>
                <p className="text-xs text-[var(--color-body)] mt-2 leading-relaxed">
                  {g.desc}
                </p>
              </div>
              <Link
                href={g.href}
                className="text-xs font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1 pt-2"
              >
                Read Guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <QuoteCtaBanner
        title="Put these best practices into action"
        description="QuoteFlow helps you implement proven quotation and automated follow-up workflows effortlessly."
        primaryButtonText="Draft a Free Quotation"
        primaryButtonHref="/free-quotation-software#quote-maker"
      />
    </div>
  );
}
