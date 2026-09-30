import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  FileText, 
  Sparkles, 
  Mail, 
  BarChart3, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2,
  Globe 
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";
import { 
  SUPPORTED_LOCALES, 
  LOCALES_CONFIG,
  urlSlugToLocale, 
  localeToUrlSlug, 
  getMessages 
} from "@/lib/i18n";
import { buildInternationalMetadata } from "@/lib/i18n/hreflang";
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

  const { alternates, canonical } = buildInternationalMetadata({
    conceptKey: "features",
    currentLocale: locale,
    canonicalPath: `/${urlSlug}/features`,
  });

  return {
    title: `${m.navigation.features} | QuoteFlow`,
    description: m.landing.heroSubtitle,
    alternates: {
      canonical,
      languages: alternates.languages,
    },
    openGraph: {
      title: `${m.navigation.features} | QuoteFlow`,
      description: m.landing.heroSubtitle,
      url: canonical,
      locale: config.currencyLocale,
    },
  };
}

export default async function LocalizedFeaturesPage({ params }: Props) {
  const { locale: slug } = await params;
  const locale = urlSlugToLocale(slug);
  if (!locale) notFound();

  const m = getMessages(locale);

  const featureCards = [
    {
      icon: Sparkles,
      title: m.landing.instantPreview,
      description: m.landing.instantPreviewDesc,
      bullets: [
        m.ai.generateDescription,
        m.ai.parseRequirements,
        m.ai.improveText,
      ],
    },
    {
      icon: Mail,
      title: m.landing.autoFollowUps,
      description: m.landing.autoFollowUpsDesc,
      bullets: [
        m.followups.title,
        m.emails.followUpSubject.replace("{quoteNumber}", "001").replace("{businessName}", "QuoteFlow"),
        m.quotes.statusViewed,
      ],
    },
    {
      icon: FileText,
      title: m.landing.signatureTitle,
      description: m.landing.signatureDesc,
      bullets: [
        m.quotes.digitalSignature,
        m.quotes.customerView,
        m.quotes.acceptQuotation,
      ],
    },
    {
      icon: ShieldCheck,
      title: m.landing.smartCalculations,
      description: m.landing.smartCalculationsDesc,
      bullets: [
        m.settings.businessSettings,
        m.settings.defaultCurrency,
        m.settings.taxId,
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <MarketingNavbar createQuoteHref={`/${localeToUrlSlug(locale)}#quote-maker`} />

      <section className="px-6 lg:px-8 py-20 max-w-5xl mx-auto text-center">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--color-surface-card)] text-[var(--color-primary)] text-xs font-semibold uppercase mb-4 border border-[var(--color-hairline)] shadow-xs">
          <Sparkles className="w-3.5 h-3.5 mr-1" />
          {m.navigation.features}
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-[var(--color-ink)] tracking-tight">
          {locale === "es" ? "Todo lo necesario para presupuestar, enviar y cerrar ventas" :
           locale === "de" ? "Alles, was Sie zum Kalkulieren, Versenden und Abschließen brauchen" :
           locale === "pt-BR" ? "Tudo o que você precisa para cotar, enviar e fechar negócios" :
           locale === "fr" ? "Tout pour chiffrer, envoyer et signer vos propositions" :
           locale === "it" ? "Tutto il necessario per preventivare, inviare e concludere accordi" :
           "Everything you need to quote, send, and close deals"}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto">
          {m.landing.heroSubtitle}
        </p>

        {/* Feature Sections */}
        <div className="mt-20 space-y-12 text-left">
          {featureCards.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className={`flex flex-col md:flex-row items-center gap-10 p-8 sm:p-12 rounded-[var(--radius-lg)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold text-[var(--color-ink)]">
                    {feat.title}
                  </h2>
                  <p className="text-sm text-[var(--color-body)] leading-relaxed">
                    {feat.description}
                  </p>
                  <ul className="space-y-2 pt-2 text-xs sm:text-sm text-[var(--color-muted)]">
                    {feat.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Link
            href={`/${localeToUrlSlug(locale)}#quote-maker`}
            className="inline-flex items-center gap-2 h-12 px-8 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
          >
            {m.landing.ctaPrimary}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
