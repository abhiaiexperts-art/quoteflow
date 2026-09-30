import Link from "next/link";
import { BookOpen, ArrowRight, CheckCircle2, FileText } from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg } from "@/components/seo/schema-org";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quotation Definition — What is a Business Quotation? | QuoteFlow Glossary",
  description:
    "Learn what a business quotation is, its key components, legal standing, and how it differs from estimates and invoices.",
  keywords: [
    "what is a quotation",
    "quotation definition",
    "business quotation meaning",
    "quotation components",
    "quote vs estimate glossary",
  ],
  alternates: {
    canonical: "/resources/glossary/quotation",
  },
  openGraph: {
    title: "What is a Quotation? Definition & Business Guide",
    description:
      "A complete definition of a price quotation in business, commerce, and contracting.",
    url: "/resources/glossary/quotation",
  },
};

export default function QuotationGlossaryPage() {
  const faqs = [
    {
      question: "Is a quotation a fixed price?",
      answer:
        "Yes. Unlike a rough estimate which may fluctuate, a quotation represents a firm commitment to supply goods or services at the stated price if accepted within the validity window.",
    },
    {
      question: "What happens after a quotation is accepted?",
      answer:
        "Once accepted, the quotation serves as a binding commercial agreement. The vendor proceeds with deliverable execution and later issues invoices based on the agreed terms.",
    },
  ];

  const termSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: "Quotation",
    description:
      "A formal commercial statement detailing estimated costs for specific goods or services submitted by a seller to a prospective buyer.",
    inDefinedTermSet: "https://quoteflow.com/resources/glossary",
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={termSchema} />
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            { name: "Resources", href: "/resources" },
            { name: "Glossary", href: "/resources/glossary" },
            { name: "Quotation", href: "/resources/glossary/quotation" },
          ]}
        />
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <header className="space-y-4 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            Business Terminology Glossary
          </span>
          <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
            What is a Quotation?
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-body)] leading-relaxed">
            Definition, key components, legal implications, and best practices for creating business quotations.
          </p>
        </header>

        {/* AEO Answer Box */}
        <AEOAnswerBox
          question="What is a quotation in business?"
          definition="A quotation (or quote) is a formal commercial document provided by a seller to a potential buyer that promises to deliver specified goods or services at a predetermined price and under stated terms, valid for a defined time period."
          keyTakeaways={[
            "Firm commitment: unlike rough estimates, quotes are fixed prices if accepted within validity dates",
            "Pre-contractual: establishes mutual agreement before labor or manufacturing begins",
            "Contains legal terms: includes delivery timeline, deposit percentage, and revision policies",
          ]}
          entityContext="Business Quotation → Commercial Contracts → Sales Proposals → QuoteFlow"
        />

        {/* Core Elements */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-[var(--color-ink)]">
            Essential Components of a Professional Quotation
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "1. Unique Quote Reference",
                desc: "A sequential identifier (e.g. Q-1001) for tracking and accounting continuity.",
              },
              {
                title: "2. Seller & Buyer Details",
                desc: "Legal trading names, registered business addresses, contact persons, and tax identification.",
              },
              {
                title: "3. Itemized Deliverables",
                desc: "Granular breakdown of services or goods with clear quantities, unit types, and unit rates.",
              },
              {
                title: "4. Taxes & Discounts",
                desc: "Explicit calculations for regional sales taxes (GST/VAT) and promotional deductions.",
              },
              {
                title: "5. Expiration / Validity Window",
                desc: "The date until which the quoted prices and scheduling availability remain guaranteed.",
              },
              {
                title: "6. Payment & Acceptance Terms",
                desc: "Deposit milestones, accepted payment methods, and legal signature instructions.",
              },
            ].map((el) => (
              <div
                key={el.title}
                className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-1"
              >
                <h3 className="font-bold text-sm text-[var(--color-ink)]">{el.title}</h3>
                <p className="text-xs text-[var(--color-body)] leading-relaxed">{el.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Concrete Example */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] space-y-4">
          <h2 className="text-xl font-bold text-[var(--color-ink)]">
            Concrete Quotation Example
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-body)] leading-relaxed">
            Consider a freelance web agency bidding on an eCommerce redesign. Their quotation specifies:
          </p>
          <ul className="text-xs sm:text-sm text-[var(--color-ink)] space-y-1.5 list-disc pl-5">
            <li>UX Wireframes & Visual Architecture: 1 Unit at $2,000</li>
            <li>Custom Next.js Frontend Development: 40 Hours at $120/hr = $4,800</li>
            <li>Payment Gateway Setup & Testing: 1 Unit at $800</li>
            <li>Subtotal: $7,600 | 10% First-Time Client Discount: -$760 | Total: $6,840</li>
            <li>Terms: 50% deposit on signing; valid for 21 days.</li>
          </ul>
          <div className="pt-2">
            <Link
              href="/templates/free-quotation-template"
              className="text-xs font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1"
            >
              View and customize this exact quotation template →
            </Link>
          </div>
        </section>

        <FAQSection faqs={faqs} />

        <QuoteCtaBanner
          title="Create a professional quotation for free"
          description="QuoteFlow's free live Quote Maker lets you create, customize, and calculate quotations in minutes."
          primaryButtonText="Draft a Free Quotation"
          primaryButtonHref="/free-quotation-software#quote-maker"
        />
      </article>
    </div>
  );
}
