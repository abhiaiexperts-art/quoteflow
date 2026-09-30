"use client";

import { useState } from "react";
import Link from "next/link";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { SchemaOrg, buildSoftwareAppSchema } from "@/components/seo/schema-org";
import { Mail, Copy, Check, Sparkles, ArrowRight, Clock } from "lucide-react";

export default function FreeQuoteFollowUpEmailGeneratorPage() {
  const [clientName, setClientName] = useState("Alex");
  const [senderName, setSenderName] = useState("Jordan");
  const [projectName, setProjectName] = useState("Brand Redesign & Website Development");
  const [tone, setTone] = useState<"friendly" | "value" | "expiry" | "breakup">("friendly");
  const [copied, setCopied] = useState(false);

  const templates = {
    friendly: {
      subject: `Following up on our quotation for ${projectName}`,
      body: `Hi ${clientName},\n\nI hope you're having a great week!\n\nI'm following up on the quotation I shared recently for ${projectName}. I wanted to check if you had a chance to review the deliverables and whether you have any questions.\n\nWe're eager to get started and would love to help bring this project to life. Looking forward to your thoughts!\n\nBest regards,\n${senderName}`,
    },
    value: {
      subject: `Quick question regarding ${projectName} quotation`,
      body: `Hi ${clientName},\n\nHope all is well on your end.\n\nI wanted to check in on the proposal for ${projectName}. Since sending it over, I've had a few additional thoughts on how we can streamline the milestones to save you time.\n\nDo you have 10 minutes this week for a quick call to address any questions or adjust the scope?\n\nWarmly,\n${senderName}`,
    },
    expiry: {
      subject: `Quotation validity update: ${projectName}`,
      body: `Hi ${clientName},\n\nI'm reaching out with a quick heads-up regarding the quotation for ${projectName}.\n\nTo lock in the agreed timeline and current pricing, our quote is valid through the end of this week. We have our upcoming schedule opening up and would love to reserve our team's bandwidth for you.\n\nPlease let me know if you'd like to proceed or if you need any adjustments to the scope.\n\nBest,\n${senderName}`,
    },
    breakup: {
      subject: `Closing the loop on ${projectName}`,
      body: `Hi ${clientName},\n\nI know how busy things get, so I don't want to clutter your inbox. Since I haven't heard back regarding the quotation for ${projectName}, I'll assume your priorities have shifted for now.\n\nIf you decide to revisit this in the future, please don't hesitate to reach back out. Wishing you the best with your upcoming initiatives!\n\nBest regards,\n${senderName}`,
    },
  };

  const currentEmail = templates[tone];

  const handleCopy = () => {
    navigator.clipboard.writeText(`Subject: ${currentEmail.subject}\n\n${currentEmail.body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const faqs = [
    {
      question: "When is the best time to follow up on a quotation?",
      answer:
        "The ideal window is 2 to 3 business days after sending. If you receive no response, send a second follow-up after 7 days, and a final check-in after 14 days before closing the loop.",
    },
    {
      question: "Why do clients not respond to quotations?",
      answer:
        "Most unresponded quotes are not rejections. Clients get overwhelmed with competing priorities, need internal approval, or missed the initial email. A polite reminder prompts them to take action.",
    },
    {
      question: "Can QuoteFlow send these follow-ups automatically?",
      answer:
        "Yes! QuoteFlow Pro includes automated follow-up sequences that trigger reminders automatically and cancel the instant the customer reviews or signs the quotation.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow Free Quote Follow-Up Email Generator",
    description: "Free tool to generate high-converting follow-up emails for sent quotations and sales proposals.",
    url: "https://quoteflow.com/tools/free-quote-follow-up-email-generator",
  });

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={appSchema} />
      <MarketingNavbar createQuoteHref="/free-quotation-software#quote-maker" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[
            { name: "Tools", href: "/tools" },
            { name: "Quote Follow-Up Email Generator", href: "/tools/free-quote-follow-up-email-generator" },
          ]}
        />
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14 max-w-4xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider border border-[var(--color-primary)]/20">
          <Mail className="w-3.5 h-3.5" />
          Sales Follow-Up Tool
        </span>
        <h1 className="display-lg text-3xl sm:text-5xl font-bold text-[var(--color-ink)]">
          Free Quote Follow-Up Email Generator
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
          Generate polite, high-converting quotation follow-up emails in seconds. Pick a proven tone and copy directly to your email client.
        </p>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="How do you write a quotation follow-up email?"
          definition="A quotation follow-up email should be polite, concise, and focused on helping the client. Reference the specific project name, remind them of the deliverables, ask if they have questions, and provide a clear call to action without being pushy."
          keyTakeaways={[
            "60%+ of proposals close after at least one follow-up",
            "Keep subject lines clear and recognizable (mention project title)",
            "Give the prospect a simple way to respond or ask questions",
          ]}
          entityContext="QuoteFlow → Tools → Free Quote Follow-Up Email Generator → Sales Outreach"
        />
      </section>

      {/* Generator Tool Card */}
      <section className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
        <div className="rounded-3xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] p-6 sm:p-10 shadow-sm space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="client-name-input" className="block text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                Client First Name
              </label>
              <input
                id="client-name-input"
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sender-name-input" className="block text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                Your Name
              </label>
              <input
                id="sender-name-input"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="project-name-input" className="block text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                Project / Quote Scope
              </label>
              <input
                id="project-name-input"
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
              />
            </div>
          </div>

          {/* Tone Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
              Follow-Up Strategy & Tone
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: "friendly", label: "Friendly Check-in (Day 3)" },
                { id: "value", label: "Value-Add Call (Day 7)" },
                { id: "expiry", label: "Expiry Notice (Day 10)" },
                { id: "breakup", label: "Closing the Loop (Day 14)" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTone(t.id as typeof tone)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all text-left ${
                    tone === t.id
                      ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-xs"
                      : "bg-[var(--color-surface-soft)] text-[var(--color-ink)] border-[var(--color-hairline)] hover:border-[var(--color-primary)]/50"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Email Preview & Copy Box */}
          <div className="p-6 rounded-2xl bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                Generated Email
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-surface-card)] border border-[var(--color-hairline)] hover:bg-[var(--color-primary)] hover:text-white text-xs font-semibold text-[var(--color-ink)] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Subject & Body</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3 font-mono text-xs sm:text-sm">
              <div className="pb-2 border-b border-[var(--color-hairline)]">
                <span className="text-[var(--color-muted)] select-none">Subject: </span>
                <span className="font-semibold text-[var(--color-ink)]">{currentEmail.subject}</span>
              </div>
              <div className="whitespace-pre-line text-[var(--color-body)] leading-relaxed font-sans">
                {currentEmail.body}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--color-muted)]">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                QuoteFlow can automatically send these reminders for you.
              </span>
              <Link
                href="/features/quote-follow-up"
                className="font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1"
              >
                Explore Automated Follow-Up Software →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />

      <QuoteCtaBanner
        title="Never manually copy and paste follow-ups again"
        description="QuoteFlow Pro sends these follow-up sequences on auto-pilot and stops the second your client signs."
        primaryButtonText="Explore Automated Follow-Up"
        primaryButtonHref="/features/quote-follow-up"
      />
    </div>
  );
}
