import Link from "next/link";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { Sparkles, CheckCircle2, ShieldCheck } from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Quotation Generator UAE & Dubai | Online Quote Maker (AED د.إ 5% VAT)",
  description:
    "Create compliant commercial quotations in Dubai & UAE. Pre-formatted in UAE Dirhams (AED) with 5% Federal Tax Authority (FTA) VAT calculations and instant PDF export.",
  keywords: [
    "free quotation generator uae",
    "dubai quote maker online",
    "uae vat quotation template",
    "quotation format aed dirham",
    "freelance estimate uae pdf",
  ],
};

export default function FreeQuotationGeneratorUAE() {
  const initialData = {
    customerName: "Al Futtaim Digital Ventures LLC",
    customerEmail: "procurement@alfuttaimventures.ae",
    customerCompany: "Al Futtaim Group",
    currency: "AED",
    taxRate: 5,
    gstType: "cgst_sgst" as const,
    items: [
      {
        id: "uae-1",
        description: "Enterprise Mobile App UI/UX Design System (iOS & Android)",
        quantity: 1,
        unit: "Units" as const,
        unit_price: 18000,
        discount_percent: 0,
      },
      {
        id: "uae-2",
        description: "Bilingual Arabic & English Localization & Micro-interactions",
        quantity: 30,
        unit: "Hours" as const,
        unit_price: 350,
        discount_percent: 0,
      },
    ],
    notes: "Payment via UAE central bank transfer / IBAN. TRN (Tax Registration Number) verified.",
    terms: "1. 5% UAE VAT applied pursuant to FTA regulations.\n2. 50% mobilization advance, 50% upon final acceptance.\n3. Quotation valid for 30 calendar days.",
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      {/* Responsive Navigation */}
      <MarketingNavbar badge="UAE 🇦🇪" createQuoteHref="#generator" />

      {/* Hero */}
      <section className="px-6 py-14 max-w-5xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 mr-1.5" />
          FTA 5% VAT Compliant
        </span>
        <h1 className="display-lg text-[var(--color-ink)]">
          Free Quotation Generator for UAE & Dubai
        </h1>
        <p className="text-base text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Create commercial quotations compliant with UAE Federal Tax Authority (FTA) standards. Includes automatic 5% VAT computation, AED currency formatting, and instant digital signing.
        </p>
      </section>

      {/* Pre-configured QuoteMaker */}
      <section id="generator" className="scroll-mt-12 px-4 sm:px-6 lg:px-8 pb-16 max-w-6xl mx-auto">
        <QuoteMaker initialData={initialData} />
      </section>

      {/* UAE Features */}
      <section className="px-6 py-16 bg-[var(--color-surface-soft)] border-t border-[var(--color-hairline)]">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="display-sm text-[var(--color-ink)]">
              Tailored for UAE Free Zones & Mainland Commercial Enterprises
            </h2>
            <p className="text-sm text-[var(--color-body)]">
              Accurate tax documentation for Dubai, Abu Dhabi, Sharjah, and across the Emirates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                FTA 5% VAT Computation
              </h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Seamlessly display net subtotal, 5% value-added tax, and gross amounts in UAE Dirhams (AED).
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                TRN & Commercial Record Keeping
              </h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Include company TRN numbers, customer details, and legally verified digital signatures.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <Sparkles className="w-5 h-5 text-[var(--color-primary)]" />
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                Bilingual Multi-Language Support
              </h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Easily switch between English, French, and other languages for international trade and local clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-[var(--color-hairline)] text-center text-xs text-[var(--color-muted)]">
        © {new Date().getFullYear()} QuoteFlow UAE. Quotation Software for Dubai & Emirates.
      </footer>
    </div>
  );
}
