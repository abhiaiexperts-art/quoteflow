import { notFound } from "next/navigation";
import Link from "next/link";
import { TEMPLATES } from "@/lib/templates-data";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { 
  SchemaOrg, 
  buildSoftwareAppSchema, 
  buildHowToSchema 
} from "@/components/seo/schema-org";
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  AlertTriangle,
  HelpCircle,
  FileCheck
} from "lucide-react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(TEMPLATES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const template = TEMPLATES[slug];

  if (!template) {
    return { title: "Template Not Found" };
  }

  return {
    title: `${template.title} | Free Online Quote Generator`,
    description: template.metaDescription,
    keywords: template.keywords,
    alternates: {
      canonical: `/templates/${template.slug}`,
    },
    openGraph: {
      title: `${template.title} | Free Online Quote Generator`,
      description: template.metaDescription,
      url: `/templates/${template.slug}`,
      type: "website",
    },
  };
}

export default async function IndustryTemplatePage({ params }: Props) {
  const { slug } = await params;
  const template = TEMPLATES[slug];

  if (!template) {
    notFound();
  }

  const relatedTemplates = Object.values(TEMPLATES)
    .filter((t) => t.slug !== template.slug)
    .slice(0, 3);

  const softwareSchema = buildSoftwareAppSchema({
    name: `${template.title} - QuoteFlow`,
    description: template.metaDescription,
    url: `https://quoteflow.com/templates/${template.slug}`,
    price: "0",
    currency: template.initialData.currency,
  });

  const howToSchema = buildHowToSchema({
    name: `How to Use and Customize the ${template.title}`,
    description: `Step-by-step instructions to create, calculate, and send a quotation using the ${template.title}.`,
    steps: [
      {
        name: "Step 1: Enter Business & Customer Details",
        text: "Input your legal company name, logo, contact details, and recipient billing information.",
      },
      {
        name: "Step 2: Customize Deliverables & Rates",
        text: "Review the pre-filled deliverables and adjust quantities, unit prices, or use AI to generate detailed scope descriptions.",
      },
      {
        name: "Step 3: Review Taxes, Currency & Terms",
        text: "Verify applicable GST/VAT tax rates, review payment terms, and check the live calculation preview.",
      },
      {
        name: "Step 4: Save & Share With Client",
        text: "Preview the generated proposal and send an interactive web link or export a clean PDF.",
      },
    ],
  });

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      {/* Schema.org Structured Data */}
      <SchemaOrg schema={[softwareSchema, howToSchema]} />

      {/* Global Marketing Navigation */}
      <MarketingNavbar createQuoteHref="#template-maker" />

      {/* Breadcrumb Navigation */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            { name: "Templates", href: "/templates" },
            { name: template.title, href: `/templates/${template.slug}` },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14 max-w-4xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider border border-[var(--color-primary)]/20">
          <Sparkles className="w-3.5 h-3.5" />
          {template.badge} • Free Quotation Template
        </span>

        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          {template.headline}
        </h1>

        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          {template.subheadline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs text-[var(--color-muted)]">
          <span className="font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> 100% Free Live Customization
          </span>
          <span>•</span>
          <span>Instant Live Preview</span>
          <span>•</span>
          <span>Pre-set Currency: {template.initialData.currency}</span>
        </div>
      </section>

      {/* AEO Direct Answer Summary */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AEOAnswerBox
          question={`What is the ${template.title}?`}
          definition={`The ${template.title} is an industry-tested cost estimation and proposal format tailored for ${template.industry}. It comes pre-configured with standard line items, units, regional taxes, and commercial payment terms to help you quote accurately and close deals faster.`}
          keyTakeaways={template.whenToUse}
          entityContext={`QuoteFlow Templates → ${template.title} → ${template.industry}`}
        />
      </section>

      {/* Interactive Live Studio with Preloaded Data */}
      <section id="template-maker" className="scroll-mt-16 px-4 sm:px-6 lg:px-8 pb-16 max-w-6xl mx-auto">
        <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-xl bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] text-xs">
          <div>
            <span className="font-bold text-[var(--color-ink)]">Interactive Editor:</span>{" "}
            <span className="text-[var(--color-body)]">
              This template is pre-loaded with realistic line items below. Edit values, add rows, or test AI writing for free.
            </span>
          </div>
          <Link
            href="/free-quotation-software"
            className="text-[var(--color-primary)] font-semibold hover:underline shrink-0"
          >
            Explore Free Quotation Software →
          </Link>
        </div>

        <QuoteMaker initialData={template.initialData} />
      </section>

      {/* Template Deep-Dive Sections: Fields Explained + Common Mistakes */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-[var(--color-surface-soft)]/60 border-t border-[var(--color-hairline)]">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Fields Explained */}
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                Template Breakdown
              </span>
              <h2 className="display-sm text-[var(--color-ink)]">
                Key Fields Explained in This Template
              </h2>
              <p className="text-xs sm:text-sm text-[var(--color-body)]">
                Understanding what each section achieves helps you protect your profit margins and prevent scope creep.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {template.fieldsExplained.map((field) => (
                <div
                  key={field.name}
                  className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-1.5"
                >
                  <h3 className="text-sm font-bold text-[var(--color-ink)] flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-[var(--color-primary)]" />
                    {field.name}
                  </h3>
                  <p className="text-xs text-[var(--color-body)] leading-relaxed">
                    {field.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Common Mistakes */}
          <div className="p-8 rounded-2xl bg-[var(--color-surface-card)] border border-amber-200/80 dark:border-amber-900/50 space-y-4">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h3 className="text-base font-bold">
                Common Quotation Mistakes to Avoid in {template.industry}
              </h3>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--color-body)]">
              {template.commonMistakes.map((mistake, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Template FAQs */}
      <FAQSection
        title={`FAQs About ${template.title}`}
        description={`Common questions about using, editing, and dispatching this quotation template.`}
        faqs={template.faqs}
      />

      {/* Related Templates */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-5xl mx-auto border-t border-[var(--color-hairline)]">
        <h2 className="text-xl font-bold text-[var(--color-ink)] text-center mb-8">
          Explore Other Free Quotation Templates
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedTemplates.map((t) => (
            <div
              key={t.slug}
              className="p-6 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                  {t.badge}
                </span>
                <h3 className="text-base font-bold text-[var(--color-ink)] mt-1">
                  {t.title}
                </h3>
                <p className="text-xs text-[var(--color-muted)] mt-1 line-clamp-2">
                  {t.subheadline}
                </p>
              </div>
              <Link
                href={`/templates/${t.slug}`}
                className="mt-4 text-xs font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1"
              >
                Use This Template <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <QuoteCtaBanner
        title={`Customize the ${template.title} for Free`}
        description="Edit every deliverable, calculate taxes automatically, and send professional proposals with QuoteFlow."
        primaryButtonText="Customize This Template Now"
        primaryButtonHref="#template-maker"
        secondaryButtonText="All Free Templates"
        secondaryButtonHref="/templates"
      />
    </div>
  );
}
