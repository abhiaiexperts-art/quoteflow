import Link from "next/link";
import { 
  Building2, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  FileText, 
  Users,
  DollarSign 
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg, buildSoftwareAppSchema } from "@/components/seo/schema-org";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Quotation Software for Small Businesses | QuoteFlow",
  description:
    "QuoteFlow is free quotation software built for small businesses. Create professional, branded quotes, calculate taxes, and streamline customer approvals.",
  keywords: [
    "free quotation software for small businesses",
    "small business quote software",
    "free online quotation software for small business",
    "small business quotation maker",
    "sales quotes for small business",
  ],
  alternates: {
    canonical: "/solutions/free-quotation-software-small-business",
  },
  openGraph: {
    title: "Free Quotation Software for Small Businesses | QuoteFlow",
    description:
      "Empower your small business with fast, professional quotation software. No complicated CPQ setup required.",
    url: "/solutions/free-quotation-software-small-business",
  },
};

export default function SmallBusinessSolutionPage() {
  const faqs = [
    {
      question: "Is QuoteFlow suitable for small business teams?",
      answer:
        "Yes! Small businesses use QuoteFlow to standardize their quotation format, automate GST/VAT calculations, track client viewing activity, and avoid expensive enterprise CPQ subscriptions.",
    },
    {
      question: "How does QuoteFlow help small businesses save time?",
      answer:
        "Instead of manually creating Word or Excel files and copying numbers, QuoteFlow's AI line item assistant and live calculations generate professional quotes in under two minutes.",
    },
    {
      question: "What is included in the free tier for small businesses?",
      answer:
        "Small businesses can draft, calculate, and preview unlimited quotations for free. Upgrading to Pro (₹999/month) provides watermark-free official PDF exports, direct email dispatch, and automated reminder sequences.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow - Free Quotation Software for Small Businesses",
    description: "Quotation software designed to help small businesses create, track, and close proposals faster.",
    url: "https://quoteflow.com/solutions/free-quotation-software-small-business",
  });

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={appSchema} />
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            { name: "Solutions", href: "/solutions" },
            { name: "Small Business Quotation Software", href: "/solutions/free-quotation-software-small-business" },
          ]}
        />
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-4xl mx-auto text-center space-y-5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider border border-[var(--color-primary)]/20">
          <Building2 className="w-3.5 h-3.5" />
          Small Business Solutions
        </span>

        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          Free Quotation Software for Small Businesses
        </h1>

        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Upgrade from messy spreadsheets to professional quotation software. Create polished quotes, calculate taxes automatically, and win more contracts.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/free-quotation-software#quote-maker"
            className="h-11 px-7 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
          >
            Create a Small Business Quote for Free
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/free-quotation-software"
            className="h-11 px-6 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm font-semibold border border-[var(--color-hairline)] hover:bg-[var(--color-surface-soft)] inline-flex items-center justify-center transition-colors"
          >
            Learn About Free Quotation Software
          </Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="Why do small businesses need quotation software?"
          definition="Small businesses need quotation software to standardize their pricing proposals, eliminate calculation errors, present a professional brand identity to prospective buyers, and track whether quotes have been reviewed or signed without expensive enterprise software overhead."
          keyTakeaways={[
            "Speeds up response time: first vendor to submit an accurate quote often wins the contract",
            "Eliminates embarrassing mathematical mistakes in taxes and discounts",
            "Provides transparent client approval and tracking",
          ]}
          entityContext="QuoteFlow → Solutions → Free Quotation Software for Small Businesses"
        />
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <DollarSign className="w-6 h-6 text-emerald-600" />
            <h3 className="font-bold text-[var(--color-ink)]">Automated Tax Math</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Handles GST (CGST/SGST/IGST), VAT, and localized sales tax without spreadsheet formulas.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <Users className="w-6 h-6 text-blue-600" />
            <h3 className="font-bold text-[var(--color-ink)]">Consistent Brand Identity</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Ensure every sales proposal sent by your team reflects your brand standards and terms.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <ShieldCheck className="w-6 h-6 text-[var(--color-primary)]" />
            <h3 className="font-bold text-[var(--color-ink)]">Legal Validity Terms</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Include payment milestones, deposit requirements, and quote expiration clauses seamlessly.
            </p>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />

      <QuoteCtaBanner
        title="Ready to elevate your small business quoting?"
        description="Start creating professional quotations today with QuoteFlow. Free plan available."
        primaryButtonText="Draft a Free Quote"
        primaryButtonHref="/free-quotation-software#quote-maker"
      />
    </div>
  );
}
