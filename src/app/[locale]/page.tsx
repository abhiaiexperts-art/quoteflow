import Link from "next/link";
import { notFound } from "next/navigation";
import { Sparkles, ArrowRight, ShieldCheck, Zap, Globe, CheckCircle2 } from "lucide-react";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { createClient } from "@/lib/supabase/server";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";
import { 
  SUPPORTED_LOCALES, 
  LOCALES_CONFIG,
  urlSlugToLocale, 
  localeToUrlSlug, 
  getMessages, 
  type Locale 
} from "@/lib/i18n";
import { buildInternationalMetadata } from "@/lib/i18n/hreflang";
import { SchemaOrg, buildSoftwareAppSchema, buildOrganizationSchema, buildFAQSchema } from "@/components/seo/schema-org";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({
    locale: localeToUrlSlug(locale),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: slug } = await params;
  const locale = urlSlugToLocale(slug);
  if (!locale) return {};

  const m = getMessages(locale);
  const config = LOCALES_CONFIG[locale];
  const urlSlug = localeToUrlSlug(locale);
  const canonicalPath = locale === "en" ? "/" : `/${urlSlug}`;

  const { alternates, canonical } = buildInternationalMetadata({
    conceptKey: "home",
    currentLocale: locale,
    canonicalPath,
  });

  const pageTitle = `${m.landing.heroTitle} — ${m.landing.heroHighlight} | QuoteFlow`;
  const pageDescription = m.landing.heroSubtitle;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical,
      languages: alternates.languages,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonical,
      type: "website",
      locale: config.currencyLocale,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
    },
  };
}

export default async function LocalizedHomePage({ params }: Props) {
  const { locale: slug } = await params;
  const locale = urlSlugToLocale(slug);

  if (!locale) {
    notFound();
  }

  const m = getMessages(locale);
  const config = LOCALES_CONFIG[locale];

  let user: { email?: string; name?: string } | null = null;
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (data?.user) {
      user = {
        email: data.user.email,
        name: data.user.user_metadata?.full_name || data.user.email?.split("@")[0],
      };
    }
  } catch {}

  const localizedFaqs = [
    { question: m.faq.question1, answer: m.faq.answer1 },
    { question: m.faq.question2, answer: m.faq.answer2 },
    { question: m.faq.question3, answer: m.faq.answer3 },
    { question: m.faq.question4, answer: m.faq.answer4 },
    { question: m.faq.question5, answer: m.faq.answer5 },
    { question: m.faq.question6, answer: m.faq.answer6 },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow",
    description: m.landing.heroSubtitle,
    url: `https://quoteflow.com${locale === "en" ? "/" : `/${localeToUrlSlug(locale)}`}`,
    currency: config.defaultCurrency,
    features: [
      m.landing.instantPreview,
      m.landing.smartCalculations,
      m.landing.autoFollowUps,
      m.landing.signatureTitle,
    ],
  });

  const orgSchema = buildOrganizationSchema();
  const faqSchema = buildFAQSchema(localizedFaqs);

  // Determine SEO landing page link based on locale
  const seoLandingLink = 
    locale === "es" ? "/es/software-de-presupuestos" :
    locale === "de" ? "/de/angebotssoftware" :
    locale === "pt-BR" ? "/pt-br/software-de-orcamento" :
    locale === "fr" ? "/fr/logiciel-de-devis" :
    locale === "it" ? "/it/software-preventivi" :
    "/free-quotation-software";

  return (
    <div className="min-h-screen">
      {/* Schema.org Structured Data */}
      <SchemaOrg schema={[appSchema, orgSchema, faqSchema]} />

      {/* Responsive Navigation */}
      <MarketingNavbar user={user} createQuoteHref="#quote-maker" />

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 bg-[var(--color-canvas)]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--color-surface-card)] text-[var(--color-primary)] text-xs font-semibold tracking-wide uppercase mb-6 border border-[var(--color-hairline)] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            {m.landing.badge}
          </span>

          <h1 className="display-xl mb-6 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            {m.landing.heroTitle}
            <br />
            <span className="text-[var(--color-primary)]">{m.landing.heroHighlight}</span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2">
            {m.landing.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-md mx-auto sm:max-w-none px-4">
            <Link
              href="#quote-maker"
              className="inline-flex items-center justify-center gap-2 h-12 w-full sm:w-auto px-8 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
            >
              {m.landing.ctaPrimary}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={seoLandingLink}
              className="inline-flex items-center justify-center h-12 w-full sm:w-auto px-8 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm font-semibold border border-[var(--color-hairline)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-primary)] transition-all shadow-xs"
            >
              {locale === "es" ? "Software de presupuestos" :
               locale === "de" ? "Angebotssoftware entdecken" :
               locale === "pt-BR" ? "Software de orçamento" :
               locale === "fr" ? "Logiciel de devis" :
               locale === "it" ? "Software preventivi" :
               "Free Quotation Software"}
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Free Trial QuoteMaker Section */}
      <section
        id="quote-maker"
        className="scroll-mt-16 px-4 sm:px-6 lg:px-8 py-16 lg:py-24 bg-[var(--color-surface-soft)]/60 dark:bg-[var(--color-surface-soft)]/20 border-y border-[var(--color-hairline)]"
      >
        <span id="try" className="scroll-mt-16 block" />
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold tracking-wide uppercase mb-3 border border-[var(--color-primary)]/20">
              {m.quotes.preview}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
              {m.landing.featuresTitle}
            </h2>
            <p className="text-sm text-[var(--color-muted)] mt-2">
              {m.landing.featuresSubtitle}
            </p>
          </div>

          <div className="bg-[var(--color-surface-card)] rounded-2xl border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] overflow-hidden">
            <QuoteMaker
              initialData={{
                currency: config.defaultCurrency,
              }}
            />
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">{m.landing.instantPreview}</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">{m.landing.instantPreviewDesc}</p>
          </div>

          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">{m.landing.smartCalculations}</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">{m.landing.smartCalculationsDesc}</p>
          </div>

          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">{m.landing.autoFollowUps}</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">{m.landing.autoFollowUpsDesc}</p>
          </div>

          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">{m.landing.signatureTitle}</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">{m.landing.signatureDesc}</p>
          </div>
        </div>
      </section>

      {/* AEO / GEO Answer Box */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-4xl mx-auto">
        <div className="p-6 sm:p-8 rounded-2xl bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
            AI Overview & Quick Answer
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]">
            {m.faq.question1}
          </h2>
          <p className="text-sm text-[var(--color-body)] leading-relaxed">
            {m.faq.answer1}
          </p>
          <div className="pt-2 flex flex-wrap gap-2 text-xs">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-[var(--color-muted)]">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {config.nativeName}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-[var(--color-muted)]">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {config.defaultCurrency} Support
            </span>
          </div>
        </div>
      </section>

      {/* Localized FAQ Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto border-t border-[var(--color-hairline)]">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
            {m.landing.faqTitle}
          </h2>
          <p className="text-sm text-[var(--color-muted)] mt-1">
            {m.faq.question2}
          </p>
        </div>

        <div className="space-y-4">
          {localizedFaqs.map((faq, i) => (
            <details
              key={i}
              className="group p-5 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] transition-all"
            >
              <summary className="font-semibold text-sm sm:text-base text-[var(--color-ink)] cursor-pointer list-none flex items-center justify-between">
                <span>{faq.question}</span>
                <span className="text-[var(--color-muted)] group-open:rotate-180 transition-transform">
                  ▾
                </span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm text-[var(--color-body)] leading-relaxed border-t border-[var(--color-hairline)] pt-3">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA Footer */}
      <MarketingFooter />
    </div>
  );
}
