import Link from "next/link";
import { 
  Briefcase, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  Zap, 
  FileCheck 
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg, buildSoftwareAppSchema } from "@/components/seo/schema-org";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Quotation Software for Freelancers | QuoteFlow",
  description:
    "QuoteFlow is free quotation software built for freelancers. Create clean proposals, bill by hour or milestone, and get client sign-offs without expensive software.",
  keywords: [
    "free quotation software for freelancers",
    "freelance quotation software",
    "quote software for freelancers",
    "freelance quote maker",
    "free proposal maker for freelancers",
  ],
  alternates: {
    canonical: "/solutions/free-quotation-software-freelancers",
  },
  openGraph: {
    title: "Free Quotation Software for Freelancers | QuoteFlow",
    description:
      "Win high-paying freelance contracts with polished quotations, AI item drafting, and clear deliverable milestones.",
    url: "/solutions/free-quotation-software-freelancers",
  },
};

export default function FreelancersSolutionPage() {
  const faqs = [
    {
      question: "Can freelancers bill by hour or day in QuoteFlow?",
      answer:
        "Yes! You can choose units such as Hours, Days, or Units per line item, making it ideal for creative, technical, or consulting freelancers.",
    },
    {
      question: "Do my clients need to create an account to view quotes?",
      answer:
        "No. Clients receive a secure interactive link where they can view the quote on phone or desktop and accept it with one click.",
    },
    {
      question: "Is QuoteFlow really free for freelancers?",
      answer:
        "Yes, our Starter plan is free forever with unlimited quote drafting, AI assistance, and calculations in our live Quote Maker.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow - Free Quotation Software for Freelancers",
    description: "Quotation software designed to help freelancers create, send, and close proposals quickly.",
    url: "https://quoteflow.com/solutions/free-quotation-software-freelancers",
  });

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={appSchema} />
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            { name: "Solutions", href: "/solutions" },
            { name: "Freelancer Quotation Software", href: "/solutions/free-quotation-software-freelancers" },
          ]}
        />
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-4xl mx-auto text-center space-y-5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider border border-[var(--color-primary)]/20">
          <Briefcase className="w-3.5 h-3.5" />
          Freelancer Solutions
        </span>

        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          Free Quotation Software for Freelancers
        </h1>

        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Look like an established agency. Create polished client proposals, outline milestone scopes, and get paid what you are worth.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/free-quotation-software#quote-maker"
            className="h-11 px-7 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
          >
            Create a Freelance Quote for Free
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/templates/free-freelance-quotation-template"
            className="h-11 px-6 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm font-semibold border border-[var(--color-hairline)] hover:bg-[var(--color-surface-soft)] inline-flex items-center justify-center transition-colors"
          >
            Freelance Quotation Template
          </Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="Why should freelancers use quotation software instead of PDFs or invoices?"
          definition="Freelancers should use quotation software before sending an invoice to ensure alignment on scope, deliverables, revision rounds, and deposit terms before performing billable work. This protects solo operators from scope creep and late payment disputes."
          keyTakeaways={[
            "Establishes clear boundaries on deliverables and complimentary revisions",
            "Eliminates informal scope creep from email chains",
            "Pre-sets deposit and milestone payment structures",
          ]}
          entityContext="QuoteFlow → Solutions → Free Quotation Software for Freelancers"
        />
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <Zap className="w-6 h-6 text-[var(--color-primary)]" />
            <h3 className="font-bold text-[var(--color-ink)]">Fast Turnaround</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Send quotes within 5 minutes of your client discovery call while interest is highest.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <Clock className="w-6 h-6 text-blue-600" />
            <h3 className="font-bold text-[var(--color-ink)]">Hourly or Milestone Billing</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Mix hourly rates, project packages, and retainer days in a single clean document.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <FileCheck className="w-6 h-6 text-emerald-600" />
            <h3 className="font-bold text-[var(--color-ink)]">Digital Terms Acceptance</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Clients can formally approve terms with 1-click digital acceptance on phone or desktop.
            </p>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />

      <QuoteCtaBanner
        title="Start landing higher-paying freelance projects"
        description="Join freelancers worldwide using QuoteFlow to quote, track, and win proposals."
        primaryButtonText="Draft a Freelance Quote Free"
        primaryButtonHref="/free-quotation-software#quote-maker"
      />
    </div>
  );
}
