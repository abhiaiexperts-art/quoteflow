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
  title: "Software de Cotizaciones en México para Empresas y Freelancers | QuoteFlow",
  description:
    "Crea cotizaciones profesionales en pesos mexicanos (MXN). Cálculo automático de IVA 16%, firma digital, envío inmediato y seguimiento en México.",
  alternates: {
    canonical: "https://quoteflow.com/es/mx",
    languages: {
      "es-MX": "https://quoteflow.com/es/mx",
      "es": "https://quoteflow.com/es/software-de-presupuestos",
      "en": "https://quoteflow.com/free-quotation-software",
      "x-default": "https://quoteflow.com/free-quotation-software",
    },
  },
};

export default function MexicoCotizacionesPage() {
  const faqs = [
    {
      question: "¿Cómo crear una cotización formal en México?",
      answer:
        "Una cotización en México debe detallar los datos del prestador o empresa, RFC o datos fiscales, fecha, descripción puntual de productos o servicios, costo unitario, cálculo de IVA (16%) y vigencia de precios.",
    },
    {
      question: "¿Puedo cotizar en pesos mexicanos (MXN) y dólares (USD)?",
      answer:
        "Sí. QuoteFlow soporta múltiples divisas. Puedes emitir cotizaciones tanto en moneda nacional (MXN) como en dólares (USD) según las necesidades de tu cliente o proyecto de exportación.",
    },
    {
      question: "¿Mis clientes en México pueden autorizar la cotización en línea?",
      answer:
        "Sí. El cliente recibe el enlace seguro por correo o WhatsApp y puede estampar su firma digital directamente en la pantalla de su teléfono o computadora.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow México - Software de Cotizaciones",
    description: "Software de cotizaciones comerciales para empresas y freelancers en México.",
    url: "https://quoteflow.com/es/mx",
    price: "0",
    currency: "MXN",
  });

  const breadcrumbs = [
    { name: "Inicio", href: "/es" },
    { name: "México", href: "/es/mx" },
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
          Software de Cotizaciones para México 🇲🇽
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)]">
          Crea cotizaciones comerciales profesionales en México.
        </h1>

        <p className="text-base sm:text-lg text-[var(--color-body)] leading-relaxed">
          Diseña propuestas de venta en pesos mexicanos (MXN) con desglose de IVA (16%), redacción asistida por IA y firma digital para que tus prospectos autoricen tus proyectos de inmediato.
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
          question="¿Por qué usar software de cotizaciones en México?"
          definition="Agiliza las negociaciones comerciales en el mercado mexicano. Evita errores de cálculo, facilita el seguimiento de prospectos por correo y permite recabar la firma digital del cliente sin necesidad de imprimir documentos en papel."
        />
      </section>

      <section id="quote-maker" className="px-4 sm:px-6 lg:px-8 py-16 bg-[var(--color-surface-soft)]/50 border-y border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="bg-[var(--color-surface-card)] rounded-2xl border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] overflow-hidden">
            <QuoteMaker
              initialData={{
                currency: "MXN",
                taxRate: 16,
                vendorName: "Tu Empresa o Agencia S.A. de C.V.",
                customerName: "Cliente Prospecto México",
                notes: "Cotización en moneda nacional (MXN) con vigencia de 15 días naturales.",
                terms: "1. Anticipo del 50% para dar inicio y 50% al entregar el servicio.\n2. Precios en MXN más 16% de IVA.",
              }}
            />
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto border-t border-[var(--color-hairline)]">
        <FAQSection
          title="Preguntas frecuentes sobre cotizaciones en México"
          description="Respuestas para optimizar la emisión de cotizaciones a clientes mexicanos."
          faqs={faqs}
        />
      </section>

      <MarketingFooter />
    </div>
  );
}
