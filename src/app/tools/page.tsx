import Link from "next/link";
import { 
  Calculator, 
  FileText, 
  Mail, 
  Percent, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2,
  TrendingUp,
  Receipt
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg, buildSoftwareAppSchema } from "@/components/seo/schema-org";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Quotation & Invoice Tools for Businesses | QuoteFlow",
  description:
    "Free online business tools: quotation generator, invoice generator, markup calculator, margin calculator, and quote follow-up email generator. No signup required.",
  keywords: [
    "free quotation generator",
    "free invoice generator",
    "free quote generator",
    "free markup calculator",
    "free margin calculator",
    "free quote follow up email generator",
    "free quotation tools",
  ],
  alternates: {
    canonical: "/tools",
  },
  openGraph: {
    title: "Free Quotation & Pricing Tools | QuoteFlow",
    description:
      "Suite of free calculators and generators for business proposals, tax invoices, and cost estimating.",
    url: "/tools",
    type: "website",
  },
};

export default function ToolsHubPage() {
  const tools = [
    {
      title: "Free Invoice Generator",
      slug: "/tools/free-invoice-generator",
      badge: "New Billing Tool",
      icon: Receipt,
      description:
        "Create, calculate, and print professional tax invoices with live 2-way sync preview, automated GST/VAT math, and AI line item drafting.",
      benefits: ["Instant PDF & Print export", "GST CGST/SGST & IGST support", "AI item drafting assistant"],
    },
    {
      title: "Free Quotation Generator",
      slug: "/tools/free-quotation-generator",
      badge: "Flagship Tool",
      icon: FileText,
      description:
        "Draft, calculate, and preview complete business quotations online with instant GST/VAT math and AI-assisted line item writing.",
      benefits: ["Instant multi-currency calculations", "AI line item drafting", "Zero registration required"],
    },
    {
      title: "Free Markup Calculator",
      slug: "/tools/free-markup-calculator",
      badge: "Pricing Tool",
      icon: Calculator,
      description:
        "Calculate the perfect selling price, gross profit, and margin from your item cost and target markup percentage.",
      benefits: ["Live interactive calculation", "Markup vs margin comparison", "1-click export to quotation"],
    },
    {
      title: "Free Margin Calculator",
      slug: "/tools/free-margin-calculator",
      badge: "Profitability Tool",
      icon: Percent,
      description:
        "Input your cost and desired gross margin percentage to find the exact revenue and profit needed to keep your business profitable.",
      benefits: ["Gross margin percentage math", "Revenue targets breakdown", "Ideal for service proposals"],
    },
    {
      title: "Free Quote Follow-Up Email Generator",
      slug: "/tools/free-quote-follow-up-email-generator",
      badge: "Sales Closing Tool",
      icon: Mail,
      description:
        "Generate polite, high-converting follow-up emails for sent quotations. Choose from gentle reminders to limited-time expiry notices.",
      benefits: ["4 battle-tested follow-up tones", "Instant 1-click clipboard copy", "Boosts quote acceptance rates"],
    },
  ];

  const faqs = [
    {
      question: "Are these tools free to use?",
      answer: "Yes, all QuoteFlow calculators and generators are 100% free with no sign-up or credit card required.",
    },
    {
      question: "Can I transfer calculations directly into a QuoteFlow quotation?",
      answer: "Yes, each tool includes direct links to populate calculated rates into our live Quote Maker.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow Free Business Tools",
    description: "Free pricing calculators, quotation generators, and email follow-up generators for businesses.",
    url: "https://quoteflow.com/tools",
  });

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={appSchema} />
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs items={[{ name: "Free Tools", href: "/tools" }]} />
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-4xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider border border-[var(--color-primary)]/20">
          <Sparkles className="w-3.5 h-3.5" />
          Free Business Utilities
        </span>
        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          Free Quotation & Pricing Tools
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Simple, fast, and accurate tools to help you price your services, calculate profit margins, and follow up on client proposals.
        </p>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="What free quotation tools does QuoteFlow offer?"
          definition="QuoteFlow offers a suite of free business utilities including a live quotation generator, markup calculator, gross margin calculator, and automated follow-up email generator designed to help freelancers, contractors, and agencies win more deals."
          keyTakeaways={[
            "100% free with zero upfront sign-up barrier",
            "Eliminates pricing miscalculations and mathematical errors",
            "Connects seamlessly into QuoteFlow's quotation and tracking platform",
          ]}
          entityContext="QuoteFlow → Tools → Free Quotation Generator & Calculators"
        />
      </section>

      {/* Tools Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tools.map((tool) => (
            <div
              key={tool.slug}
              className="p-8 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">
                    <tool.icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] text-[var(--color-muted)] font-semibold">
                    {tool.badge}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-[var(--color-ink)]">
                  {tool.title}
                </h2>

                <p className="text-xs sm:text-sm text-[var(--color-body)] leading-relaxed">
                  {tool.description}
                </p>

                <ul className="space-y-1.5 text-xs text-[var(--color-muted)] pt-2 border-t border-[var(--color-hairline)]">
                  {tool.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={tool.slug}
                className="inline-flex items-center justify-center gap-2 h-11 w-full rounded-xl bg-[var(--color-primary)] text-white text-xs sm:text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-colors"
              >
                Open Free Tool
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <FAQSection faqs={faqs} />

      <QuoteCtaBanner
        title="Looking for complete quotation management?"
        description="QuoteFlow combines all these calculators with automated follow-ups, client tracking, and professional proposals."
        primaryButtonText="Explore Free Quotation Software"
        primaryButtonHref="/free-quotation-software"
      />
    </div>
  );
}
