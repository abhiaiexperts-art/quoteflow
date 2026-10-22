import Link from "next/link";
import { Check, ArrowRight, Sparkles, HelpCircle } from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing Plans — QuoteFlow",
  description: "Transparent, simple pricing for freelancers, agencies, and small businesses. Start free with QuoteFlow today.",
};

export default function PricingPage() {
  const faqs = [
    {
      q: "Can I use QuoteFlow for free?",
      a: "Yes! You can draft, calculate, and preview unlimited quotations for free in our Quote Maker with full AI assistance. To download official watermark-free PDFs or send directly to clients with automated follow-ups, simply sign up and activate your plan.",
    },
    {
      q: "How does the automated follow-up work?",
      a: "When you send a quotation, QuoteFlow schedules gentle reminder emails at preset intervals (e.g. 3 days) if the client hasn't accepted. You can customize the message or disable it anytime.",
    },
    {
      q: "Can I use my own currency and tax rates?",
      a: "Yes. QuoteFlow supports INR, USD, EUR, GBP, AED, CAD, AUD and custom tax rates (GST, VAT, Sales Tax) in your business settings.",
    },
    {
      q: "Do my clients need a QuoteFlow account to view quotes?",
      a: "No! Each quote has a secure, unique link that clients can view on mobile or desktop and accept or decline with a single click.",
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      {/* Responsive Navigation */}
      <MarketingNavbar createQuoteHref="/#quote-maker" />

      <section className="px-6 lg:px-8 py-20 max-w-5xl mx-auto text-center">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--color-surface-card)] text-[var(--color-primary)] text-xs font-medium uppercase mb-4">
          Simple & Predictable
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-[var(--color-ink)] tracking-tight">
          Pricing built for growing businesses
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto">
          Start closing more proposals today without hidden fees or surprise lock-ins.
        </p>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 max-w-4xl mx-auto text-left">
          {/* Free Tier */}
          <div className="p-8 bg-[var(--color-surface-card)] rounded-[var(--radius-lg)] border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[var(--color-ink)]">Starter</h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/80 dark:border-emerald-800/50 font-semibold">
                  Free Forever
                </span>
              </div>
              <p className="text-xs text-[var(--color-muted)] mt-1">
                Ideal for solo freelancers & consultants
              </p>
              <div className="my-6">
                <span className="text-4xl font-bold text-[var(--color-ink)]">₹0</span>
                <span className="text-xs text-[var(--color-muted)] ml-1">/ month</span>
              </div>
              <ul className="space-y-3 text-sm text-[var(--color-body)]">
                {[
                  "Unlimited quote drafts in Quote Maker",
                  "Free Tax Invoice Generator with live preview",
                  "AI Item Description Generator",
                  "AI Requirements-to-Quote Converter",
                  "GST, VAT & Multi-Currency calculation",
                  "Custom measurement units (Hours, Pcs, etc.)",
                  "Live customer quotation & invoice preview",
                  "No credit card or upfront sign-up needed",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/#quote-maker"
              className="mt-8 flex items-center justify-center w-full h-11 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-colors"
            >
              Make a Quote or Invoice
            </Link>
          </div>

          {/* Pro Tier */}
          <div className="p-8 bg-[var(--color-surface-card)] rounded-[var(--radius-lg)] border-2 border-[var(--color-primary)] text-[var(--color-ink)] shadow-[var(--shadow-lg)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[var(--color-ink)]">Pro Delivery</h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--color-primary)] text-white font-semibold uppercase shadow-sm">
                  Full Access
                </span>
              </div>
              <p className="text-xs text-[var(--color-muted)] mt-1">
                For freelancers, agencies & businesses ready to send & close
              </p>
              <div className="my-6">
                <span className="text-4xl font-bold text-[var(--color-ink)]">₹999</span>
                <span className="text-xs text-[var(--color-muted)] ml-1">/ month</span>
              </div>
              <ul className="space-y-3 text-sm text-[var(--color-body)]">
                {[
                  "Unlimited official PDF downloads (quotes & invoices)",
                  "1-Click Quote-to-Invoice conversion",
                  "Accounts receivable & payment status tracking",
                  "Direct client email delivery via Resend",
                  "Automated reminder follow-up sequences",
                  "Client acceptance portal with view tracking",
                  "Save unlimited quotations & customer CRM",
                  "Digital signature capture & terms approval",
                  "Priority support",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/#quote-maker"
              className="mt-8 flex items-center justify-center w-full h-11 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
            >
              Unlock on Download / Send
            </Link>
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-28 text-left max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-[var(--color-ink)] text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="p-5 rounded-[var(--radius-lg)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)]"
              >
                <h3 className="text-base font-semibold text-[var(--color-ink)]">
                  {faq.q}
                </h3>
                <p className="text-sm text-[var(--color-body)] mt-2 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="mt-20">
        <MarketingFooter />
      </div>
    </div>
  );
}
