import type { Metadata } from "next";
import Link from "next/link";
import { 
  Mail, 
  MessageSquare, 
  Sparkles, 
  Clock, 
  HelpCircle, 
  ShieldCheck, 
  Building2, 
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact Us — QuoteFlow | Support, Sales & Inquiries",
  description: "Get in touch with the QuoteFlow team. Have questions about our quotation software, pricing, or need technical help? We respond in under 24 business hours.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact QuoteFlow — Support, Sales & Inquiries",
    description: "Have questions about QuoteFlow proposal software? Reach our team directly.",
    url: "https://quoteflow.com/contact",
    type: "website",
  },
};

export default function ContactPage() {
  const channels = [
    {
      icon: MessageSquare,
      title: "Customer Support",
      description: "Need help building a quote, configuring taxes, or resolving a technical question?",
      email: "support@quoteflow.com",
      note: "Average response in < 24 hours",
    },
    {
      icon: Building2,
      title: "Agency & High-Volume Sales",
      description: "Exploring QuoteFlow for your multi-member agency or custom proposal workflow?",
      email: "sales@quoteflow.com",
      note: "Dedicated onboarding assistance",
    },
    {
      icon: ShieldCheck,
      title: "Data Privacy & Compliance",
      description: "Inquiries regarding GDPR/CCPA data portability, legal agreements, or DPA execution.",
      email: "privacy@quoteflow.com",
      note: "Data Protection Officer",
    },
  ];

  const quickFaqs = [
    {
      q: "Can I try QuoteFlow without a credit card?",
      a: "Yes! You can draft, preview, and test unlimited quotations in our Quote Maker with full AI line item assistance completely free of charge. No payment details required.",
    },
    {
      q: "How do automated follow-up emails work?",
      a: "When you send a proposal through QuoteFlow, you can set a gentle reminder schedule (e.g. after 3 days). If the client hasn't accepted, QuoteFlow sends a polite reminder and automatically stops the moment they accept or reply.",
    },
    {
      q: "Do my clients need an account to view or sign quotes?",
      a: "No! Each proposal generates an encrypted, secure link. Your clients can review the line items and click 'Accept' or 'Decline' instantly on their smartphone or laptop with zero login hurdles.",
    },
    {
      q: "Can I request custom features or integrations?",
      a: "Absolutely! We actively build based on community and agency feedback. Feel free to use the contact form to share your workflow ideas with our product engineers.",
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-body)] transition-colors">
      <MarketingNavbar createQuoteHref="/#quote-maker" />

      {/* Hero Header */}
      <section className="relative px-6 lg:px-8 pt-16 pb-12 border-b border-[var(--color-hairline)] bg-[var(--color-surface-soft)]/50">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-xs font-semibold text-[var(--color-primary)] shadow-xs">
            <Mail className="w-3.5 h-3.5" />
            <span>We&apos;re Here to Help</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)] font-[family-name:var(--font-cormorant)] text-balance">
            Get in touch with the QuoteFlow team
          </h1>

          <p className="text-sm sm:text-base text-[var(--color-muted)] max-w-xl mx-auto leading-relaxed">
            Have questions about our quotation software, automated follow-ups, custom agency workflows, or technical support? We’d love to hear from you.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-xs text-[var(--color-body-strong)] font-medium">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[var(--color-primary)]" />
              Hours: Mon - Fri, 9am - 6pm EST
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Typical reply: Under 24 hours
            </span>
          </div>
        </div>
      </section>

      {/* Main Grid: Form + Contact Cards */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Interactive Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Right Column: Direct Channels & Resources */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                Direct Communication Channels
              </h2>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Prefer to email us directly? Reach the right department below:
              </p>
            </div>

            <div className="space-y-4">
              {channels.map((ch, idx) => {
                const Icon = ch.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs space-y-2.5 hover:border-[var(--color-primary)]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-[var(--color-surface-soft)] flex items-center justify-center text-[var(--color-primary)]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="text-sm font-bold text-[var(--color-ink)]">
                          {ch.title}
                        </h3>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-surface-soft)] text-[var(--color-muted)] font-medium">
                        {ch.note}
                      </span>
                    </div>

                    <p className="text-xs text-[var(--color-body)] leading-relaxed">
                      {ch.description}
                    </p>

                    <div className="pt-1">
                      <a
                        href={`mailto:${ch.email}`}
                        className="text-xs font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1"
                      >
                        {ch.email} →
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Self-Serve Card */}
            <div className="p-6 rounded-2xl bg-[var(--color-surface-soft)]/70 border border-[var(--color-hairline)] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Self-Service Resources</span>
              </div>
              <p className="text-xs text-[var(--color-body)]">
                Looking for immediate guidance? Browse our free guides, calculators, and comparisons:
              </p>
              <div className="space-y-1.5 text-xs font-medium">
                <div>
                  <Link href="/free-quotation-software" className="text-[var(--color-primary)] hover:underline">
                    • Free Quotation Software Overview
                  </Link>
                </div>
                <div>
                  <Link href="/templates" className="text-[var(--color-primary)] hover:underline">
                    • Quotation Templates Library
                  </Link>
                </div>
                <div>
                  <Link href="/tools" className="text-[var(--color-primary)] hover:underline">
                    • Free Profit Margin & Markup Calculators
                  </Link>
                </div>
                <div>
                  <Link href="/compare/quoteflow-vs-pandadoc" className="text-[var(--color-primary)] hover:underline">
                    • QuoteFlow vs PandaDoc Comparison
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="px-6 lg:px-8 py-16 bg-[var(--color-surface-card)] border-t border-[var(--color-hairline)]">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Got Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
              Quick Answers to Common Inquiries
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {quickFaqs.map((faq, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-canvas)] space-y-2"
              >
                <h3 className="text-sm font-bold text-[var(--color-ink)] flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs text-[var(--color-body)] leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
