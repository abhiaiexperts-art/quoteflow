import Link from "next/link";
import { Building2, Briefcase, Layers, ArrowRight, Sparkles, Receipt } from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quotation & Invoicing Solutions for Businesses & Freelancers | QuoteFlow",
  description:
    "Explore tailored quotation and tax invoicing solutions for small businesses, freelancers, agencies, and contractors. Free plan available.",
  alternates: {
    canonical: "/solutions",
  },
};

export default function SolutionsHubPage() {
  const solutions = [
    {
      title: "Small Businesses",
      slug: "/solutions/free-quotation-software-small-business",
      icon: Building2,
      desc: "Standardize company proposals, eliminate calculation mistakes, and track client views in real time.",
    },
    {
      title: "Freelancers",
      slug: "/solutions/free-quotation-software-freelancers",
      icon: Briefcase,
      desc: "Create professional proposals, outline billable milestones, and get digital sign-offs quickly.",
    },
    {
      title: "Tax Invoicing & Billing",
      slug: "/tools/free-invoice-generator",
      icon: Receipt,
      desc: "Generate compliant tax invoices with live 2-way preview, GST/VAT breakdown, and payment terms.",
    },
    {
      title: "Contractors & Trades",
      slug: "/templates/free-construction-quotation-template",
      icon: Layers,
      desc: "Itemize materials, labor, units, and custom taxes clearly for residential and commercial work.",
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs items={[{ name: "Solutions", href: "/solutions" }]} />
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-4xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          Industry & Business Solutions
        </span>
        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          Quotation Solutions Tailored to Your Work
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Whether you are a solo freelancer or a growing small business, QuoteFlow gives you the tools to create, track, and close proposals.
        </p>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((s) => (
            <div
              key={s.slug}
              className="p-8 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-4 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">
                  <s.icon className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold text-[var(--color-ink)]">{s.title}</h2>
                <p className="text-xs sm:text-sm text-[var(--color-body)] leading-relaxed">
                  {s.desc}
                </p>
              </div>
              <Link
                href={s.slug}
                className="text-xs font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1 pt-2"
              >
                View Solution <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <QuoteCtaBanner
        title="Find the right workflow for your business"
        description="Try QuoteFlow for free with zero upfront commitment."
        primaryButtonText="Create a Quote for Free"
        primaryButtonHref="/free-quotation-software#quote-maker"
      />
    </div>
  );
}
