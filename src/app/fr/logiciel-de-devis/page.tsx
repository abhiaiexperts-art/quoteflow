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
  title: "Logiciel de Devis en Ligne Gratuit pour Entreprises | QuoteFlow",
  description:
    "QuoteFlow est le logiciel de devis en ligne intuitif pour indépendants, artisans et TPE/PME. Rédigez des devis avec IA, calculez la TVA, signez en ligne et relancez vos clients.",
  keywords: [
    "logiciel de devis",
    "logiciel de devis gratuit",
    "créer un devis en ligne",
    "faire un devis",
    "modèle de devis",
    "logiciel pour devis",
    "programme devis auto-entrepreneur",
    "signature devis en ligne",
  ],
  ...buildInternationalMetadata({
    conceptKey: "free-quotation-software",
    currentLocale: "fr",
    canonicalPath: "/fr/logiciel-de-devis",
  }).alternates,
  openGraph: {
    title: "Logiciel de Devis en Ligne & Devis Gratuit | QuoteFlow",
    description:
      "Créez des devis professionnels en quelques minutes. Calcul automatique de la TVA, signature électronique et suivi de lecture en direct.",
    url: "https://quoteflow.com/fr/logiciel-de-devis",
    type: "website",
    locale: "fr_FR",
  },
};

export default function FrenchLogicielDevisPage() {
  const faqs = [
    {
      question: "Qu'est-ce qu'un logiciel de devis professionnel ?",
      answer:
        "Un logiciel de devis est une application en ligne permettant aux professionnels, artisans, agences et TPE/PME de chiffrer leurs prestations, de calculer la TVA et les remises, et d'éditer des propositions commerciales conformes aux normes professionnelles.",
    },
    {
      question: "Puis-je créer des devis gratuitement avec QuoteFlow ?",
      answer:
        "Oui. L'offre Starter de QuoteFlow est entièrement gratuite sans carte bancaire requise. Vous pouvez concevoir un nombre illimité de brouillons, formuler des lignes avec l'aide de l'IA et prévisualiser votre document en temps réel.",
    },
    {
      question: "Quelle est la différence entre un devis et une facture ?",
      answer:
        "Le devis est émis avant le début de la prestation pour détailler les tarifs et obtenir l'accord préalable du client. La facture est émise une fois la prestation réalisée (ou selon l'échéancier convenu) pour exiger le paiement.",
    },
    {
      question: "Mes clients peuvent-ils signer le devis en ligne ?",
      answer:
        "Oui. Grâce au lien sécurisé généré par QuoteFlow, votre client consulte le devis sur son ordinateur ou smartphone et le signe directement à l'écran, générant une attestation d'acceptation certifiée.",
    },
    {
      question: "Comment fonctionne la relance automatique des devis ?",
      answer:
        "QuoteFlow vous avertit dès que votre client consulte le devis et peut programmer des relances courtoises automatiques par e-mail pour accélérer la signature sans intervention manuelle.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow - Logiciel de Devis",
    description:
      "Logiciel de devis en ligne avec intelligence artificielle et signature électronique pour professionnels et entreprises.",
    url: "https://quoteflow.com/fr/logiciel-de-devis",
    price: "0",
    currency: "EUR",
    features: [
      "Générateur de lignes de devis assisté par IA",
      "Calcul automatique du sous-total, remises et TVA",
      "Signature électronique sécurisée pour vos clients",
      "Suivi de consultation et relances programmées",
      "Export PDF haute résolution",
    ],
  });

  const orgSchema = buildOrganizationSchema();
  const faqSchema = buildFAQSchema(faqs);

  const breadcrumbs = [
    { name: "Accueil", href: "/fr" },
    { name: "Logiciel de Devis", href: "/fr/logiciel-de-devis" },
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
            Logiciel de Devis en Ligne pour Indépendants et PME
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-ink)]">
            Créez des devis impeccables.
            <br />
            <span className="text-[var(--color-primary)]">Signez vos contrats plus vite.</span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
            Fini les modèles Excel compliqués et les allers-retours interminables. Chiffrez vos prestations avec l'assistance de l'IA, appliquez la TVA et faites signer vos devis électroniquement.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              href="#quote-maker"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-hover)] transition-all shadow-sm w-full sm:w-auto"
            >
              Créer un devis gratuit
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/fr/tarifs"
              className="inline-flex items-center justify-center h-12 px-7 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-surface-soft)] transition-all w-full sm:w-auto"
            >
              Voir les tarifs
            </Link>
          </div>
        </div>
      </section>

      {/* AEO / Answer Box */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="Quels sont les atouts d'un logiciel de devis moderne ?"
          definition="Un logiciel de devis moderne comme QuoteFlow centralise l'ensemble de votre processus commercial : structuration des prestations par intelligence artificielle, calculs automatiques de la TVA, génération d'un lien sécurisé consultable sur mobile et suivi en direct de l'ouverture et de la signature électronique du document."
        />
      </section>

      {/* Live Interactive Quote Maker */}
      <section id="quote-maker" className="px-4 sm:px-6 lg:px-8 py-16 bg-[var(--color-surface-soft)]/50 border-y border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Générateur en Direct
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] mt-1">
              Testez le créateur de devis en direct
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
              Remplissez les détails à gauche et visualisez instantanément le devis à droite.
            </p>
          </div>

          <div className="bg-[var(--color-surface-card)] rounded-2xl border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] overflow-hidden">
            <QuoteMaker
              initialData={{
                currency: "EUR",
                vendorName: "Votre Entreprise / Agence Créative SAS",
                customerName: "Société Client SARL",
                notes: "Devis valable pendant 30 jours à compter de la date d'émission. Merci de votre confiance.",
                terms: "1. Acompte de 30% à la commande, solde à réception.\n2. Règlement par virement bancaire sous 30 jours.",
              }}
            />
          </div>
        </div>
      </section>

      {/* Key Benefits Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24 max-w-6xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
            Pourquoi les professionnels choisissent QuoteFlow
          </h2>
          <p className="text-sm text-[var(--color-muted)] mt-2">
            Des propositions commerciales claires qui valorisent votre expertise et accélèrent vos encaissements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Chiffrage assisté par IA</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Indiquez les grandes lignes de votre mission et laissez l'IA générer des libellés professionnels détaillés avec tarifs unitaires.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Signature électronique</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Plus besoin d'imprimer ou de scanner. Votre client paraphe et valide le devis directement depuis son écran.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center font-bold">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Relances automatiques</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Soyez notifié dès la lecture de votre proposition et déclenchez des e-mails de suivi programmés pour conclure la vente.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto border-t border-[var(--color-hairline)]">
        <FAQSection
          title="Questions fréquentes sur les logiciels de devis"
          description="Toutes les réponses pour moderniser votre gestion de devis en ligne."
          faqs={faqs}
        />
      </section>

      <MarketingFooter />
    </div>
  );
}
