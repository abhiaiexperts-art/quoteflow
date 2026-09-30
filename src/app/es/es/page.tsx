import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { SchemaOrg, buildSoftwareAppSchema, buildOrganizationSchema, buildFAQSchema } from "@/components/seo/schema-org";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software de Presupuestos en España para Autónomos y Pymes | QuoteFlow",
  description:
    "Crea presupuestos profesionales adaptados a España. Cálculo de IVA (21%, 10%, 4%), IRPF, firma digital y seguimiento para autónomos y pymes en España.",
  alternates: {
    canonical: "https://quoteflow.com/es/es",
    languages: {
      "es-ES": "https://quoteflow.com/es/es",
      "es": "https://quoteflow.com/es/software-de-presupuestos",
      "en": "https://quoteflow.com/free-quotation-software",
      "x-default": "https://quoteflow.com/free-quotation-software",
    },
  },
};

export default function SpainPresupuestosPage() {
  const faqs = [
    {
      question: "¿Qué datos obligatorios debe incluir un presupuesto comercial en España?",
      answer:
        "Un presupuesto en España debe reflejar los datos fiscales del emisor (nombre/razón social, NIF/CIF, dirección), los datos del cliente, la fecha de emisión, el plazo de validez, el desglose de partidas con base imponible, el tipo de IVA aplicable (habitualmente el 21%) y las condiciones de cobro.",
    },
    {
      question: "¿Puedo aplicar diferentes tipos de IVA o retención de IRPF?",
      answer:
        "Sí. QuoteFlow permite configurar el tipo impositivo exacto (IVA general del 21%, reducido del 10% o superreducido) y adaptar los porcentajes según la actividad de tu empresa o estatus de autónomo.",
    },
    {
      question: "¿Tiene validez legal la firma digital en España?",
      answer:
        "Sí. El Reglamento eIDAS de la Unión Europea reconoce la validez jurídica de las firmas electrónicas en acuerdos y contrataciones comerciales entre empresas y profesionales.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow España - Software de Presupuestos",
    description: "Software de presupuestos adaptado a la operativa comercial y fiscal de España.",
    url: "https://quoteflow.com/es/es",
    price: "0",
    currency: "EUR",
  });

  const breadcrumbs = [
    { name: "Inicio", href: "/es" },
    { name: "España", href: "/es/es" },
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
          Presupuestos Comerciales para España 🇪🇸
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)]">
          El software de presupuestos preferido por autónomos y pymes en España.
        </h1>

        <p className="text-base sm:text-lg text-[var(--color-body)] leading-relaxed">
          Diseña presupuestos mercantiles rigurosos en euros (€), calcula el IVA con exactitud y envía propuestas digitales listas para firmar en cumplimiento con la normativa comercial española.
        </p>

        <div className="flex justify-center gap-4 pt-2">
          <Link
            href="#quote-maker"
            className="inline-flex items-center gap-2 h-12 px-7 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-hover)] transition-all shadow-sm"
          >
            Crear presupuesto ahora
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-12 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="¿Por qué usar un software de presupuestos en España?"
          definition="Para los autónomos y pequeñas empresas españolas, presentar un presupuesto claro con desglose de base imponible, IVA y condiciones de pago evita discrepancias en facturación y acelera los cobros conforme a la Ley de Morosidad."
        />
      </section>

      <section id="quote-maker" className="px-4 sm:px-6 lg:px-8 py-16 bg-[var(--color-surface-soft)]/50 border-y border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="bg-[var(--color-surface-card)] rounded-2xl border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] overflow-hidden">
            <QuoteMaker
              initialData={{
                currency: "EUR",
                taxRate: 21,
                notes: "Presupuesto válido durante 15 días naturales. Precios desglosados en euros.",
                terms: "1. Pago del 50% al inicio y 50% a la entrega.\n2. IVA aplicable según legislación fiscal vigente.",
              }}
            />
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto border-t border-[var(--color-hairline)]">
        <FAQSection
          title="Preguntas frecuentes en España"
          description="Aclaraciones para la emisión de presupuestos mercantiles."
          faqs={faqs}
        />
      </section>

      <MarketingFooter />
    </div>
  );
}
