import Link from "next/link";
import { 
  Check, 
  ArrowRight, 
  Sparkles, 
  FileText, 
  Mail, 
  BarChart3, 
  ShieldCheck, 
  Clock, 
  Zap, 
  CheckCircle2, 
  Globe,
  Building2,
  Briefcase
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
  title: "Software de Presupuestos Online y Gratis para Empresas | QuoteFlow",
  description:
    "QuoteFlow es el software de presupuestos profesional para autónomos, pymes y agencias. Crea cotizaciones y presupuestos en minutos con cálculos automáticos, firma digital y seguimiento.",
  keywords: [
    "software de presupuestos",
    "programa de presupuestos",
    "crear presupuesto online",
    "software de presupuestos gratis",
    "software de cotizaciones",
    "crear cotización online",
    "programa presupuestos pymes",
    "plantilla de presupuesto digital",
  ],
  ...buildInternationalMetadata({
    conceptKey: "free-quotation-software",
    currentLocale: "es",
    canonicalPath: "/es/software-de-presupuestos",
  }).alternates,
  openGraph: {
    title: "Software de Presupuestos Online y Cotizaciones | QuoteFlow",
    description:
      "Crea presupuestos comerciales profesionales en segundos. Cálculos automáticos de IVA, firma digital y recordatorios automáticos para cerrar ventas más rápido.",
    url: "https://quoteflow.com/es/software-de-presupuestos",
    type: "website",
    locale: "es_ES",
  },
};

export default function SpanishSoftwarePresupuestosPage() {
  const faqs = [
    {
      question: "¿Qué es un software de presupuestos?",
      answer:
        "Un software de presupuestos es una herramienta digital que permite a autónomos, consultores y empresas calcular partidas, diseñar propuestas comerciales profesionales, desglosar impuestos (IVA) y enviar documentos PDF o enlaces digitales a sus clientes de forma ágil y segura.",
    },
    {
      question: "¿Puedo crear presupuestos gratis con QuoteFlow?",
      answer:
        "Sí. QuoteFlow cuenta con una versión Starter gratuita sin coste inicial ni tarjeta requerida. Puedes redactar presupuestos ilimitados, usar inteligencia artificial para redactar descripciones de partidas, aplicar divisas internacionales y previsualizar tu presupuesto en tiempo real.",
    },
    {
      question: "¿Cuál es la diferencia entre un presupuesto y una cotización?",
      answer:
        "En España se utiliza habitualmente el término 'presupuesto', mientras que en la mayoría de países de Latinoamérica (como México, Colombia o Chile) se emplea 'cotización'. En ambos casos se trata del documento previo a la venta que desglosa el alcance y el precio para la aprobación del cliente.",
    },
    {
      question: "¿Pueden mis clientes firmar el presupuesto digitalmente?",
      answer:
        "Sí. Cuando compartes el enlace seguro de QuoteFlow, tu cliente puede revisar los conceptos desde su ordenador o móvil y estampar su firma digital con el dedo o ratón, generando una constancia de aceptación verificada.",
    },
    {
      question: "¿Cómo funciona el seguimiento automático de presupuestos?",
      answer:
        "QuoteFlow detecta cuando el cliente abre tu presupuesto y programa recordatorios por correo electrónico automáticos y cordiales para reactivar el contacto y maximizar el porcentaje de cierre de propuestas.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow - Software de Presupuestos",
    description:
      "Software de presupuestos y cotizaciones online para autónomos y empresas. Diseña propuestas profesionales con cálculo de impuestos y firma digital.",
    url: "https://quoteflow.com/es/software-de-presupuestos",
    price: "0",
    currency: "EUR",
    features: [
      "Generador de partidas con Inteligencia Artificial",
      "Cálculo automático de IVA y retenciones",
      "Firma digital y portal interactivo para el cliente",
      "Seguimiento automático de apertura y lectura",
      "Exportación a PDF de alta resolución",
    ],
  });

  const orgSchema = buildOrganizationSchema();
  const faqSchema = buildFAQSchema(faqs);

  const breadcrumbs = [
    { name: "Inicio", href: "/es" },
    { name: "Software de Presupuestos", href: "/es/software-de-presupuestos" },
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
            Software de Presupuestos y Cotizaciones Online
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-ink)]">
            Crea presupuestos profesionales.
            <br />
            <span className="text-[var(--color-primary)]">Gana clientes más rápido.</span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
            Diseña, calcula y envía presupuestos claros y persuasivos en minutos. Con asistencia de IA, desglose de impuestos adaptable y firma electrónica para que tus clientes aprueben tus propuestas al instante.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              href="#quote-maker"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-hover)] transition-all shadow-sm w-full sm:w-auto"
            >
              Crear presupuesto gratis
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/es/precios"
              className="inline-flex items-center justify-center h-12 px-7 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-surface-soft)] transition-all w-full sm:w-auto"
            >
              Ver planes y precios
            </Link>
          </div>

          {/* Regional Variants Note */}
          <div className="pt-4 flex flex-wrap justify-center items-center gap-2 text-xs text-[var(--color-muted)]">
            <span>Versiones específicas por mercado:</span>
            <Link href="/es/es" className="underline hover:text-[var(--color-primary)] font-medium">España (Presupuestos)</Link>
            <span>•</span>
            <Link href="/es/mx" className="underline hover:text-[var(--color-primary)] font-medium">México (Cotizaciones)</Link>
            <span>•</span>
            <Link href="/es/co" className="underline hover:text-[var(--color-primary)] font-medium">Colombia (Cotizaciones)</Link>
          </div>
        </div>
      </section>

      {/* AEO / Answer Box */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="¿Qué ofrece un software de presupuestos moderno?"
          definition="Un software de presupuestos moderno como QuoteFlow reemplaza las hojas de cálculo propensas a errores por un flujo digital inteligente: redacción de partidas mediante IA, cálculo automático de bases imponibles y tipos de IVA, generación de enlaces digitales seguros y seguimiento en tiempo real de cuándo el cliente visualiza y firma el presupuesto."
        />
      </section>

      {/* Live Interactive Quote Maker */}
      <section id="quote-maker" className="px-4 sm:px-6 lg:px-8 py-16 bg-[var(--color-surface-soft)]/50 border-y border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Generador en Vivo
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] mt-1">
              Prueba el creador de presupuestos interactivo
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
              Completa los datos en la izquierda y observa tu presupuesto maquetado al momento a la derecha.
            </p>
          </div>

          <div className="bg-[var(--color-surface-card)] rounded-2xl border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] overflow-hidden">
            <QuoteMaker
              initialData={{
                currency: "EUR",
                vendorName: "Tu Empresa / Estudio Creativo",
                customerName: "Cliente Ejemplo S.L.",
                notes: "Presupuesto válido durante 15 días. Agradecemos su confianza.",
                terms: "1. Pago del 50% al inicio y 50% a la entrega del proyecto.\n2. Los precios incluyen impuestos aplicables.",
              }}
            />
          </div>
        </div>
      </section>

      {/* Commercial Value Pillars */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24 max-w-6xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
            Por qué autónomos y empresas eligen QuoteFlow
          </h2>
          <p className="text-sm text-[var(--color-muted)] mt-2">
            Todo lo necesario para proyectar una imagen impecable y cerrar acuerdos comerciales rápidamente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Rapidez con Inteligencia Artificial</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Introduce una descripción breve y la IA desglosará partidas comerciales detalladas con precios y unidades listas para enviar.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Firma Electrónica Integrada</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Elimina la molestia de imprimir, firmar en papel y escanear. Tu cliente aprueba y firma digitalmente desde cualquier dispositivo.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center font-bold">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Seguimiento y Recordatorios</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Sabrás con precisión cuándo el cliente abrió tu presupuesto y podrás automatizar avisos cordiales sin esfuerzo manual.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto border-t border-[var(--color-hairline)]">
        <FAQSection
          title="Preguntas frecuentes sobre software de presupuestos"
          description="Todo lo que necesitas saber para digitalizar tus cotizaciones comerciales."
          faqs={faqs}
        />
      </section>

      <MarketingFooter />
    </div>
  );
}
