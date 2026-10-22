import Link from "next/link";
import { InvoiceMaker } from "@/components/invoices/invoice-maker";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg, buildSoftwareAppSchema, buildHowToSchema } from "@/components/seo/schema-org";
import { Receipt, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Invoice Generator | Create Tax Invoices Online | QuoteFlow",
  description:
    "Free online invoice generator. Enter business details, client info, itemized rates, and GST/VAT to generate clean, professional tax invoices with instant preview and PDF download.",
  keywords: [
    "free invoice generator",
    "free invoice maker",
    "online invoice creator",
    "tax invoice generator",
    "gst invoice generator",
    "instant invoice pdf",
    "free billing software",
  ],
  alternates: {
    canonical: "/tools/free-invoice-generator",
  },
  openGraph: {
    title: "Free Invoice Generator | QuoteFlow",
    description:
      "Generate business tax invoices online for free. AI line items, automatic GST/VAT breakdown, and instant print/PDF download.",
    url: "/tools/free-invoice-generator",
    type: "website",
  },
};

export default function FreeInvoiceGeneratorPage() {
  const faqs = [
    {
      question: "How does the free invoice generator work?",
      answer:
        "Fill in your company and client details, add your deliverables or services with unit rates, and the generator automatically calculates subtotal, taxes (GST CGST/SGST, IGST, or VAT), discounts, and total payable amount with an instant live preview.",
    },
    {
      question: "Can I download or print the generated invoice as a PDF?",
      answer:
        "Yes! Click the 'Print / PDF' button at the top to instantly print or save a clean, professional PDF copy directly from your browser with zero watermark.",
    },
    {
      question: "Is there any limit to how many invoices I can generate?",
      answer:
        "No, this online invoice generator is 100% free with unlimited generation. To save invoice history, manage client CRM, track unpaid balances, and accept online payments, sign up for a free QuoteFlow account.",
    },
    {
      question: "Does this invoice generator support GST and international currencies?",
      answer:
        "Yes. It supports Indian GST (both intra-state CGST+SGST and inter-state IGST) as well as global VAT and Sales Tax across INR, USD, EUR, GBP, AED, CAD, AUD, and SGD.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow Free Invoice Generator",
    description: "Free online tax invoice generator for freelancers, contractors, agencies, and businesses.",
    url: "https://quoteflow.com/tools/free-invoice-generator",
  });

  const howToSchema = buildHowToSchema({
    name: "How to Generate a Tax Invoice Online for Free",
    description: "Four quick steps to create and download a professional business tax invoice.",
    steps: [
      { name: "Step 1", text: "Enter your business name, address, tax ID/GSTIN, and client contact details." },
      { name: "Step 2", text: "Add line items, quantities, and prices, or use the AI Assistant to structure items." },
      { name: "Step 3", text: "Choose your currency, tax rate (GST, VAT), and specify payment/bank instructions." },
      { name: "Step 4", text: "Preview the invoice in real-time and click 'Print / PDF' to save or print." },
    ],
  });

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={[appSchema, howToSchema]} />
      <MarketingNavbar createQuoteHref="#generator" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            { name: "Tools", href: "/tools" },
            { name: "Free Invoice Generator", href: "/tools/free-invoice-generator" },
          ]}
        />
      </div>

      {/* Hero Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14 max-w-4xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider border border-[var(--color-primary)]/20">
          <Receipt className="w-3.5 h-3.5" />
          Free Online Billing Tool
        </span>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--color-ink)] leading-tight">
          Free Online{" "}
          <span className="bg-gradient-to-r from-[var(--color-primary)] to-amber-500 bg-clip-text text-transparent">
            Invoice Generator
          </span>
        </h1>

        <p className="text-base sm:text-lg text-[var(--color-muted)] max-w-2xl mx-auto leading-relaxed">
          Create, customize, and download clean, professional tax invoices in seconds. Includes real-time 2-way preview, multi-currency support, GST/VAT breakdown, and AI line item drafting.
        </p>

        {/* Value Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs font-medium text-[var(--color-muted)]">
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            100% Free Forever
          </span>
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Zero Watermark
          </span>
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Instant PDF & Print
          </span>
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            GST & Multi-Currency
          </span>
        </div>
      </section>

      {/* Interactive Generator Section */}
      <section id="generator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <InvoiceMaker isDashboard={false} />
      </section>

      {/* AEO Answer Box */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <AEOAnswerBox
          question="What is an invoice generator and why should you use one?"
          definition="An invoice generator is an automated billing tool that turns business service details, quantities, and pricing into a legally formatted tax invoice. It eliminates manual spreadsheet calculation errors, computes taxes (like GST or VAT) accurately, applies payment terms (Net 15, Net 30), and provides clients with a clear, branded payment document that speeds up settlement."
          keyTakeaways={[
            "Eliminates spreadsheet math errors with automated tax and discount calculations",
            "Creates branded, professional PDF invoices with zero watermark",
            "Speeds up client payments with clear due dates and bank instructions",
          ]}
        />
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <FAQSection faqs={faqs} />
      </section>

      {/* CTA Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <QuoteCtaBanner
          title="Want to track payments and client receivables automatically?"
          description="QuoteFlow helps you convert approved quotes to invoices with 1-click, send automated polite payment reminders, and track client view notifications."
          primaryButtonText="Get Started Free"
          primaryButtonHref="/signup"
        />
      </section>
    </div>
  );
}
