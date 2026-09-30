import Link from "next/link";
import { 
  Mail, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  TrendingUp, 
  HelpCircle 
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg } from "@/components/seo/schema-org";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Follow Up on a Quotation: Timing, Cadence & Scripts | QuoteFlow",
  description:
    "Master the art of following up on sent quotations. Learn the optimal follow-up timeline, email scripts, psychology, and how automated reminders win deals.",
  keywords: [
    "how to follow up on a quotation",
    "how to follow up on quotes",
    "when to follow up after sending quote",
    "quote follow up email scripts",
    "proposal follow up cadence",
  ],
  alternates: {
    canonical: "/resources/guides/how-to-follow-up-on-quotes",
  },
  openGraph: {
    title: "How to Follow Up on a Quotation: Complete Guide",
    description:
      "A complete guide on the optimal timing, message scripts, and automation to close more sent proposals.",
    url: "/resources/guides/how-to-follow-up-on-quotes",
  },
};

export default function HowToFollowUpOnQuotesGuidePage() {
  const faqs = [
    {
      question: "How many times should you follow up on a quote?",
      answer:
        "The standard best practice is 3 follow-ups across 14 to 21 days: First check-in at Day 3, a value-add question at Day 7, and a respectful close-out notice at Day 14.",
    },
    {
      question: "What is the biggest mistake in quote follow-ups?",
      answer:
        "The biggest mistake is sending a generic 'Just checking in' email without offering value or asking specific questions about the client's timeline or concerns.",
    },
    {
      question: "Can QuoteFlow automate this cadence?",
      answer:
        "Yes, QuoteFlow Pro allows you to pre-schedule polite reminder emails that send automatically if the quote remains unaccepted.",
    },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How to Follow Up on a Quotation: Timing, Cadence & Scripts",
    description: "Actionable guide on how to follow up on sent price quotations to maximize client response rates.",
    author: {
      "@type": "Organization",
      name: "QuoteFlow Sales Strategy Team",
    },
    publisher: {
      "@type": "Organization",
      name: "QuoteFlow",
      logo: {
        "@type": "ImageObject",
        url: "https://quoteflow.com/logo.png",
      },
    },
    datePublished: "2026-09-05",
    dateModified: "2026-09-28",
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={articleSchema} />
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            { name: "Resources", href: "/resources" },
            { name: "Guides", href: "/resources/guides" },
            { name: "How to Follow Up on Quotes", href: "/resources/guides/how-to-follow-up-on-quotes" },
          ]}
        />
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="space-y-4 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            Sales Follow-Up Playbook
          </span>
          <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
            How to Follow Up on a Quotation
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-body)] leading-relaxed">
            Over 60% of proposals close on the follow-up, yet most professionals give up after silence. Here is the proven cadence to close more deals respectfully.
          </p>
        </header>

        {/* AEO Answer Box */}
        <AEOAnswerBox
          question="When and how should you follow up after sending a quotation?"
          definition="Send your first follow-up 2 to 3 business days after delivering the quote. Keep the message concise: confirm receipt, ask if any deliverables need clarification, and offer a quick 5-minute call. If unanswered, send a second check-in after 7 days and a final check-in after 14 days."
          keyTakeaways={[
            "Day 3: Friendly check-in & clarification offer",
            "Day 7: Value-add question or timeline milestone alignment",
            "Day 14: Respectful closing notice to prompt a clear decision",
          ]}
          entityContext="How to Follow Up on a Quote → Sales Cadence & Email Templates → QuoteFlow"
        />

        {/* Playbook Cadence */}
        <section className="my-12 space-y-6">
          <h2 className="text-2xl font-bold text-[var(--color-ink)]">
            The 3-Step High-Converting Follow-Up Cadence
          </h2>

          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                Touchpoint 1 • 2–3 Days After Sending
              </span>
              <h3 className="text-lg font-bold text-[var(--color-ink)]">
                The Helpful Check-in
              </h3>
              <p className="text-sm text-[var(--color-body)] leading-relaxed">
                Verify receipt and ask if there are any specific scope questions. Often, prospects had an internal question they didn't get around to emailing you about.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Touchpoint 2 • 7 Days After Sending
              </span>
              <h3 className="text-lg font-bold text-[var(--color-ink)]">
                The Value-Add & Scheduling Check
              </h3>
              <p className="text-sm text-[var(--color-body)] leading-relaxed">
                Offer an insight, mention your upcoming production calendar, or suggest phasing options if budget was an unspoken objection.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-600">
                Touchpoint 3 • 14 Days After Sending
              </span>
              <h3 className="text-lg font-bold text-[var(--color-ink)]">
                The 'Closing the Loop' Breakup Email
              </h3>
              <p className="text-sm text-[var(--color-body)] leading-relaxed">
                Politely release the prospect: assume priorities have shifted and let them know you are closing the file. This often elicits an immediate response if they still want the project.
              </p>
            </div>
          </div>
        </section>

        {/* Link to Tools */}
        <section className="p-6 rounded-2xl bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] space-y-3 my-8">
          <h3 className="text-base font-bold text-[var(--color-ink)]">
            Try Our Free Quote Follow-Up Email Generator
          </h3>
          <p className="text-xs sm:text-sm text-[var(--color-body)]">
            Customize these scripts with your client's name and project details, then copy directly to your email client.
          </p>
          <Link
            href="/tools/free-quote-follow-up-email-generator"
            className="text-xs font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1.5"
          >
            Open Free Email Generator Tool →
          </Link>
        </section>

        <FAQSection faqs={faqs} />

        <QuoteCtaBanner
          title="Automate your quote follow-ups with QuoteFlow"
          description="Never forget to follow up again. QuoteFlow tracks when proposals are viewed and schedules gentle reminders automatically."
          primaryButtonText="Learn About Follow-Up Automation"
          primaryButtonHref="/features/quote-follow-up"
        />
      </article>
    </div>
  );
}
