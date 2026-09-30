import Link from "next/link";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { Sparkles, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free GST Quotation Generator India | Online Quote Maker (CGST, SGST, IGST)",
  description:
    "Generate professional GST compliant quotations in India with HSN/SAC codes, CGST, SGST, and IGST breakdowns. Free online PDF download with QuoteFlow.",
  keywords: [
    "free quotation generator india",
    "gst quote maker",
    "hsn sac quotation format",
    "cgst sgst quotation online",
    "quotation format in word and pdf india",
  ],
};

export default function FreeQuotationGeneratorIndia() {
  const initialData = {
    customerName: "Tata Consultancy Services (Vendor Dept)",
    customerEmail: "vendor-desk@tcs.in",
    customerCompany: "TCS Enterprise Solutions",
    currency: "INR",
    taxRate: 18,
    gstType: "cgst_sgst" as const,
    items: [
      {
        id: "in-1",
        description: "Cloud Architecture Consulting & Microservices Design",
        quantity: 1,
        unit: "Units" as const,
        unit_price: 85000,
        discount_percent: 0,
        hsn_code: "998314",
      },
      {
        id: "in-2",
        description: "DevOps Pipeline Automation & Kubernetes Cluster Setup",
        quantity: 15,
        unit: "Hours" as const,
        unit_price: 2500,
        discount_percent: 5,
        sac_code: "998313",
      },
    ],
    notes: "GSTIN provided is verified. Payment via NEFT/RTGS to our registered Indian bank account.",
    terms: "1. 18% GST applicable (9% CGST + 9% SGST for intrastate, 18% IGST for interstate).\n2. Payment terms: 15 days from quote acceptance.\n3. Quotation valid for 15 calendar days.",
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      {/* Responsive Navigation */}
      <MarketingNavbar badge="India 🇮🇳" createQuoteHref="#generator" />

      {/* Hero */}
      <section className="px-6 py-14 max-w-5xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider border border-[var(--color-primary)]/20">
          <Sparkles className="w-3.5 h-3.5 mr-1.5" />
          100% GST Compliant
        </span>
        <h1 className="display-lg text-[var(--color-ink)]">
          Free GST Quotation Generator for India
        </h1>
        <p className="text-base text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Create GST-ready quotes with automatic CGST, SGST, or IGST calculations, HSN & SAC codes, and Indian Rupee (₹) formatting. Instant free preview and PDF download.
        </p>
      </section>

      {/* Pre-configured QuoteMaker */}
      <section id="generator" className="scroll-mt-12 px-4 sm:px-6 lg:px-8 pb-16 max-w-6xl mx-auto">
        <QuoteMaker initialData={initialData} />
      </section>

      {/* India GST Features */}
      <section className="px-6 py-16 bg-[var(--color-surface-soft)] border-t border-[var(--color-hairline)]">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="display-sm text-[var(--color-ink)]">
              Built for Indian Freelancers, Agencies & MSMEs
            </h2>
            <p className="text-sm text-[var(--color-body)]">
              Everything compliant with Central Board of Indirect Taxes and Customs (CBIC) standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                Intrastate vs Interstate GST
              </h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Toggle seamlessly between CGST (9%) + SGST (9%) for state billing and IGST (18%) for inter-state clients.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                HSN & SAC Code Support
              </h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Include correct classification codes for software, civil, creative, and consulting items for smooth audit trails.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <Sparkles className="w-5 h-5 text-[var(--color-primary)]" />
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                Indian Units & Numbering
              </h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Support for Lakhs, Crores, Kg, Pcs, Days, Hours, and custom units formatted cleanly in INR (₹).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-[var(--color-hairline)] text-center text-xs text-[var(--color-muted)]">
        © {new Date().getFullYear()} QuoteFlow India. GST Quotation Generator.
      </footer>
    </div>
  );
}
