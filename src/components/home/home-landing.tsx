"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, Zap, Globe, FileText, Mail, BarChart3, Check, Receipt } from "lucide-react";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { InvoiceMaker } from "@/components/invoices/invoice-maker";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";
import { useTranslation, useLocale } from "@/lib/i18n/context";
import { getLocalizedPath } from "@/lib/i18n/slugs";
import { useCountry, type CountryCode } from "@/lib/geo";

interface Props {
  user?: { email?: string; name?: string } | null;
}

export function HomeLanding({ user }: Props) {
  const { t, locale } = useTranslation();
  const { country, setCountry } = useCountry();
  const [activeStudio, setActiveStudio] = useState<"quote" | "invoice">("quote");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      if (hash === "#invoice-generator" || hash === "#invoice-maker") {
        setActiveStudio("invoice");
      }
    }
  }, []);

  const seoLandingLink = getLocalizedPath("free-quotation-software", locale);

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      {/* Responsive Navigation */}
      <MarketingNavbar user={user} createQuoteHref="#quote-maker" />

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 bg-[var(--color-canvas)]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--color-surface-card)] text-[var(--color-primary)] text-xs font-semibold tracking-wide uppercase mb-6 border border-[var(--color-hairline)] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            {t("landing.badge")}
          </span>

          <h1 className="display-xl mb-6 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-ink)]">
            {t("landing.heroTitle")}
            <br />
            <span className="text-[var(--color-primary)]">{t("landing.heroHighlight")}</span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2">
            {t("landing.heroSubtitle")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-md mx-auto sm:max-w-none px-4">
            <Link
              href="#quote-maker"
              onClick={() => setActiveStudio("quote")}
              className="inline-flex items-center justify-center gap-2 h-12 w-full sm:w-auto px-7 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
            >
              <FileText className="w-4 h-4" />
              <span>{t("landing.ctaPrimary")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#quote-maker"
              onClick={() => setActiveStudio("invoice")}
              className="inline-flex items-center justify-center gap-2 h-12 w-full sm:w-auto px-7 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm font-semibold border border-[var(--color-hairline)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-primary)] transition-all shadow-xs"
            >
              <Receipt className="w-4 h-4 text-[var(--color-primary)]" />
              <span>Generate Tax Invoice</span>
            </Link>
            <Link
              href={seoLandingLink}
              className="inline-flex items-center justify-center h-12 w-full sm:w-auto px-6 rounded-[var(--radius-md)] bg-transparent text-[var(--color-muted)] hover:text-[var(--color-ink)] text-sm font-medium transition-colors"
            >
              {t("navigation.freeQuoteSoftware")}
            </Link>
          </div>

          <p className="mt-4 text-xs text-[var(--color-muted)]">
            ✨ Professional Quotes & Tax Invoices • Real-Time 2-Way Preview • Automated GST / Multi-Currency • Zero Sign-Up Required
          </p>
        </div>
      </section>

      {/* Interactive Free Trial QuoteMaker / InvoiceMaker Studio Section */}
      <section
        id="quote-maker"
        className="scroll-mt-16 px-4 sm:px-6 lg:px-8 py-16 lg:py-24 bg-[var(--color-surface-soft)]/60 dark:bg-[var(--color-surface-soft)]/20 border-y border-[var(--color-hairline)]"
      >
        <span id="try" className="scroll-mt-16 block" />
        <span id="invoice-maker" className="scroll-mt-16 block" />
        <span id="invoice-generator" className="scroll-mt-16 block" />
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            {/* Mode Switcher Tabs */}
            <div className="flex items-center justify-center">
              <div className="inline-flex p-1.5 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-xs">
                <button
                  type="button"
                  onClick={() => setActiveStudio("quote")}
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeStudio === "quote"
                      ? "bg-[var(--color-primary)] text-white shadow-xs"
                      : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Quotation Maker</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStudio("invoice")}
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeStudio === "invoice"
                      ? "bg-[var(--color-primary)] text-white shadow-xs"
                      : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  <Receipt className="w-4 h-4" />
                  <span>Tax Invoice Generator</span>
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold uppercase bg-amber-400 text-amber-950">
                    New
                  </span>
                </button>
              </div>
            </div>

            <h2 className="display-lg text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
              {activeStudio === "quote" ? "Interactive Quotation Studio" : "Interactive Tax Invoice Studio"}
            </h2>
            <p className="text-sm text-[var(--color-muted)]">
              {activeStudio === "quote"
                ? "Draft, calculate, and preview complete quotations in real-time. Export watermark-free PDFs or send to clients with 1-click."
                : "Create, itemize, and print compliant business tax invoices with GST/VAT breakdown, banking instructions, and payment terms."}
            </p>
          </div>

          {/* Quick Regional Presets Bar for Homepage */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto px-2">
            <span className="text-xs font-semibold text-[var(--color-muted)] flex items-center gap-1.5 mr-1">
              <Globe className="w-3.5 h-3.5 text-[var(--color-primary)]" />
              Popular Regional Presets:
            </span>
            {[
              { code: "US" as CountryCode, label: "🇺🇸 United States (USD $)" },
              { code: "GB" as CountryCode, label: "🇬🇧 United Kingdom (GBP £)" },
              { code: "IN" as CountryCode, label: "🇮🇳 India (INR ₹)" },
              { code: "JP" as CountryCode, label: "🇯🇵 Japan (JPY ¥)" },
              { code: "CA" as CountryCode, label: "🇨🇦 Canada (CAD $)" },
              { code: "AU" as CountryCode, label: "🇦🇺 Australia (AUD $)" },
              { code: "DE" as CountryCode, label: "🇩🇪 Germany (EUR €)" },
              { code: "AE" as CountryCode, label: "🇦🇪 UAE (AED)" },
            ].map((preset) => {
              const isActive = country.code === preset.code;
              return (
                <button
                  key={preset.code}
                  type="button"
                  onClick={() => setCountry(preset.code)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[var(--color-primary)] text-white shadow-xs font-bold ring-2 ring-[var(--color-primary)]/20"
                      : "bg-[var(--color-surface-card)] hover:bg-[var(--color-surface-soft)] text-[var(--color-ink)] border border-[var(--color-hairline)] hover:border-[var(--color-primary)]/40"
                  }`}
                >
                  <span>{preset.label}</span>
                  {isActive && <Check className="w-3 h-3 stroke-[3]" />}
                </button>
              );
            })}
          </div>

          <div className="bg-[var(--color-surface-card)] rounded-2xl border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] overflow-hidden">
            {activeStudio === "quote" ? (
              <QuoteMaker initialUser={user} />
            ) : (
              <div className="p-4 sm:p-6">
                <InvoiceMaker isDashboard={false} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section id="features" className="px-6 lg:px-8 py-20 lg:py-24 bg-[var(--color-surface-soft)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="display-lg mb-4 text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
              {t("landing.featuresTitle")}
            </h2>
            <p className="text-[var(--color-body)] max-w-2xl mx-auto text-sm sm:text-base">
              {t("landing.featuresSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[var(--color-ink)]">{t("landing.instantPreview")}</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">{t("landing.instantPreviewDesc")}</p>
            </div>

            <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[var(--color-ink)]">{t("landing.smartCalculations")}</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">{t("landing.smartCalculationsDesc")}</p>
            </div>

            <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center">
                <Receipt className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[var(--color-ink)]">Tax Invoicing & Billing</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                1-click conversion from accepted quotes to compliant GST/VAT tax invoices. Track receivables, due dates, and paid settlements.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[var(--color-ink)]">{t("landing.autoFollowUps")}</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">{t("landing.autoFollowUpsDesc")}</p>
            </div>

            <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[var(--color-ink)]">{t("landing.signatureTitle")}</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">{t("landing.signatureDesc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="px-6 lg:px-8 py-20 lg:py-24 bg-[var(--color-canvas)]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="display-lg mb-4 text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
              {t("landing.readyToAccelerate")}
            </h2>
            <p className="text-[var(--color-body)] text-sm sm:text-base">
              {t("landing.noCreditCard")}
            </p>
          </div>

          <div className="space-y-12">
            {[
              {
                step: "1",
                title: t("landing.instantPreview"),
                description: t("landing.instantPreviewDesc"),
              },
              {
                step: "2",
                title: t("landing.smartCalculations"),
                description: t("landing.smartCalculationsDesc"),
              },
              {
                step: "3",
                title: t("landing.autoFollowUps"),
                description: t("landing.autoFollowUpsDesc"),
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-6 items-start">
                <div className="shrink-0 w-10 h-10 rounded-full bg-[var(--color-primary)] text-[var(--color-on-primary)] flex items-center justify-center text-sm font-bold shadow-xs">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--color-ink)] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--color-body)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Localized FAQ Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto border-t border-[var(--color-hairline)]">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
            {t("landing.faqTitle")}
          </h2>
          <p className="text-sm text-[var(--color-muted)] mt-1">
            {t("landing.faqSubtitle")}
          </p>
        </div>

        <div className="space-y-4">
          {[
            { q: t("faq.question1"), a: t("faq.answer1") },
            {
              q: "Can I generate invoices and convert accepted quotes to tax invoices?",
              a: "Yes! QuoteFlow has a complete built-in Tax Invoice Generator. You can draft standalone invoices with banking details, payment terms (Net 15, Net 30, Due Upon Receipt), and automatic GST/VAT breakdowns. When a client accepts your quotation, convert it into an invoice with 1 click."
            },
            { q: t("faq.question2"), a: t("faq.answer2") },
            { q: t("faq.question3"), a: t("faq.answer3") },
            { q: t("faq.question4"), a: t("faq.answer4") },
            { q: t("faq.question5"), a: t("faq.answer5") },
          ].map((faq, i) => (
            <details
              key={i}
              className="group p-5 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] transition-all cursor-pointer"
            >
              <summary className="font-semibold text-sm sm:text-base text-[var(--color-ink)] list-none flex items-center justify-between">
                <span>{faq.q}</span>
                <span className="text-[var(--color-muted)] group-open:rotate-180 transition-transform">
                  ▾
                </span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm text-[var(--color-body)] leading-relaxed border-t border-[var(--color-hairline)] pt-3">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Dynamic Localized Pricing Section */}
      <section id="pricing" className="px-6 lg:px-8 py-20 lg:py-24 bg-[var(--color-surface-soft)]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="display-lg mb-4 text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
              {locale === "es" ? "Precios simples y transparentes" :
               locale === "de" ? "Einfache, transparente Preise" :
               locale === "fr" ? "Tarifs simples et transparents" :
               locale === "it" ? "Prezzi semplici e trasparenti" :
               locale === "pt-BR" ? "Preços simples e transparentes" :
               "Simple, transparent pricing"}
            </h2>
            <p className="text-[var(--color-body)] text-sm sm:text-base">
              {locale === "es" ? "Crea presupuestos gratis. Actualiza cuando estés listo para exportar y enviar." :
               locale === "de" ? "Erstellen Sie Angebote kostenlos. Upgraden Sie, wenn Sie bereit sind zu exportieren." :
               locale === "fr" ? "Créez des devis gratuitement. Passez au forfait supérieur quand vous êtes prêt." :
               locale === "it" ? "Crea preventivi gratuitamente. Effettua l'upgrade quando sei pronto a esportare." :
               locale === "pt-BR" ? "Crie orçamentos grátis. Atualize quando estiver pronto para exportar." :
               "Create quotes for free. Upgrade when you are ready to export and send."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Free Tier */}
            <div className="p-8 bg-[var(--color-surface-card)] rounded-[var(--radius-lg)] border border-[var(--color-hairline)] flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                  {locale === "es" ? "Creador de Presupuestos" :
                   locale === "pt-BR" ? "Criador de Orçamentos" :
                   locale === "de" ? "Angebots-Ersteller" :
                   locale === "fr" ? "Créateur de Devis" :
                   locale === "it" ? "Creatore di Preventivi" :
                   "Quote Maker"}
                </h3>
                <div className="mt-4 mb-6">
                  <span className="text-3xl font-bold text-[var(--color-ink)]">{country.pricing.currencySymbol}0</span>
                  <span className="text-[var(--color-muted)] text-sm ml-1">
                    {locale === "es" ? "/para siempre" :
                     locale === "pt-BR" ? "/para sempre" :
                     locale === "de" ? "/für immer" :
                     locale === "fr" ? "/à vie" :
                     locale === "it" ? "/per sempre" :
                     "/forever"}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {(
                    locale === "es" ? [
                      "Generador instantáneo de presupuestos",
                      "Mejora de descripciones con IA",
                      "Cálculo multimoneda e impuestos",
                      "Unidades de medida personalizadas",
                      "Vista previa interactiva en vivo",
                      "Sin registro previo para diseñar",
                    ] :
                    locale === "pt-BR" ? [
                      "Gerador instantâneo de orçamentos",
                      "Melhoria de descrições com IA",
                      "Cálculo multimoeda e tributário",
                      "Unidades de medida personalizadas",
                      "Pré-visualização interativa em tempo real",
                      "Sem necessidade de cadastro prévio",
                    ] :
                    locale === "de" ? [
                      "Sofortiger Angebotsgenerator",
                      "KI-optimierte Beschreibungen",
                      "Mehrwährungs- & Steuerberechnung",
                      "Benutzerdefinierte Maßeinheiten",
                      "Interaktive Live-Dokumentenvorschau",
                      "Keine Registrierung zum Erstellen nötig",
                    ] :
                    locale === "fr" ? [
                      "Générateur instantané de devis",
                      "Optimisation des descriptions par IA",
                      "Calcul multi-devises et taxes",
                      "Unités de mesure personnalisées",
                      "Aperçu interactif en direct",
                      "Aucune inscription requise pour créer",
                    ] :
                    locale === "it" ? [
                      "Generatore istantaneo di preventivi",
                      "Perfezionamento descrizioni con IA",
                      "Calcolo multivaluta e imposte",
                      "Unità di misura personalizzate",
                      "Anteprima interattiva in tempo reale",
                      "Nessuna registrazione per creare",
                    ] : [
                      "Instant quote generator",
                      "AI description polish",
                      "Multi-currency & tax calculation",
                      "Custom measurement units",
                      "Live interactive document preview",
                      "No sign-up required to create",
                    ]
                  ).map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-[var(--color-body)]">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="#quote-maker"
                className="flex items-center justify-center w-full h-10 rounded-[var(--radius-md)] bg-[var(--color-surface-soft)] text-[var(--color-ink)] text-sm font-medium border border-[var(--color-hairline)] hover:bg-[var(--color-primary)] hover:text-white transition-colors"
              >
                {locale === "es" ? "Hacer un presupuesto ahora" :
                 locale === "pt-BR" ? "Criar Orçamento Agora" :
                 locale === "de" ? "Jetzt Angebot erstellen" :
                 locale === "fr" ? "Créer un devis maintenant" :
                 locale === "it" ? "Crea preventivo adesso" :
                 "Make a Quote Now"}
              </Link>
            </div>

            {/* Pro Tier */}
            <div className="p-8 bg-[var(--color-surface-card)] rounded-[var(--radius-lg)] border-2 border-[var(--color-primary)] shadow-md shadow-[var(--color-primary)]/10 flex flex-col justify-between relative">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                    {locale === "es" ? "Acceso Pro & Envío" :
                     locale === "pt-BR" ? "Entrega Pro & Envio" :
                     locale === "de" ? "Pro-Versand & Export" :
                     locale === "fr" ? "Accès Pro & Envoi" :
                     locale === "it" ? "Invio & Accesso Pro" :
                     "Pro Delivery"}
                  </h3>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[var(--color-primary)] text-white text-xs font-semibold uppercase tracking-wide">
                    {locale === "es" ? "Acceso Total" :
                     locale === "pt-BR" ? "Acesso Total" :
                     locale === "de" ? "Voller Zugriff" :
                     locale === "fr" ? "Accès Complet" :
                     locale === "it" ? "Accesso Completo" :
                     "Full Access"}
                  </span>
                </div>
                <div className="mt-4 mb-6">
                  <span className="text-3xl font-bold text-[var(--color-ink)]">
                    {country.pricing.proMonthlyFormatted}
                  </span>
                  <span className="text-[var(--color-muted)] text-sm ml-1">
                    {locale === "es" ? "/mes" :
                     locale === "pt-BR" ? "/mês" :
                     locale === "de" ? "/Monat" :
                     locale === "fr" ? "/mois" :
                     locale === "it" ? "/mese" :
                     "/month"}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {(
                    locale === "es" ? [
                      "Descargas ilimitadas de PDF (sin marca de agua)",
                      "Envío directo al email del cliente",
                      "Secuencias automáticas de seguimiento",
                      "Aprobación y firma digital del cliente",
                      "Presupuestos guardados y CRM de clientes",
                      "Eliminar marca de QuoteFlow",
                    ] :
                    locale === "pt-BR" ? [
                      "Downloads ilimitados de PDF (sem marca d'água)",
                      "Envio direto para o email do cliente",
                      "Sequências automáticas de acompanhamento",
                      "Rastreamento e aprovação digital do cliente",
                      "Orçamentos salvos e CRM de clientes ilimitados",
                      "Remoção de marca d'água e branding",
                    ] :
                    locale === "de" ? [
                      "Unbegrenzte PDF-Downloads (ohne Wasserzeichen)",
                      "Direkter E-Mail-Versand an Kunden",
                      "Automatische Nachfass-Sequenzen",
                      "Kundenansicht-Tracking & digitale Freigabe",
                      "Unbegrenzte Angebote & Kunden-CRM",
                      "Kein QuoteFlow-Branding",
                    ] :
                    locale === "fr" ? [
                      "Téléchargements PDF illimités (sans filigrane)",
                      "Envoi direct par e-mail au client",
                      "Relances automatiques par e-mail",
                      "Suivi de lecture et signature électronique",
                      "Devis enregistrés et CRM client illimités",
                      "Suppression de la marque QuoteFlow",
                    ] :
                    locale === "it" ? [
                      "Download PDF illimitati (senza filigrana)",
                      "Invio diretto per email al cliente",
                      "Sequenze automatiche di promemoria",
                      "Tracciamento visualizzazione e firma digitale",
                      "Preventivi salvati e CRM clienti illimitati",
                      "Rimozione del marchio QuoteFlow",
                    ] : [
                      "Unlimited PDF downloads (no watermark)",
                      "Direct client email dispatch",
                      "Automated client follow-up sequences",
                      "Client view tracking & digital approval",
                      "Unlimited saved quotes & customer CRM",
                      "Remove all QuoteFlow branding",
                    ]
                  ).map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-[var(--color-body)]">
                      <Check className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="#quote-maker"
                className="flex items-center justify-center w-full h-10 rounded-[var(--radius-md)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-sm font-medium transition-colors shadow-sm"
              >
                {locale === "es" ? "Desbloquear al descargar o enviar" :
                 locale === "pt-BR" ? "Desbloquear ao Baixar ou Enviar" :
                 locale === "de" ? "Beim Herunterladen / Senden freischalten" :
                 locale === "fr" ? "Débloquer au téléchargement / envoi" :
                 locale === "it" ? "Sblocca al download / invio" :
                 "Unlock on Download / Send"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 lg:px-8 py-20 lg:py-24 bg-[var(--color-primary)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="display-lg text-[var(--color-on-primary)] mb-4 text-2xl sm:text-3xl font-bold">
            {locale === "es" ? "¿Listo para enviar presupuestos que cierran acuerdos?" :
             locale === "pt-BR" ? "Pronto para fechar mais negócios com orçamentos profissionais?" :
             locale === "de" ? "Bereit, Angebote schneller abzuschließen?" :
             locale === "fr" ? "Prêt à envoyer des devis qui convertissent ?" :
             locale === "it" ? "Pronto a concludere più accordi con preventivi perfetti?" :
             "Ready to streamline your quotations?"}
          </h2>
          <p className="text-[var(--color-on-primary)]/80 mb-8 max-w-xl mx-auto text-sm sm:text-base">
            {locale === "es"
              ? "Diseña tu presupuesto al instante con ayuda de IA y cálculos en directo. Sin necesidad de registrarte antes."
              : locale === "pt-BR"
              ? "Crie sua proposta em instantes com inteligência artificial e cálculos automáticos. Sem necessidade de cadastro prévio."
              : locale === "de"
              ? "Erstellen Sie Ihr Angebot sofort mit KI-Unterstützung und Live-Berechnungen. Keine vorherige Registrierung erforderlich."
              : locale === "fr"
              ? "Rédigez votre devis immédiatement avec l'aide de l'IA et le calcul en temps réel. Sans inscription préalable."
              : locale === "it"
              ? "Prepara il tuo preventivo all'istante con il supporto dell'IA e calcoli in tempo reale. Nessuna registrazione preliminare."
              : "Draft your quote right away with AI assistance and live calculations. No upfront sign-up required."}
          </p>
          <Link
            href="#quote-maker"
            className="inline-flex items-center gap-2 h-12 px-8 rounded-[var(--radius-md)] bg-white text-[var(--color-primary)] text-sm font-medium hover:bg-[var(--color-canvas)] transition-colors shadow-sm font-semibold"
          >
            {locale === "es" ? "Crear Tu Presupuesto Ahora" :
             locale === "pt-BR" ? "Criar Seu Orçamento Agora" :
             locale === "de" ? "Jetzt Angebot erstellen" :
             locale === "fr" ? "Créer votre devis maintenant" :
             locale === "it" ? "Crea il tuo preventivo ora" :
             "Create Your Quote Now"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <MarketingFooter />
    </div>
  );
}
