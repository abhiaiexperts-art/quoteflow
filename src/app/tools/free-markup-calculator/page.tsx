"use client";

import { useState } from "react";
import Link from "next/link";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg, buildSoftwareAppSchema } from "@/components/seo/schema-org";
import { Calculator, ArrowRight, Percent, Sparkles, CheckCircle2 } from "lucide-react";

export default function FreeMarkupCalculatorPage() {
  const [cost, setCost] = useState<number>(100);
  const [markupPercent, setMarkupPercent] = useState<number>(40);

  const parsedCost = Math.max(0, cost || 0);
  const parsedMarkup = Math.max(0, markupPercent || 0);

  const profit = (parsedCost * parsedMarkup) / 100;
  const sellingPrice = parsedCost + profit;
  const grossMargin = sellingPrice > 0 ? (profit / sellingPrice) * 100 : 0;

  const faqs = [
    {
      question: "What is the formula for calculating markup percentage?",
      answer:
        "Markup % = ((Selling Price - Cost) / Cost) × 100. For example, if an item costs $100 and you sell it for $140, your profit is $40 and your markup is 40%.",
    },
    {
      question: "What is the difference between markup and gross margin?",
      answer:
        "Markup is the percentage added to your cost to reach your selling price. Margin is the percentage of the selling price that is profit. A 50% markup equals a 33.3% profit margin.",
    },
    {
      question: "What is a good markup percentage for service businesses?",
      answer:
        "Consulting, marketing, and software development agencies typically aim for markups between 50% and 150% (margins of 33% to 60%) to cover overhead, taxes, and net profit.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow Free Markup Calculator",
    description: "Calculate selling price, gross profit, and margin from cost and markup percentage.",
    url: "https://quoteflow.com/tools/free-markup-calculator",
  });

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={appSchema} />
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            { name: "Tools", href: "/tools" },
            { name: "Free Markup Calculator", href: "/tools/free-markup-calculator" },
          ]}
        />
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14 max-w-4xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider border border-[var(--color-primary)]/20">
          <Calculator className="w-3.5 h-3.5" />
          Pricing Calculator
        </span>
        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          Free Markup Calculator
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Quickly compute your optimal selling price, gross profit, and profit margin based on your direct cost and desired markup percentage.
        </p>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="How do you calculate markup?"
          definition="To calculate markup, multiply your cost by your desired markup percentage divided by 100, then add that amount to your cost to establish your final selling price. Formula: Selling Price = Cost × (1 + Markup% / 100)."
          keyTakeaways={[
            "Profit = Selling Price - Cost",
            "Markup % is based on cost, whereas Margin % is based on selling price",
            "Essential for contractors and freelancers itemizing materials and hourly costs",
          ]}
          entityContext="QuoteFlow → Tools → Free Markup Calculator → Pricing & Profit Strategy"
        />
      </section>

      {/* Interactive Calculator Card */}
      <section className="px-4 sm:px-6 lg:px-8 py-8 max-w-3xl mx-auto">
        <div className="rounded-3xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] p-6 sm:p-10 shadow-sm space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="cost-input" className="block text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                Direct Cost ($ or ₹)
              </label>
              <div className="relative">
                <input
                  id="cost-input"
                  type="number"
                  min="0"
                  step="any"
                  value={cost}
                  onChange={(e) => setCost(parseFloat(e.target.value) || 0)}
                  className="w-full h-12 px-4 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-canvas)] text-lg font-semibold text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)]"
                />
              </div>
              <p className="text-[11px] text-[var(--color-muted)]">Your raw cost of materials, labor, or wholesale supply.</p>
            </div>

            <div className="space-y-2">
              <label htmlFor="markup-input" className="block text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                Markup Percentage (%)
              </label>
              <div className="relative">
                <input
                  id="markup-input"
                  type="number"
                  min="0"
                  step="any"
                  value={markupPercent}
                  onChange={(e) => setMarkupPercent(parseFloat(e.target.value) || 0)}
                  className="w-full h-12 px-4 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-canvas)] text-lg font-semibold text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)]"
                />
              </div>
              <p className="text-[11px] text-[var(--color-muted)]">The percentage added above cost to generate profit.</p>
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="p-6 rounded-2xl bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)]">
                <p className="text-xs text-[var(--color-muted)] font-medium">Selling Price</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-[var(--color-primary)] mt-1">
                  {sellingPrice.toFixed(2)}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)]">
                <p className="text-xs text-[var(--color-muted)] font-medium">Gross Profit</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                  +{profit.toFixed(2)}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)]">
                <p className="text-xs text-[var(--color-muted)] font-medium">Gross Margin</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-[var(--color-ink)] mt-1">
                  {grossMargin.toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="text-center pt-2">
              <Link
                href="/free-quotation-software#quote-maker"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[var(--color-primary)] text-white text-xs sm:text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
              >
                Apply to a Free Quotation Now
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />

      <QuoteCtaBanner
        title="Ready to turn your markup calculations into professional quotes?"
        description="QuoteFlow lets you add line items, apply your markups, calculate regional taxes, and send proposals clients can accept in 1 click."
        primaryButtonText="Create a Quote for Free"
        primaryButtonHref="/free-quotation-software#quote-maker"
      />
    </div>
  );
}
