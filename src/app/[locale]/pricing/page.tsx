import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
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
import { formatCurrency } from "@/lib/utils";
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
    conceptKey: "pricing",
    currentLocale: locale,
    canonicalPath: `/${urlSlug}/pricing`,
  });

  return {
    title: `${m.navigation.pricing} | QuoteFlow`,
    description: m.landing.heroSubtitle,
    alternates: {
      canonical,
      languages: alternates.languages,
    },
    openGraph: {
      title: `${m.navigation.pricing} | QuoteFlow`,
      description: m.landing.heroSubtitle,
      url: canonical,
      locale: config.currencyLocale,
    },
  };
}

export default async function LocalizedPricingPage({ params }: Props) {
  const { locale: slug } = await params;
  const locale = urlSlugToLocale(slug);
  if (!locale) notFound();

  const m = getMessages(locale);
  const config = LOCALES_CONFIG[locale];
  const currency = config.defaultCurrency;

  const freePrice = formatCurrency(0, currency, locale);
  const proPrice = currency === "INR" 
    ? "₹999" 
    : currency === "BRL" 
    ? "R$ 49" 
    : "€14";

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <MarketingNavbar createQuoteHref={`/${localeToUrlSlug(locale)}#quote-maker`} />

      <section className="px-6 lg:px-8 py-20 max-w-5xl mx-auto text-center">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--color-surface-card)] text-[var(--color-primary)] text-xs font-semibold uppercase mb-4 border border-[var(--color-hairline)] shadow-xs">
          <Sparkles className="w-3.5 h-3.5 mr-1" />
          {m.navigation.pricing}
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-[var(--color-ink)] tracking-tight">
          {locale === "es" ? "Precios claros para negocios en crecimiento" :
           locale === "de" ? "Transparente Preise für wachsende Unternehmen" :
           locale === "pt-BR" ? "Preços transparentes para empresas em expansão" :
           locale === "fr" ? "Des tarifs simples pour les entreprises en croissance" :
           locale === "it" ? "Prezzi chiari e trasparenti per far crescere la tua attività" :
           "Pricing built for growing businesses"}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto">
          {locale === "es" ? "Comienza a cerrar propuestas hoy mismo sin costes ocultos ni permanencia." :
           locale === "de" ? "Gewinnen Sie mehr Aufträge ab sofort ohne versteckte Gebühren oder Bindung." :
           locale === "pt-BR" ? "Comece a fechar orçamentos hoje mesmo sem taxas ocultas ou fidelidade." :
           locale === "fr" ? "Signez vos devis plus rapidement sans frais cachés ni engagement." :
           locale === "it" ? "Inizia a chiudere preventivi oggi senza costi nascosti o vincoli." :
           "Start closing more proposals today without hidden fees or surprise lock-ins."}
        </p>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 max-w-4xl mx-auto text-left">
          {/* Free Tier */}
          <div className="p-8 bg-[var(--color-surface-card)] rounded-[var(--radius-lg)] border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[var(--color-ink)]">Starter</h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/80 dark:border-emerald-800/50 font-semibold">
                  {locale === "es" ? "Gratis Siempre" :
                   locale === "de" ? "Dauerhaft Kostenlos" :
                   locale === "pt-BR" ? "Grátis Para Sempre" :
                   locale === "fr" ? "Gratuit Pour Toujours" :
                   locale === "it" ? "Gratis per Sempre" :
                   "Free Forever"}
                </span>
              </div>
              <p className="text-xs text-[var(--color-muted)] mt-1">
                {locale === "es" ? "Ideal para autónomos y consultores" :
                 locale === "de" ? "Ideal für Freiberufler & Einzelunternehmer" :
                 locale === "pt-BR" ? "Ideal para autônomos e consultores" :
                 locale === "fr" ? "Idéal pour indépendants et consultants" :
                 locale === "it" ? "Ideale per liberi professionisti e freelance" :
                 "Ideal for solo freelancers & consultants"}
              </p>
              <div className="my-6">
                <span className="text-4xl font-bold text-[var(--color-ink)]">{freePrice}</span>
                <span className="text-xs text-[var(--color-muted)] ml-1">
                  {locale === "es" ? "/ mes" :
                   locale === "de" ? "/ Monat" :
                   locale === "pt-BR" ? "/ mês" :
                   locale === "fr" ? "/ mois" :
                   locale === "it" ? "/ mese" :
                   "/ month"}
                </span>
              </div>
              <ul className="space-y-3 text-sm text-[var(--color-body)]">
                {[
                  m.landing.instantPreview,
                  m.landing.smartCalculations,
                  m.landing.autoFollowUps,
                  m.landing.signatureTitle,
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={`/${localeToUrlSlug(locale)}#quote-maker`}
              className="mt-8 flex items-center justify-center w-full h-11 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
            >
              {locale === "es" ? "Crear presupuesto ahora" :
               locale === "de" ? "Angebot jetzt erstellen" :
               locale === "pt-BR" ? "Criar orçamento agora" :
               locale === "fr" ? "Créer un devis maintenant" :
               locale === "it" ? "Crea preventivo adesso" :
               "Make a Quote Now"}
            </Link>
          </div>

          {/* Pro Tier */}
          <div className="p-8 bg-[var(--color-surface-card)] rounded-[var(--radius-lg)] border-2 border-[var(--color-primary)] text-[var(--color-ink)] shadow-[var(--shadow-lg)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[var(--color-ink)]">Pro Delivery</h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--color-primary)] text-white font-semibold uppercase shadow-sm">
                  {locale === "es" ? "Acceso Total" :
                   locale === "de" ? "Vollzugriff" :
                   locale === "pt-BR" ? "Acesso Completo" :
                   locale === "fr" ? "Accès Complet" :
                   locale === "it" ? "Accesso Completo" :
                   "Full Access"}
                </span>
              </div>
              <p className="text-xs text-[var(--color-muted)] mt-1">
                {locale === "es" ? "Para agencias, pymes y negocios activos" :
                 locale === "de" ? "Für Agenturen, Handwerk und KMU" :
                 locale === "pt-BR" ? "Para agências e empresas em crescimento" :
                 locale === "fr" ? "Pour agences, artisans et PME" :
                 locale === "it" ? "Per agenzie, studi e piccole imprese" :
                 "For active agencies, contractors & teams"}
              </p>
              <div className="my-6">
                <span className="text-4xl font-bold text-[var(--color-ink)]">{proPrice}</span>
                <span className="text-xs text-[var(--color-muted)] ml-1">
                  {locale === "es" ? "/ mes" :
                   locale === "de" ? "/ Monat" :
                   locale === "pt-BR" ? "/ mês" :
                   locale === "fr" ? "/ mois" :
                   locale === "it" ? "/ mese" :
                   "/ month"}
                </span>
              </div>
              <ul className="space-y-3 text-sm text-[var(--color-body)]">
                {[
                  m.quotes.printPdf,
                  m.quotes.digitalSignature,
                  m.followups.title,
                  m.invoices.title,
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={`/${localeToUrlSlug(locale)}#quote-maker`}
              className="mt-8 flex items-center justify-center w-full h-11 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
            >
              {locale === "es" ? "Probar Pro sin compromiso" :
               locale === "de" ? "Pro unverbindlich testen" :
               locale === "pt-BR" ? "Testar Pro sem compromisso" :
               locale === "fr" ? "Essayer Pro sans engagement" :
               locale === "it" ? "Prova Pro senza impegno" :
               "Upgrade to Pro"}
            </Link>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
