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
  title: "Software Preventivi Online e Gratis per Professionisti e PMI | QuoteFlow",
  description:
    "QuoteFlow è il software per preventivi professionale per liberi professionisti, artigiani e aziende. Crea preventivi con intelligenza artificiale, firma digitale e solleciti automatici.",
  keywords: [
    "software preventivi",
    "software per preventivi",
    "creare preventivo online",
    "preventivo gratis",
    "programma preventivi",
    "modello preventivo",
    "preventivo elettronico",
    "firma digitale preventivi",
  ],
  ...buildInternationalMetadata({
    conceptKey: "free-quotation-software",
    currentLocale: "it",
    canonicalPath: "/it/software-preventivi",
  }).alternates,
  openGraph: {
    title: "Software Preventivi Online & Creazione Preventivi Gratis | QuoteFlow",
    description:
      "Crea preventivi impeccabili in pochi minuti. Calcolo automatico di IVA e sconti, firma elettronica e tracciamento delle aperture in tempo reale.",
    url: "https://quoteflow.com/it/software-preventivi",
    type: "website",
    locale: "it_IT",
  },
};

export default function ItalianSoftwarePreventiviPage() {
  const faqs = [
    {
      question: "Che cos'è un software per preventivi?",
      answer:
        "Un software per preventivi è una piattaforma digitale che consente a professionisti, agenzie, consulenti e piccole aziende di calcolare voci di spesa, applicare aliquote IVA, produrre documenti commerciali chiari e inviare proposte interattive o PDF ai clienti.",
    },
    {
      question: "Posso creare preventivi gratis con QuoteFlow?",
      answer:
        "Sì. Il piano Starter di QuoteFlow è completamente gratuito e senza necessità di inserire una carta di credito. Puoi creare bozze illimitate, generare voci di preventivo con l'ausilio dell'intelligenza artificiale e visualizzare l'anteprima in tempo reale.",
    },
    {
      question: "Qual è la differenza tra un preventivo e una fattura?",
      answer:
        "Il preventivo è una stima dei costi e dell'ambito del lavoro presentata prima dell'avvio per ottenere l'approvazione del committente. La fattura è il documento fiscale emesso a prestazione conclusa (o a stati di avanzamento) per richiedere il pagamento dovuto.",
    },
    {
      question: "I clienti possono firmare il preventivo online?",
      answer:
        "Sì. Attraverso il link sicuro generato da QuoteFlow, il committente può esaminare le voci da smartphone o computer e apporre la propria firma digitale direttamente sullo schermo, certificando l'accettazione.",
    },
    {
      question: "Come funziona il sollecito automatico dei preventivi?",
      answer:
        "QuoteFlow ti notifica istantaneamente quando il cliente apre e legge la proposta e ti consente di impostare e-mail di follow-up programmate per concludere l'accordo senza perdite di tempo.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow - Software Preventivi",
    description:
      "Software per preventivi online con intelligenza artificiale e firma elettronica per professionisti e piccole imprese.",
    url: "https://quoteflow.com/it/software-preventivi",
    price: "0",
    currency: "EUR",
    features: [
      "Generatore di voci di preventivo assistito da IA",
      "Calcolo automatico di subtotale, IVA e sconti",
      "Firma digitale e portale cliente interattivo",
      "Notifiche di lettura e apertura documento",
      "Esportazione PDF in alta risoluzione",
    ],
  });

  const orgSchema = buildOrganizationSchema();
  const faqSchema = buildFAQSchema(faqs);

  const breadcrumbs = [
    { name: "Home", href: "/it" },
    { name: "Software Preventivi", href: "/it/software-preventivi" },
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
            Software per Preventivi Online per Professionisti e PMI
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-ink)]">
            Crea preventivi impeccabili.
            <br />
            <span className="text-[var(--color-primary)]">Chiudi le vendite più velocemente.</span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
            Dimentica tabelle Excel confuse e modelli Word superati. Calcola voci e compensi con l'assistenza dell'IA, gestisci l'IVA e fai firmare elettronicamente i tuoi preventivi ai clienti.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              href="#quote-maker"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-hover)] transition-all shadow-sm w-full sm:w-auto"
            >
              Crea preventivo gratis
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/it/prezzi"
              className="inline-flex items-center justify-center h-12 px-7 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-surface-soft)] transition-all w-full sm:w-auto"
            >
              Vedi piani e prezzi
            </Link>
          </div>
        </div>
      </section>

      {/* AEO / Answer Box */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="Cosa distingue un moderno software per preventivi?"
          definition="Un moderno software per preventivi come QuoteFlow automatizza ogni passaggio: stesura delle descrizioni delle prestazioni con l'IA, calcolo esatto delle aliquote IVA e delle ritenute, invio di un link consultabile via smartphone e acquisizione della firma digitale con data certa e notifica immediata."
        />
      </section>

      {/* Live Interactive Quote Maker */}
      <section id="quote-maker" className="px-4 sm:px-6 lg:px-8 py-16 bg-[var(--color-surface-soft)]/50 border-y border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Generatore Interattivo
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] mt-1">
              Prova subito il generatore di preventivi
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
              Inserisci i dati a sinistra e osserva il preventivo aggiornarsi in tempo reale a destra.
            </p>
          </div>

          <div className="bg-[var(--color-surface-card)] rounded-2xl border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] overflow-hidden">
            <QuoteMaker
              initialData={{
                currency: "EUR",
                vendorName: "Studio Professionale & Servizi S.r.l.",
                customerName: "Azienda Cliente S.p.A.",
                notes: "Preventivo valido per 30 giorni dalla data di emissione. Grazie per la collaborazione.",
                terms: "1. Pagamento: 30% all'accettazione, saldo a conclusione lavori.\n2. Termini di pagamento a 30 giorni data fattura.",
              }}
            />
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24 max-w-6xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
            Perché professionisti e imprese scelgono QuoteFlow
          </h2>
          <p className="text-sm text-[var(--color-muted)] mt-2">
            Tutto ciò di cui hai bisogno per trasmettere autorevolezza e accelerare gli incassi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Formulazione con IA</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Descrivi l'incarico a grandi linee e lascia che l'IA elabori voci dettagliate con tariffa oraria o a corpo già impostata.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Firma Elettronica Istantanea</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Il cliente non deve stampare né scansionare. Può accettare e firmare il documento dallo smartphone in pochi istanti.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center font-bold">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Solleciti Automatici</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Ricevi una notifica appena il preventivo viene visualizzato e invia e-mail di promemoria automatiche e cordiali.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto border-t border-[var(--color-hairline)]">
        <FAQSection
          title="Domande frequenti sui software per preventivi"
          description="Tutte le risposte pratiche per semplificare e digitalizzare le tue proposte commerciali."
          faqs={faqs}
        />
      </section>

      <MarketingFooter />
    </div>
  );
}
