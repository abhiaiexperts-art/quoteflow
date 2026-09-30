import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { SchemaOrg, buildSoftwareAppSchema, buildOrganizationSchema, buildFAQSchema } from "@/components/seo/schema-org";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software de Cotizaciones en Colombia para Pymes y Consultores | QuoteFlow",
  description:
    "Genera cotizaciones comerciales profesionales en pesos colombianos (COP). Cálculo de IVA 19%, firma digital y seguimiento automático para negocios en Colombia.",
  alternates: {
    canonical: "https://quoteflow.com/es/co",
    languages: {
      "es-CO": "https://quoteflow.com/es/co",
      "es": "https://quoteflow.com/es/software-de-presupuestos",
      "en": "https://quoteflow.com/free-quotation-software",
      "x-default": "https://quoteflow.com/free-quotation-software",
    },
  },
};

export default function ColombiaCotizacionesPage() {
  const faqs = [
    {
      question: "¿Cómo estructurar una cotización comercial en Colombia?",
      answer:
        "Una cotización en Colombia debe detallar la información comercial del emisor (NIT o documento de identidad), datos del cliente, descripción detallada del alcance, valor unitario, IVA (19% según corresponda), vigencia de la oferta y forma de pago.",
    },
    {
      question: "¿Se pueden enviar cotizaciones por correo y WhatsApp?",
      answer:
        "Sí. QuoteFlow genera un enlace web interactivo que puedes compartir por correo electrónico o aplicaciones de mensajería para que tu cliente la examine y apruebe al instante.",
    },
    {
      question: "¿Es seguro usar la firma electrónica de QuoteFlow en Colombia?",
      answer:
        "Sí. La Ley 527 de 1999 de Colombia reconoce la eficacia y validez probatoria de los mensajes de datos y las firmas digitales en actos comerciales.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow Colombia - Software de Cotizaciones",
    description: "Software de cotizaciones comerciales para empresas y consultores en Colombia.",
    url: "https://quoteflow.com/es/co",
    price: "0",
    currency: "COP",
  });

  const breadcrumbs = [
    { name: "Inicio", href: "/es" },
    { name: "Colombia", href: "/es/co" },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={[appSchema, buildOrganizationSchema(), buildFAQSchema(faqs)]} />
      <MarketingNavbar createQuoteHref="#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-14 sm:py-20 max-w-4xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] text-xs font-semibold text-[var(--color-primary)]">
          <Sparkles className="w-3.5 h-3.5" />
          Software de Cotizaciones en Colombia 🇨🇴
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)]">
          Crea cotizaciones comerciales profesionales en Colombia.
        </h1>

        <p className="text-base sm:text-lg text-[var(--color-body)] leading-relaxed">
          Diseña propuestas en pesos colombianos (COP), calcula el IVA aplicable (19%) con exactitud y envía propuestas modernas que transmiten seriedad y agilizan tus cierres de negocio.
        </p>

        <div className="flex justify-center gap-4 pt-2">
          <Link
            href="#quote-maker"
            className="inline-flex items-center gap-2 h-12 px-7 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-hover)] transition-all shadow-sm"
          >
            Hacer cotización en línea
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-12 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="¿Por qué digitalizar tus cotizaciones en Colombia?"
          definition="Permite a las empresas colombianas presentar propuestas elegantes sin perder horas en hojas de cálculo. Registra automáticamente el momento en que el cliente abre la cotización y facilita la firma digital en línea."
        />
      </section>

      <section id="quote-maker" className="px-4 sm:px-6 lg:px-8 py-16 bg-[var(--color-surface-soft)]/50 border-y border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="bg-[var(--color-surface-card)] rounded-2xl border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] overflow-hidden">
            <QuoteMaker
              initialData={{
                currency: "COP",
                taxRate: 19,
                vendorName: "Tu Empresa de Servicios SAS",
                customerName: "Cliente Comercial Colombia",
                notes: "Cotización válida durante 15 días calendario a partir de su emisión.",
                terms: "1. Pago 50% anticipado y 50% contra entrega a satisfacción.\n2. Valores en pesos colombianos (COP).",
              }}
            />
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto border-t border-[var(--color-hairline)]">
        <FAQSection
          title="Preguntas frecuentes sobre cotizaciones en Colombia"
          description="Aspectos clave para la negociación y envío de cotizaciones comerciales."
          faqs={faqs}
        />
      </section>

      <MarketingFooter />
    </div>
  );
}
