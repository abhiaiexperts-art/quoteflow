import Link from "next/link";
import { 
  Check, 
  ArrowRight, 
  Sparkles, 
  FileText, 
  Mail, 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  Globe 
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { 
  SchemaOrg, 
  buildSoftwareAppSchema, 
  buildOrganizationSchema,
  buildFAQSchema 
} from "@/components/seo/schema-org";
import { buildInternationalMetadata } from "@/lib/i18n/hreflang";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Angebotssoftware für Selbstständige & KMU | QuoteFlow",
  description:
    "QuoteFlow ist die moderne Angebotssoftware zur schnellen Erstellung professioneller Angebote. Mit KI-Positionsentwürfen, rechtssicherer digitaler Signatur und automatischen Nachfass-E-Mails.",
  keywords: [
    "Angebotssoftware",
    "Angebot erstellen",
    "Angebot online erstellen",
    "Angebot schreiben",
    "kostenlose Angebotssoftware",
    "Angebotsvorlage",
    "Angebot kostenlos erstellen",
    "Angebotsprogramm KMU",
  ],
  ...buildInternationalMetadata({
    conceptKey: "free-quotation-software",
    currentLocale: "de",
    canonicalPath: "/de/angebotssoftware",
  }).alternates,
  openGraph: {
    title: "Angebotssoftware & Angebot online erstellen | QuoteFlow",
    description:
      "Erstellen Sie überzeugende Angebote in Minuten. Automatische MwSt.-Berechnung, digitale Signatur und Kunden-Tracking für mehr Abschlüsse.",
    url: "https://quoteflow.com/de/angebotssoftware",
    type: "website",
    locale: "de_DE",
  },
};

export default function GermanAngebotssoftwarePage() {
  const faqs = [
    {
      question: "Was ist eine professionelle Angebotssoftware?",
      answer:
        "Eine Angebotssoftware ist ein spezialisiertes digitales Programm, mit dem Freiberufler, Handwerker, Agenturen und kleine Unternehmen kaufmännische Angebote online kalkulieren, gestalten und rechtsverbindlich versenden können. Sie ersetzt unübersichtliche Tabellen durch automatisierte Berechnungen.",
    },
    {
      question: "Kann ich mit QuoteFlow kostenlos Angebote erstellen?",
      answer:
        "Ja. Der Starter-Tarif von QuoteFlow ist dauerhaft kostenlos. Sie können unbegrenzt Angebotsentwürfe anlegen, Positionen mit KI formulieren, MwSt. berechnen und die Dokumentenansicht in Echtzeit prüfen, ganz ohne Kreditkarte.",
    },
    {
      question: "Wie unterscheidet sich ein Angebot von einer Rechnung?",
      answer:
        "Ein Angebot wird vor Beginn der Dienstleistung oder Lieferung unterbreitet, um Umfang und Kosten festzulegen und die Zustimmung des Kunden einzuholen. Eine Rechnung wird nach erbrachter Leistung ausgestellt, um den fälligen Betrag einzufordern.",
    },
    {
      question: "Können Kunden das Angebot digital unterschreiben?",
      answer:
        "Ja. Über den sicheren Kundenlink können Ihre Auftraggeber das Angebot am Smartphone, Tablet oder Desktop prüfen und direkt per Maus oder Touchscreen digital unterzeichnen.",
    },
    {
      question: "Wie funktioniert die automatische Nachverfolgung?",
      answer:
        "QuoteFlow registriert, wann der Kunde Ihr Angebot öffnet. Sie können automatische, freundliche Erinnerungen aktivieren, um die Annahmequote ohne manuellen Aufwand zu steigern.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow - Angebotssoftware",
    description:
      "Moderne Angebotssoftware zur Erstellung professioneller Angebote mit KI-Unterstützung und digitaler Signatur.",
    url: "https://quoteflow.com/de/angebotssoftware",
    price: "0",
    currency: "EUR",
    features: [
      "KI-gestützter Angebotspositions-Generator",
      "Automatische Berechnung von Zwischensumme, Rabatt und MwSt.",
      "Digitale Unterschrift und Online-Kundenportal",
      "Lese- und Öffnungsbenachrichtigungen",
      "Hochauflösender PDF-Export",
    ],
  });

  const orgSchema = buildOrganizationSchema();
  const faqSchema = buildFAQSchema(faqs);

  const breadcrumbs = [
    { name: "Startseite", href: "/de" },
    { name: "Angebotssoftware", href: "/de/angebotssoftware" },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={[appSchema, orgSchema, faqSchema]} />
      <MarketingNavbar createQuoteHref="#quote-maker" />

      {/* Breadcrumb Navigation */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] text-xs font-semibold text-[var(--color-primary)]">
            <Sparkles className="w-3.5 h-3.5" />
            Professionelle Angebotssoftware für Selbstständige & KMU
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-ink)]">
            Angebote professionell erstellen.
            <br />
            <span className="text-[var(--color-primary)]">Schneller Aufträge gewinnen.</span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
            Schluss mit zeitraubenden Word- und Excel-Vorlagen. Erstellen Sie glasklare, rechtssichere Angebote mit KI-Assistent, automatischer Mehrwertsteuerberechnung und digitaler Signatur.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              href="#quote-maker"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-hover)] transition-all shadow-sm w-full sm:w-auto"
            >
              Angebot kostenlos erstellen
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/de/preise"
              className="inline-flex items-center justify-center h-12 px-7 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-surface-soft)] transition-all w-full sm:w-auto"
            >
              Preise ansehen
            </Link>
          </div>
        </div>
      </section>

      {/* AEO / Answer Box */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="Was leistet eine moderne Angebotssoftware?"
          definition="Eine moderne Angebotssoftware wie QuoteFlow automatisiert die kaufmännische Angebotserstellung: Sie formuliert Leistungspositionen mithilfe künstlicher Intelligenz, berechnet Netto-, Steuer- und Bruttobeträge fehlerfrei, stellt ein sicheres Kundenportal zur Verfügung und erfasst den exakten Zeitpunkt, an dem das Angebot gelesen und digital signiert wird."
        />
      </section>

      {/* Live Interactive Quote Maker */}
      <section id="quote-maker" className="px-4 sm:px-6 lg:px-8 py-16 bg-[var(--color-surface-soft)]/50 border-y border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Live-Angebotsgenerator
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] mt-1">
              Erstellen Sie Ihr Angebot direkt im Browser
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
              Bearbeiten Sie links die Positionen und verfolgen Sie rechts die sofortige Aktualisierung des Dokuments.
            </p>
          </div>

          <div className="bg-[var(--color-surface-card)] rounded-2xl border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] overflow-hidden">
            <QuoteMaker
              initialData={{
                currency: "EUR",
                vendorName: "Mustermann Webstudio GmbH",
                customerName: "Beispielkunde GmbH",
                notes: "Wir bedanken uns für Ihr Interesse und freuen uns auf die Zusammenarbeit.",
                terms: "1. Zahlungsziel: 14 Tage nach Annahme ohne Abzug.\n2. Angebot freibleibend gültig für 14 Tage ab Ausstellungsdatum.",
              }}
            />
          </div>
        </div>
      </section>

      {/* Key Benefits Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24 max-w-6xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
            Vorteile für Dienstleister, Handwerk und Agenturen
          </h2>
          <p className="text-sm text-[var(--color-muted)] mt-2">
            Alles, was Sie für reibungslose Geschäftsprozesse und einen professionellen Kundenauftritt benötigen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">KI-Positionsformulierung</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Verwandeln Sie Stichpunkte in präzise, kaufmännisch fundierte Leistungspositionen inklusive passender Zeiteinheiten und Stundensätze.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Rechtsverbindliche E-Signatur</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Kein Medienbruch mehr. Ihr Kunde unterzeichnet das Angebot digital mit einem Klick und erhält sofort die Bestätigung.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center font-bold">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Automatische Nachverfolgung</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Erfahren Sie sofort, wann Ihr Angebot geöffnet wurde, und versenden Sie geplante Nachfass-E-Mails vollautomatisch.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto border-t border-[var(--color-hairline)]">
        <FAQSection
          title="Häufig gestellte Fragen zu Angebotssoftware"
          description="Wichtige Antworten rund um die Erstellung und Nachverfolgung von Angeboten."
          faqs={faqs}
        />
      </section>

      <MarketingFooter />
    </div>
  );
}
