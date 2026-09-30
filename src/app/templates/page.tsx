import Link from "next/link";
import { TEMPLATES } from "@/lib/templates-data";
import { ArrowRight, Sparkles, FileText, CheckCircle2 } from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg, buildSoftwareAppSchema } from "@/components/seo/schema-org";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Quotation Templates Library | Download & Customize Online | QuoteFlow",
  description:
    "Browse free professional quotation templates for businesses, freelancers, services, consulting, web design, and construction. Customize online with live calculations.",
  keywords: [
    "free quotation template",
    "free business quotation template",
    "free service quotation template",
    "free freelance quotation template",
    "free consulting quotation template",
    "free web design quotation template",
    "free quotation software templates",
  ],
  alternates: {
    canonical: "/templates",
  },
  openGraph: {
    title: "Free Quotation Templates Library | QuoteFlow",
    description:
      "Browse free professional quotation templates tailored for businesses and freelancers. Customize online with instant live preview.",
    url: "/templates",
    type: "website",
  },
};

export default function TemplatesDirectoryPage() {
  const templateList = Object.values(TEMPLATES);

  const faqs = [
    {
      question: "Are these quotation templates free to use?",
      answer:
        "Yes, all quotation templates in QuoteFlow are 100% free to customize, calculate, and preview online. There is no credit card required to start editing.",
    },
    {
      question: "Can I customize the line items and currency?",
      answer:
        "Absolutely. Each template opens in QuoteFlow's live Quote Maker, allowing you to edit quantities, hourly rates, payment terms, currency (INR, USD, EUR, GBP, AED), and tax rates.",
    },
    {
      question: "What is the difference between a quotation template and quotation software?",
      answer:
        "A static quotation template (like a Word or Excel sheet) requires manual calculations and offers no tracking. Free quotation software like QuoteFlow calculates subtotals and taxes automatically, tracks when clients view the quote, and automates follow-ups.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow Free Quotation Templates",
    description:
      "A library of free industry-tested quotation templates with live AI item drafting and automated calculations.",
    url: "https://quoteflow.com/templates",
  });

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={appSchema} />
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs items={[{ name: "Templates", href: "/templates" }]} />
      </div>

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-4xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider border border-[var(--color-primary)]/20">
          <Sparkles className="w-3.5 h-3.5" />
          Industry Quote Library
        </span>
        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          Free Professional Quotation Templates
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Select an industry-tailored template below. Each comes pre-configured with recommended line items, payment terms, units, and tax structures that you can customize in our free live studio.
        </p>

        <div className="pt-2">
          <Link
            href="/free-quotation-software"
            className="text-xs sm:text-sm font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1.5"
          >
            Looking for full quotation software instead of static templates? Explore Free Quotation Software →
          </Link>
        </div>
      </section>

      {/* AEO Definition Box */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="What is a free quotation template?"
          definition="A free quotation template is a pre-formatted business document layout used to itemize products or services, estimate costs, and outline commercial payment terms for prospective clients before entering a contract."
          keyTakeaways={[
            "Includes pre-structured sections for business details, customer information, line items, and terms",
            "Accelerates deal preparation by eliminating repetitive document formatting",
            "Can be edited live in QuoteFlow with instant multi-currency and tax calculations",
          ]}
          entityContext="QuoteFlow → Templates → Free Quotation Templates → Business Proposals"
        />
      </section>

      {/* Templates Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templateList.map((tpl) => (
            <div
              key={tpl.slug}
              className="p-7 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold tracking-wide border border-[var(--color-primary)]/20">
                    {tpl.badge}
                  </span>
                  <span className="text-xs text-[var(--color-muted)] font-medium">
                    {tpl.initialData.items.length} Pre-filled Items
                  </span>
                </div>

                <h2 className="text-lg font-bold text-[var(--color-ink)]">
                  {tpl.title}
                </h2>

                <p className="text-xs text-[var(--color-body)] leading-relaxed line-clamp-3">
                  {tpl.subheadline}
                </p>

                <div className="pt-2 border-t border-[var(--color-hairline)] space-y-1.5 text-xs text-[var(--color-muted)]">
                  <p className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    Currency: <span className="font-semibold text-[var(--color-ink)]">{tpl.initialData.currency}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    Standard terms & revision clauses included
                  </p>
                </div>
              </div>

              <Link
                href={`/templates/${tpl.slug}`}
                className="inline-flex items-center justify-center gap-2 h-10 w-full rounded-xl bg-[var(--color-surface-soft)] hover:bg-[var(--color-primary)] hover:text-white text-xs font-semibold text-[var(--color-ink)] transition-all cursor-pointer"
              >
                Customize Template Online
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <FAQSection faqs={faqs} />

      <QuoteCtaBanner
        title="Need more than just templates?"
        description="QuoteFlow gives you live tracking, view timestamps, and automated follow-ups so you never lose a quote."
        primaryButtonText="Try Free Quotation Software"
        primaryButtonHref="/free-quotation-software"
      />
    </div>
  );
}
