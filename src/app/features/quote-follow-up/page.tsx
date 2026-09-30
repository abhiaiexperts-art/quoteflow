import Link from "next/link";
import { 
  Mail, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  Calendar,
  AlertCircle
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg, buildSoftwareAppSchema } from "@/components/seo/schema-org";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Quote Follow-Up Software | Automated Quotation Reminders | QuoteFlow",
  description:
    "Automate your quotation follow-up emails and close up to 60% more proposals. Polite, scheduled reminders that auto-cancel upon client acceptance.",
  keywords: [
    "free quote follow-up software",
    "quote follow-up software",
    "automated quote reminders",
    "quotation follow up email automation",
    "sales proposal follow up software",
  ],
  alternates: {
    canonical: "/features/quote-follow-up",
  },
  openGraph: {
    title: "Free Quote Follow-Up Software | Automated Proposal Reminders",
    description:
      "Never lose a deal to silence again. Automate courteous follow-ups that close deals while you sleep.",
    url: "/features/quote-follow-up",
  },
};

export default function QuoteFollowUpFeaturePage() {
  const faqs = [
    {
      question: "Why is following up on quotations so critical?",
      answer:
        "Studies show that more than 60% of proposals and quotations close on the follow-up. Clients are busy, emails get pushed down inboxes, and a polite, well-timed reminder demonstrates reliability and re-engages their attention.",
    },
    {
      question: "How does automated quote follow-up work in QuoteFlow?",
      answer:
        "When sending a quotation, you can enable an automated follow-up cadence (for example, a reminder email after 3 days). QuoteFlow handles the delivery automatically. If the client accepts or declines the quote, all future reminders are canceled immediately.",
    },
    {
      question: "Can I customize the follow-up email copy?",
      answer:
        "Yes! You can choose the tone, adjust the message, and include project milestones or limited-time validity notes.",
    },
    {
      question: "Is automated follow-up available on the free tier?",
      answer:
        "The free tier includes full quote drafting, AI assistance, and calculations. Direct automated email sending and reminder sequences are powered by QuoteFlow Pro's transactional email engine (₹999/month). You can also use our Free Quote Follow-Up Email Generator tool to draft reminder emails for free.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow Quote Follow-Up Software",
    description:
      "Automated quotation follow-up software that schedules polite reminders and closes more deals.",
    url: "https://quoteflow.com/features/quote-follow-up",
  });

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={appSchema} />
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            { name: "Features", href: "/features" },
            { name: "Quote Follow-Up Software", href: "/features/quote-follow-up" },
          ]}
        />
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-4xl mx-auto text-center space-y-5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold uppercase tracking-wider">
          <Mail className="w-3.5 h-3.5" />
          Automated Deal Closing
        </span>

        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          Free Quote Follow-Up Software
        </h1>

        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Over 60% of quotes close on the follow-up. QuoteFlow automates courteous reminder sequences so you never lose revenue to client inaction.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/free-quotation-software#quote-maker"
            className="h-11 px-7 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
          >
            Draft a Quote with Follow-Up
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/tools/free-quote-follow-up-email-generator"
            className="h-11 px-6 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm font-semibold border border-[var(--color-hairline)] hover:bg-[var(--color-surface-soft)] inline-flex items-center justify-center transition-colors"
          >
            Free Email Generator Tool
          </Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="What is quote follow-up software?"
          definition="Quote follow-up software is an automated messaging system that sends scheduled reminder emails to clients who have received a quotation but haven't yet responded or approved it. It helps businesses stay top-of-mind without feeling aggressive."
          keyTakeaways={[
            "Recovers 20–40% of deals that would otherwise go unanswered",
            "Auto-cancels reminders the second a client accepts or signs",
            "Maintains professional rapport with customizable, respectful copy",
          ]}
          entityContext="QuoteFlow → Features → Quote Follow-Up Software → Automated Proposal Nurturing"
        />
      </section>

      {/* 3 Pillars */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <Calendar className="w-6 h-6 text-purple-600" />
            <h3 className="font-bold text-[var(--color-ink)]">Configurable Cadence</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Set reminders for 2 days, 4 days, or 1 week after proposal dispatch. Align follow-ups with your sales cycle.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            <h3 className="font-bold text-[var(--color-ink)]">Zero Awkward Overlaps</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              The moment a customer reviews or accepts your quotation, future scheduled follow-ups stop immediately.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <TrendingUp className="w-6 h-6 text-[var(--color-primary)]" />
            <h3 className="font-bold text-[var(--color-ink)]">Higher Win Rates</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Founders and sales reps using automated follow-ups see a significant increase in proposal conversion velocity.
            </p>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />

      <QuoteCtaBanner
        title="Automate your follow-ups and close proposals faster"
        description="Experience the difference automated follow-up makes to your closing rate."
        primaryButtonText="Start Free with QuoteFlow"
        primaryButtonHref="/free-quotation-software#quote-maker"
      />
    </div>
  );
}
