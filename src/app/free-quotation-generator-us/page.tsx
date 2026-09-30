import Link from "next/link";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { Sparkles, CheckCircle2, ShieldCheck } from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Quotation Generator USA | Online Quote & Estimate Maker ($ USD)",
  description:
    "Generate professional price estimates and quotations for US clients. Supports state sales tax, USD ($), milestone billing, and digital signatures.",
  keywords: [
    "free quotation generator usa",
    "online estimate maker us",
    "us quote template pdf",
    "contractor price quote generator",
    "freelance estimate creator usa",
  ],
};

export default function FreeQuotationGeneratorUS() {
  const initialData = {
    customerName: "Apex Retail Dynamics LLC",
    customerEmail: "finance@apexretail.us",
    customerCompany: "Apex Retail Group",
    currency: "USD",
    taxRate: 8.5,
    gstType: "cgst_sgst" as const,
    items: [
      {
        id: "us-1",
        description: "Custom E-Commerce Platform Architecture & Stripe Checkout",
        quantity: 1,
        unit: "Units" as const,
        unit_price: 4500,
        discount_percent: 0,
      },
      {
        id: "us-2",
        description: "Cloud Infrastructure Setup & Security Audit",
        quantity: 12,
        unit: "Hours" as const,
        unit_price: 150,
        discount_percent: 0,
      },
    ],
    notes: "Direct ACH transfer and credit card payments accepted through US portal.",
    terms: "1. 50% deposit required upon digital signature; remaining 50% upon final sign-off.\n2. Overtime/out-of-scope work billed at $150/hr.\n3. Quote valid for 30 calendar days.",
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      {/* Responsive Navigation */}
      <MarketingNavbar badge="USA 🇺🇸" createQuoteHref="#generator" />

      {/* Hero */}
      <section className="px-6 py-14 max-w-5xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 mr-1.5" />
          US Commercial Standards
        </span>
        <h1 className="display-lg text-[var(--color-ink)]">
          Free Quotation & Estimate Generator (USD)
        </h1>
        <p className="text-base text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Create polished, legally sound price quotes for American businesses and clients. Itemize hourly rates, deliverables, sales tax, and collect digital signatures in minutes.
        </p>
      </section>

      {/* Pre-configured QuoteMaker */}
      <section id="generator" className="scroll-mt-12 px-4 sm:px-6 lg:px-8 pb-16 max-w-6xl mx-auto">
        <QuoteMaker initialData={initialData} />
      </section>

      {/* US Features */}
      <section className="px-6 py-16 bg-[var(--color-surface-soft)] border-t border-[var(--color-hairline)]">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="display-sm text-[var(--color-ink)]">
              Tailored for US Agencies, Consultants & Contractors
            </h2>
            <p className="text-sm text-[var(--color-body)]">
              Clean typography, formatted dollar amounts ($ USD), and professional proposals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                State Sales Tax Ready
              </h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Easily configure state and county sales tax percentages or zero-tax service exemptions.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                ESIGN & UETA Compliant
              </h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Built-in digital signature verification records timestamps and client acceptance legally.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <Sparkles className="w-5 h-5 text-[var(--color-primary)]" />
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                AI Scope of Work Builder
              </h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Transform brief client requests into structured deliverables with estimated hours and pricing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-[var(--color-hairline)] text-center text-xs text-[var(--color-muted)]">
        © {new Date().getFullYear()} QuoteFlow USA. Professional Quotation Software.
      </footer>
    </div>
  );
}
