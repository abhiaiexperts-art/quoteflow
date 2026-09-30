import Link from "next/link";
import { ArrowRight, Globe, Sparkles, CheckCircle2, ShieldCheck, MapPin, Calculator, FileText } from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { SchemaOrg, buildSoftwareAppSchema, buildOrganizationSchema, buildFAQSchema } from "@/components/seo/schema-org";
import { getAllCountries } from "@/lib/geo/countries";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Supported Countries, Currencies & Tax Systems | QuoteFlow Global Edition",
  description:
    "Generate compliant business quotations in 15+ countries and multiple currencies. Supports US Sales Tax, UK VAT, India GST (CGST/SGST/IGST), EU VAT (MwSt, TVA, IVA), UAE VAT, Latin America, and more.",
  keywords: [
    "multi-currency quotation software",
    "international quote generator",
    "gst quotation format india",
    "vat quotation maker uk",
    "vat quotation uae",
    "software de presupuestos mexico",
    "angebotssoftware deutschland",
  ],
  alternates: {
    canonical: "https://quoteflow.com/countries",
    languages: {
      en: "https://quoteflow.com/countries",
      es: "https://quoteflow.com/es",
      de: "https://quoteflow.com/de",
      "pt-BR": "https://quoteflow.com/pt-br",
      fr: "https://quoteflow.com/fr",
      it: "https://quoteflow.com/it",
      "x-default": "https://quoteflow.com/countries",
    },
  },
};

export default function CountriesDirectoryPage() {
  const countries = getAllCountries();

  const faqs = [
    {
      question: "How does QuoteFlow handle multi-currency quotations?",
      answer:
        "QuoteFlow lets you emit quotations in any major global currency (USD, EUR, GBP, INR, AED, CAD, AUD, MXN, BRL, COP, SGD, JPY). Each currency automatically applies authentic local number formatting, decimal separators, and currency symbols.",
    },
    {
      question: "Can I customize the tax rules for different countries?",
      answer:
        "Yes. QuoteFlow provides country presets for local compliance: India GST (with CGST, SGST, IGST and HSN/SAC codes), UK & EU VAT (with reverse charge applicability), US Sales Tax, Latin America IVA/ISS, and UAE VAT (with TRN validation).",
    },
    {
      question: "Can international clients view and approve quotes online?",
      answer:
        "Yes. Your clients anywhere in the world receive a secure, responsive link where they can review proposal items in their currency, view legal terms, and authorize with a legal digital signature directly from mobile or desktop.",
    },
    {
      question: "Are automated follow-up emails sent in the client's language?",
      answer:
        "QuoteFlow supports automated reminders in 6 languages (English, Spanish, German, French, Italian, and Portuguese). You can customize templates to match your client's region and communication preferences.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow Global - Multi-Country Quotation Software",
    description: "Cloud quotation maker supporting 15+ countries, multiple currencies, and localized tax systems.",
    url: "https://quoteflow.com/countries",
    price: "0",
    currency: "USD",
  });

  const breadcrumbs = [
    { name: "Countries & Currencies", href: "/countries" },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={[appSchema, buildOrganizationSchema(), buildFAQSchema(faqs)]} />
      <MarketingNavbar createQuoteHref="/#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-4xl mx-auto text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 text-xs font-semibold text-[var(--color-primary)]">
          <Globe className="w-3.5 h-3.5" />
          Global Multi-Country & Multi-Currency Engine
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)]">
          Create Compliant Quotations Across 15+ Countries
        </h1>

        <p className="text-base sm:text-lg text-[var(--color-body)] leading-relaxed max-w-3xl mx-auto">
          Tailored quotation formats, automatic local tax calculations (GST, VAT, IVA, MwSt, Sales Tax), multi-currency pricing, and legal digital signatures for freelancers and global enterprises.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/#quote-maker"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-hover)] transition-all shadow-xs"
          >
            Create a Quote Now
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-surface-soft)] transition-all shadow-xs"
          >
            View Regional Pricing
          </Link>
        </div>
      </section>

      {/* AEO Answer Box */}
      <section className="px-4 sm:px-6 lg:px-8 pb-10 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="What makes an international quotation legally compliant?"
          definition="An international quotation must accurately reflect: (1) currency ISO code and formatting, (2) buyer and vendor legal registration numbers (e.g. GSTIN, VAT No, EIN, RFC, CNPJ), (3) itemized local tax rates, (4) clear payment terms with international banking details (SWIFT/IBAN/ACH/UPI), and (5) quotation expiration date."
        />
      </section>

      {/* Grid of Countries */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-ink)]">
              Supported Regional Markets & Tax Standards
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
              Click on any country to explore its tax format or launch its dedicated quotation generator.
            </p>
          </div>
          <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] text-xs font-semibold text-[var(--color-ink)]">
            {countries.length} Regional Presets
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {countries.map((c) => {
            const hasDedicatedPage = Boolean(c.dedicatedRoute);
            return (
              <div
                key={c.code}
                className="p-5 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] hover:border-[var(--color-primary)]/40 transition-all shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-3xl leading-none">{c.flag}</span>
                      <div>
                        <h3 className="font-bold text-sm text-[var(--color-ink)]">{c.name}</h3>
                        <p className="text-xs text-[var(--color-muted)]">{c.localName}</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] text-[var(--color-primary)]">
                      {c.defaultCurrency} ({c.currencySymbol})
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[var(--color-hairline)] space-y-2 text-xs">
                    <div className="flex items-center justify-between text-[var(--color-muted)]">
                      <span>Primary Tax:</span>
                      <strong className="text-[var(--color-ink)]">
                        {c.tax.taxName} ({c.tax.defaultRate}%)
                      </strong>
                    </div>
                    <div className="flex items-center justify-between text-[var(--color-muted)]">
                      <span>Tax Identifier:</span>
                      <span className="font-mono text-[11px] text-[var(--color-ink)]">{c.tax.taxIdLabel}</span>
                    </div>
                    <div className="flex items-center justify-between text-[var(--color-muted)]">
                      <span>Pro Plan Pricing:</span>
                      <strong className="text-[var(--color-primary)]">{c.pricing.proMonthlyFormatted} / mo</strong>
                    </div>
                    <div className="flex items-center justify-between text-[var(--color-muted)]">
                      <span>Banking / Settlement:</span>
                      <span className="text-[11px] text-[var(--color-ink)] truncate max-w-[170px] text-right">
                        {c.bankingLabel}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[var(--color-hairline)] flex items-center gap-2">
                  {hasDedicatedPage ? (
                    <Link
                      href={c.dedicatedRoute!}
                      className="w-full h-9 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                    >
                      <span>Open {c.name} Generator</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : (
                    <Link
                      href={`/#quote-maker`}
                      className="w-full h-9 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-soft)] hover:border-[var(--color-primary)] text-[var(--color-ink)] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Create {c.defaultCurrency} Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core Multi-Country Features */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-[var(--color-surface-soft)]/50 border-y border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
              Engineered for Global Freelancers & Cross-Border Agencies
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-muted)]">
              Everything you need to send proposals to international clients with confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">
                <Calculator className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-[var(--color-ink)]">Intelligent Tax Breakdowns</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Whether applying intrastate CGST+SGST in India, reverse charge VAT in the European Union, or federal/provincial taxes in Canada, calculations are instant and accurate.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-[var(--color-ink)]">Digital Signature Compliance</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Legally bind quote approvals with touch-drawn signatures, timestamps, IP tracking, and audit-ready verification logs stored safely on the cloud.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-[var(--color-ink)]">Seamless Invoicing Conversion</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Once a client approves a quotation, convert it into an invoice with a single click. Keep line items, currency formatting, and tax records completely consistent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto">
        <FAQSection
          title="Frequently Asked Questions about International Quotations"
          description="Everything you need to know about issuing quotes across different countries and currencies."
          faqs={faqs}
        />
      </section>

      <MarketingFooter />
    </div>
  );
}
