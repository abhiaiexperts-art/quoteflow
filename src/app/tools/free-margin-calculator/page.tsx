"use client";

import { useState } from "react";
import Link from "next/link";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg, buildSoftwareAppSchema } from "@/components/seo/schema-org";
import { Percent, ArrowRight, Calculator, CheckCircle2 } from "lucide-react";

export default function FreeMarginCalculatorPage() {
  const [cost, setCost] = useState<number>(300);
  const [targetMargin, setTargetMargin] = useState<number>(35);

  const parsedCost = Math.max(0, cost || 0);
  const parsedMargin = Math.min(99.9, Math.max(0, targetMargin || 0));

  const decimalMargin = parsedMargin / 100;
  const revenueNeeded = decimalMargin < 1 ? parsedCost / (1 - decimalMargin) : 0;
  const profit = revenueNeeded - parsedCost;
  const markupEquivalent = parsedCost > 0 ? (profit / parsedCost) * 100 : 0;

  const faqs = [
    {
      question: "How do you calculate gross profit margin?",
      answer:
        "Gross Margin % = ((Revenue - Cost of Goods Sold) / Revenue) × 100. It measures how much out of every dollar earned is retained as gross profit.",
    },
    {
      question: "Why can gross margin never exceed 100%?",
      answer:
        "Because gross margin is profit divided by revenue. Profit can never exceed total revenue unless cost is negative. Conversely, markup percentage can be 200%, 500%, or more.",
    },
    {
      question: "How do I quote a project to guarantee my desired margin?",
      answer:
        "Divide your estimated total project costs by (1 - your desired margin decimal). For example, to make a 30% margin on a $700 cost project: $700 / (1 - 0.30) = $1,000 quote price.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow Free Margin Calculator",
    description: "Calculate required quotation price and profit based on project cost and desired margin percentage.",
    url: "https://quoteflow.com/tools/free-margin-calculator",
  });

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={appSchema} />
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            { name: "Tools", href: "/tools" },
            { name: "Free Margin Calculator", href: "/tools/free-margin-calculator" },
          ]}
        />
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14 max-w-4xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider border border-[var(--color-primary)]/20">
          <Percent className="w-3.5 h-3.5" />
          Profitability Tool
        </span>
        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          Free Margin Calculator
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Determine the exact quote price and revenue you must charge to achieve your target gross profit margin.
        </p>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="How do you calculate gross profit margin on a quote?"
          definition="To achieve a target gross margin percentage, divide your direct project cost by (1 minus the margin percentage as a decimal). Formula: Quote Price = Cost / (1 - Margin% / 100)."
          keyTakeaways={[
            "Guarantees that your proposal covers overhead and delivers target net income",
            "Protects you from confusing 30% markup with 30% margin (which leaves you underpriced)",
            "Live updates allow you to model client price negotiation scenarios",
          ]}
          entityContext="QuoteFlow → Tools → Free Margin Calculator → Commercial Quotation Pricing"
        />
      </section>

      {/* Interactive Calculator Card */}
      <section className="px-4 sm:px-6 lg:px-8 py-8 max-w-3xl mx-auto">
        <div className="rounded-3xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] p-6 sm:p-10 shadow-sm space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="cost-margin-input" className="block text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                Total Direct Cost ($ or ₹)
              </label>
              <input
                id="cost-margin-input"
                type="number"
                min="0"
                step="any"
                value={cost}
                onChange={(e) => setCost(parseFloat(e.target.value) || 0)}
                className="w-full h-12 px-4 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-canvas)] text-lg font-semibold text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)]"
              />
              <p className="text-[11px] text-[var(--color-muted)]">Labor, subcontractors, licenses, or direct supply.</p>
            </div>

            <div className="space-y-2">
              <label htmlFor="margin-target-input" className="block text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                Target Gross Margin (%)
              </label>
              <input
                id="margin-target-input"
                type="number"
                min="0"
                max="99"
                step="any"
                value={targetMargin}
                onChange={(e) => setTargetMargin(parseFloat(e.target.value) || 0)}
                className="w-full h-12 px-4 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-canvas)] text-lg font-semibold text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)]"
              />
              <p className="text-[11px] text-[var(--color-muted)]">Desired percentage of revenue kept as gross profit.</p>
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="p-6 rounded-2xl bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)]">
                <p className="text-xs text-[var(--color-muted)] font-medium">Required Quote Price</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-[var(--color-primary)] mt-1">
                  {revenueNeeded.toFixed(2)}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)]">
                <p className="text-xs text-[var(--color-muted)] font-medium">Gross Profit</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                  +{profit.toFixed(2)}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)]">
                <p className="text-xs text-[var(--color-muted)] font-medium">Markup Equivalent</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-[var(--color-ink)] mt-1">
                  {markupEquivalent.toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="text-center pt-2">
              <Link
                href="/free-quotation-software#quote-maker"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[var(--color-primary)] text-white text-xs sm:text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
              >
                Draft Quote With This Margin
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />

      <QuoteCtaBanner
        title="Ready to automate your quotes and track customer approvals?"
        description="QuoteFlow combines pricing calculators with automated email follow-ups and real-time view tracking."
        primaryButtonText="Create a Quote for Free"
        primaryButtonHref="/free-quotation-software#quote-maker"
      />
    </div>
  );
}
