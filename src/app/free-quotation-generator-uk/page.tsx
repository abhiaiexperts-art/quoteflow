import Link from "next/link";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { Sparkles, CheckCircle2, ShieldCheck } from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Quotation Generator UK | Online Quote Maker with 20% VAT (£ GBP)",
  description:
    "Create professional UK quotations and estimates online. Formatted in GBP (£) with standard 20% VAT calculations, terms, and instant PDF download.",
  keywords: [
    "free quotation generator uk",
    "vat quote maker uk",
    "free estimate generator gbp",
    "contractor quote template uk",
    "freelance quotation format uk",
  ],
};

export default function FreeQuotationGeneratorUK() {
  const initialData = {
    customerName: "Kensington Media Partners Ltd",
    customerEmail: "accounts@kensingtonmedia.co.uk",
    customerCompany: "Kensington Media Group",
    currency: "GBP",
    taxRate: 20,
    gstType: "cgst_sgst" as const,
    items: [
      {
        id: "uk-1",
        description: "Brand Strategy & Visual Design Identity System",
        quantity: 1,
        unit: "Units" as const,
        unit_price: 2400,
        discount_percent: 0,
      },
      {
        id: "uk-2",
        description: "Full CMS Website Design & Mobile Responsiveness",
        quantity: 35,
        unit: "Hours" as const,
        unit_price: 65,
        discount_percent: 5,
      },
    ],
    notes: "BACS bank transfer details provided on final invoice. VAT registration: GB 928 3491 02.",
    terms: "1. Standard UK VAT (20%) applied as itemized.\n2. Payment terms: 14 days net.\n3. Quotation valid for 30 calendar days from issue date.",
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      {/* Responsive Navigation */}
      <MarketingNavbar badge="UK 🇬🇧" createQuoteHref="#generator" />

      {/* Hero */}
      <section className="px-6 py-14 max-w-5xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 mr-1.5" />
          HMRC Standard 20% VAT
        </span>
        <h1 className="display-lg text-[var(--color-ink)]">
          Free Quotation Generator for UK Businesses
        </h1>
        <p className="text-base text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Create professional, VAT-compliant quotations in British Pounds (£ GBP). Perfect for UK limited companies, contractors, sole traders, and creative studios.
        </p>
      </section>

      {/* Pre-configured QuoteMaker */}
      <section id="generator" className="scroll-mt-12 px-4 sm:px-6 lg:px-8 pb-16 max-w-6xl mx-auto">
        <QuoteMaker initialData={initialData} />
      </section>

      {/* UK Features */}
      <section className="px-6 py-16 bg-[var(--color-surface-soft)] border-t border-[var(--color-hairline)]">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="display-sm text-[var(--color-ink)]">
              Optimized for UK Commercial Proposals
            </h2>
            <p className="text-sm text-[var(--color-body)]">
              Clear breakdown of net subtotal, 20% VAT, and gross totals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                20% VAT Calculation
              </h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Automatic computation of standard UK VAT with support for zero-rated or exempt supplies.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                BACS & Payment Milestones
              </h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Pre-configured payment terms, sort code reminders, and electronic acceptance records.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <Sparkles className="w-5 h-5 text-[var(--color-primary)]" />
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                Instant PDF Export
              </h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Download high-resolution, print-ready quotation sheets formatted to A4 standard specifications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-[var(--color-hairline)] text-center text-xs text-[var(--color-muted)]">
        © {new Date().getFullYear()} QuoteFlow UK. Professional Quotation Software.
      </footer>
    </div>
  );
}
