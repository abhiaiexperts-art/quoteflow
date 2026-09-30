import Link from "next/link";
import { 
  BarChart3, 
  Eye, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles,
  Smartphone,
  Bell
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg, buildSoftwareAppSchema } from "@/components/seo/schema-org";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Quote Tracking Software | Track Customer Quotation Views | QuoteFlow",
  description:
    "Track when clients open, view, and accept your quotations in real time. Eliminate quote follow-up guesswork with QuoteFlow's secure client tracking portal.",
  keywords: [
    "free quote tracking software",
    "quote tracking software",
    "track quotation views",
    "client quote tracking",
    "quotation view notifications",
    "quote approval tracking",
  ],
  alternates: {
    canonical: "/features/quote-tracking",
  },
  openGraph: {
    title: "Free Quote Tracking Software | Real-Time View Notifications",
    description:
      "Know the minute your customer opens your quote. Real-time view receipts and digital acceptance portal.",
    url: "/features/quote-tracking",
  },
};

export default function QuoteTrackingFeaturePage() {
  const faqs = [
    {
      question: "How does quote tracking work in QuoteFlow?",
      answer:
        "When you send a quote via QuoteFlow, a secure, unique link is generated. When your prospect clicks the link to review their quote on phone or desktop, QuoteFlow logs the exact timestamp and marks the quotation status as 'Viewed' on your dashboard.",
    },
    {
      question: "Do customers need an app or account to view quotes?",
      answer:
        "No. Clients simply click the web link and can immediately review the interactive quotation, item breakdowns, and terms directly in their browser without registering.",
    },
    {
      question: "Can I see how many times a quote was viewed?",
      answer:
        "Yes, QuoteFlow tracks the first view timestamp and status transitions from Sent to Viewed, Accepted, or Declined.",
    },
    {
      question: "Is quote tracking included on the free plan?",
      answer:
        "You can draft, calculate, and test quotations completely free. Live link generation and real-time client view notifications are part of QuoteFlow Pro (₹999/month), which includes unlimited tracking, direct email dispatch, and automated follow-ups.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow Quote Tracking Software",
    description:
      "Real-time quotation tracking software that alerts you when prospects open and review your quotes.",
    url: "https://quoteflow.com/features/quote-tracking",
  });

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={appSchema} />
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            { name: "Features", href: "/features" },
            { name: "Quote Tracking Software", href: "/features/quote-tracking" },
          ]}
        />
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-4xl mx-auto text-center space-y-5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider">
          <Eye className="w-3.5 h-3.5" />
          Real-Time View Intelligence
        </span>

        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          Free Quote Tracking Software
        </h1>

        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Never wonder if your customer received or read your quote again. QuoteFlow alerts you the exact minute your proposal is opened.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/free-quotation-software#quote-maker"
            className="h-11 px-7 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
          >
            Create a Trackable Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/free-quotation-software"
            className="h-11 px-6 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm font-semibold border border-[var(--color-hairline)] hover:bg-[var(--color-surface-soft)] inline-flex items-center justify-center transition-colors"
          >
            Free Quotation Software Overview
          </Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="What is quote tracking software?"
          definition="Quote tracking software is a sales tool that monitors customer engagement with sent price quotations. It notifies senders when a quote is opened, records view timestamps, and tracks whether the quote was accepted or declined."
          keyTakeaways={[
            "Eliminates follow-up guesswork: know when your deal is hot",
            "Prevents quotes from getting lost in client inboxes",
            "Triggers automated reminders only when clients haven't responded",
          ]}
          entityContext="QuoteFlow → Features → Quote Tracking Software → Real-Time Client Engagement"
        />
      </section>

      {/* Feature Showcase Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <Bell className="w-6 h-6 text-blue-600" />
            <h3 className="font-bold text-[var(--color-ink)]">Instant View Timestamps</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Receive live confirmation when the client opens your quotation web page so you can reach out while top of mind.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <Smartphone className="w-6 h-6 text-emerald-600" />
            <h3 className="font-bold text-[var(--color-ink)]">Mobile Optimized Portal</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Over 50% of decision-makers review quotes on phones. QuoteFlow renders flawless mobile proposals.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <CheckCircle2 className="w-6 h-6 text-[var(--color-primary)]" />
            <h3 className="font-bold text-[var(--color-ink)]">Digital 1-Click Acceptance</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Clients can accept the terms directly from their browser, eliminating paper printing and scanning delays.
            </p>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />

      <QuoteCtaBanner
        title="Stop guessing if your proposals were seen"
        description="Try QuoteFlow's quote tracking and automated follow-up system today."
        primaryButtonText="Draft a Tracked Quote"
        primaryButtonHref="/free-quotation-software#quote-maker"
      />
    </div>
  );
}
