import Link from "next/link";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg, buildSoftwareAppSchema, buildHowToSchema } from "@/components/seo/schema-org";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Quotation Generator | Create Business Quotes Online | QuoteFlow",
  description:
    "Free online quotation generator. Enter client details, line items, and tax rates to produce clean, professional price quotations with instant live preview.",
  keywords: [
    "free quotation generator",
    "free quote generator",
    "free quotation maker",
    "free quote maker",
    "online quote creator",
    "instant quotation generator",
  ],
  alternates: {
    canonical: "/tools/free-quotation-generator",
  },
  openGraph: {
    title: "Free Quotation Generator | QuoteFlow",
    description:
      "Generate business quotations online for free. AI line items, automatic tax calculations, and instant preview.",
    url: "/tools/free-quotation-generator",
    type: "website",
  },
};

export default function FreeQuotationGeneratorPage() {
  const faqs = [
    {
      question: "How does the free quotation generator work?",
      answer:
        "Input your business details, add your client's contact information, itemize goods or services with quantities and rates, and our generator will automatically calculate subtotals, taxes, and grand totals with a real-time preview.",
    },
    {
      question: "Do I need to sign up to generate a quotation?",
      answer:
        "No! You can draft, calculate, edit, and preview unlimited quotations directly in our generator without registering.",
    },
    {
      question: "What is the difference between this generator and full quotation software?",
      answer:
        "This tool provides instant interactive quote generation. For persistent quote history, customer CRM, real-time client view notifications, and automated follow-ups, explore QuoteFlow's full Free Quotation Software.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow Free Quotation Generator",
    description: "Free online quotation generator for businesses, freelancers, and agencies.",
    url: "https://quoteflow.com/tools/free-quotation-generator",
  });

  const howToSchema = buildHowToSchema({
    name: "How to Generate a Quotation Online for Free",
    description: "Four simple steps to create and calculate a professional quotation.",
    steps: [
      { name: "Step 1", text: "Enter your company name, contact email, and recipient details." },
      { name: "Step 2", text: "Add line items, quantities, and unit prices, or use AI to draft descriptions." },
      { name: "Step 3", text: "Set your currency and tax rate (GST, VAT, Sales Tax)." },
      { name: "Step 4", text: "Review the instant live preview and save or share with your client." },
    ],
  });

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={[appSchema, howToSchema]} />
      <MarketingNavbar createQuoteHref="#generator" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            { name: "Tools", href: "/tools" },
            { name: "Free Quotation Generator", href: "/tools/free-quotation-generator" },
          ]}
        />
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14 max-w-4xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider border border-[var(--color-primary)]/20">
          <Sparkles className="w-3.5 h-3.5" />
          Free Online Tool
        </span>
        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          Free Quotation Generator
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Create polished, itemized customer quotes in minutes. Live tax calculations, multi-currency support, and AI item descriptions.
        </p>
        <div className="pt-2">
          <Link
            href="/free-quotation-software"
            className="text-xs sm:text-sm font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1"
          >
            Need quote tracking and automated follow-ups? Learn about Free Quotation Software →
          </Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="What is a quotation generator?"
          definition="A quotation generator is an online tool that automatically computes item totals, discounts, taxes, and final pricing to produce a structured price quote for prospective clients without requiring manual spreadsheet calculations."
          keyTakeaways={[
            "Instant math: handles tax rates, line-item quantities, and discounts accurately",
            "Eliminates formatting hassle with clean, client-ready preview layouts",
            "Free to use without upfront credit cards or mandatory accounts",
          ]}
          entityContext="QuoteFlow → Tools → Free Quotation Generator → Instant Online Quoting"
        />
      </section>

      {/* Embedded Live Quote Maker */}
      <section id="generator" className="scroll-mt-16 px-4 sm:px-6 lg:px-8 pb-16 max-w-6xl mx-auto">
        <QuoteMaker />
      </section>

      <FAQSection faqs={faqs} />

      <QuoteCtaBanner
        title="Upgrade to Full Quote Management"
        description="QuoteFlow lets you track when clients view your quotes and automates gentle follow-up reminders."
        primaryButtonText="Try Free Quotation Software"
        primaryButtonHref="/free-quotation-software"
      />
    </div>
  );
}
