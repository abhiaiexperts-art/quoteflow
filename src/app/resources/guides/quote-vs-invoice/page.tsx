import Link from "next/link";
import { 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  HelpCircle, 
  Scale, 
  Clock 
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg } from "@/components/seo/schema-org";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quotation vs Invoice: Key Differences Explained | QuoteFlow Guide",
  description:
    "Learn the crucial differences between a quotation and an invoice. Understand when to send each, legal status, payment obligations, and accounting rules.",
  keywords: [
    "quotation vs invoice",
    "difference between quote and invoice",
    "when to send a quotation",
    "invoice vs estimate",
    "quotation accounting",
  ],
  alternates: {
    canonical: "/resources/guides/quote-vs-invoice",
  },
  openGraph: {
    title: "Quotation vs Invoice: Key Differences Explained",
    description:
      "A complete guide on the differences, timing, and legal implications between quotations and invoices.",
    url: "/resources/guides/quote-vs-invoice",
  },
};

export default function QuoteVsInvoiceGuidePage() {
  const faqs = [
    {
      question: "Can an invoice be sent before a quotation?",
      answer:
        "Generally no, unless the service is a standardized retail transaction. For custom services and B2B contracts, a quotation is sent first to agree on scope and pricing before work starts.",
    },
    {
      question: "Is a quotation legally binding?",
      answer:
        "A quotation becomes legally binding once it is accepted or signed by the client, forming a valid commercial contract based on the agreed terms.",
    },
    {
      question: "Can QuoteFlow convert a quotation into an invoice?",
      answer:
        "Yes! In QuoteFlow, once a client accepts your quotation, you can generate an invoice directly from the agreed line items.",
    },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Quotation vs Invoice: Key Differences Explained",
    description: "Understand the key differences between a quotation and an invoice, including timing, legal status, and accounting rules.",
    author: {
      "@type": "Organization",
      name: "QuoteFlow Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: "QuoteFlow",
      logo: {
        "@type": "ImageObject",
        url: "https://quoteflow.com/logo.png",
      },
    },
    datePublished: "2026-09-01",
    dateModified: "2026-09-28",
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={articleSchema} />
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            { name: "Resources", href: "/resources" },
            { name: "Guides", href: "/resources/guides" },
            { name: "Quotation vs Invoice", href: "/resources/guides/quote-vs-invoice" },
          ]}
        />
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="space-y-4 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" />
            Educational Guide
          </span>
          <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
            Quotation vs Invoice: Key Differences Explained
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-body)] leading-relaxed">
            Understanding the distinction between a quotation and an invoice ensures professional client relationships and avoids accounting confusion.
          </p>
        </header>

        {/* AEO Answer Box */}
        <AEOAnswerBox
          question="What is the difference between a quotation and an invoice?"
          definition="A quotation is a pre-work proposal that estimates costs and outlines deliverables for client approval. An invoice is a post-work (or milestone) financial demand that requests actual payment for services or goods already delivered."
          keyTakeaways={[
            "Timing: Quotation is sent BEFORE work begins; Invoice is sent AFTER work is completed or at agreed milestones",
            "Obligation: Quotation has no payment obligation until accepted; Invoice represents a legally binding payment debt",
            "Accounting: Quotations do not impact tax or financial statements; Invoices record accounts receivable and revenue",
          ]}
          entityContext="Quotation vs Invoice → Accounting & Proposal Terminology → QuoteFlow Guides"
        />

        {/* Comparison Table */}
        <section className="my-12">
          <h2 className="text-2xl font-bold text-[var(--color-ink)] mb-6">
            Side-by-Side Comparison
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--color-hairline)] bg-[var(--color-surface-soft)]">
                  <th className="p-4 font-bold text-[var(--color-ink)]">Factor</th>
                  <th className="p-4 font-bold text-[var(--color-primary)]">Quotation</th>
                  <th className="p-4 font-bold text-[var(--color-ink)]">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-hairline)] text-xs sm:text-sm text-[var(--color-body)]">
                <tr>
                  <td className="p-4 font-semibold text-[var(--color-ink)]">When Sent</td>
                  <td className="p-4">Prior to initiating work / project kickoff</td>
                  <td className="p-4">After completion of deliverables or milestone</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[var(--color-ink)]">Payment Due</td>
                  <td className="p-4">No immediate payment due (subject to acceptance)</td>
                  <td className="p-4">Payment required within specified terms (e.g. Net 15/30)</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[var(--color-ink)]">Accounting Effect</td>
                  <td className="p-4">None (non-fiscal estimate document)</td>
                  <td className="p-4">Recognized in accounts receivable, sales ledger, and tax filings</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-[var(--color-ink)]">Can it be Revised?</td>
                  <td className="p-4">Yes — negotiated freely between parties</td>
                  <td className="p-4">Requires formal credit note or reissue if amended</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Sections */}
        <section className="space-y-8 text-sm sm:text-base text-[var(--color-body)] leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]">
              When Should You Send a Quotation?
            </h2>
            <p>
              Send a quotation whenever a client requests pricing for customized work, project milestones, or bulk supply. A quotation gives your client confidence by clearly itemizing what is included, establishing pricing validity limits, and stating payment schedules upfront.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]">
              How QuoteFlow Bridges Quotations and Invoicing
            </h2>
            <p>
              With QuoteFlow, drafting a quotation is free and takes less than two minutes. Once your client signs off through the interactive acceptance portal, you can track views in real time and automatically transition the agreed scope into production.
            </p>
            <div className="pt-2">
              <Link
                href="/free-quotation-software"
                className="font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1.5"
              >
                Learn more about Free Quotation Software →
              </Link>
            </div>
          </div>
        </section>

        <FAQSection faqs={faqs} />

        <QuoteCtaBanner
          title="Create your next quotation for free"
          description="Use QuoteFlow's free quote maker to itemize your deliverables and send professional proposals."
          primaryButtonText="Create a Quotation Free"
          primaryButtonHref="/free-quotation-software#quote-maker"
        />
      </article>
    </div>
  );
}
