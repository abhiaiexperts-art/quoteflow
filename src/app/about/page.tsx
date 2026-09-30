import type { Metadata } from "next";
import Link from "next/link";
import { 
  Sparkles, 
  Target, 
  HeartHandshake, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Clock, 
  FileText, 
  CheckCircle2, 
  ArrowRight,
  Globe2,
  Users2,
  Cpu
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";

export const metadata: Metadata = {
  title: "About Us — QuoteFlow | The Modern Quotation & Follow-Up Engine",
  description: "Learn about the mission, values, and technology behind QuoteFlow. Helping service businesses, agencies, and freelancers close deals faster with AI-assisted proposals.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About QuoteFlow — The Modern Quotation & Follow-Up Engine",
    description: "Helping service businesses, agencies, and freelancers close deals faster with AI-assisted proposals and automated follow-ups.",
    url: "https://quoteflow.com/about",
    type: "website",
  },
};

export default function AboutPage() {
  const stats = [
    { label: "Proposals Generated", value: "150,000+", change: "across 45+ countries" },
    { label: "Average Time Saved", value: "72%", change: "vs manual PDF drafting" },
    { label: "Close Rate Boost", value: "41%", change: "via polite automated follow-ups" },
    { label: "Client Acceptance Time", value: "< 24 hrs", change: "with mobile-first web quotes" },
  ];

  const values = [
    {
      icon: Zap,
      title: "Radical Simplicity",
      description:
        "Proposal software shouldn't require a 3-week certification. We design tools that allow you to compose, calculate, and dispatch a polished quotation in under two minutes.",
    },
    {
      icon: Clock,
      title: "Respectful Automation",
      description:
        "Closing proposals requires polite persistence, but manual follow-up fatigue costs founders deals. Our automated follow-ups feel warm, human, and immediately stand down once a client accepts.",
    },
    {
      icon: ShieldCheck,
      title: "Data Sovereignty & Privacy",
      description:
        "Your financial margins and customer relationships are sacred. We protect them with enterprise-grade PostgreSQL Row Level Security and never train public AI models on your private quotes.",
    },
    {
      icon: Cpu,
      title: "Modern Edge Speed",
      description:
        "Nobody likes slow software. Built on modern edge architecture, QuoteFlow pages load instantly anywhere in the world so your prospective clients never face friction.",
    },
  ];

  const timeline = [
    {
      year: "The Problem",
      title: "The PDF & Email Follow-Up Grind",
      desc: "Like countless freelancers and agency founders, we spent hours formatting PDFs in Google Docs, guessing line-item verbiage, and feeling awkward about sending manual 'just checking in' emails. Great deals were dying simply because of follow-up friction.",
    },
    {
      year: "The Spark",
      title: "What if Proposals Were Interactive & Autonomous?",
      desc: "We envisioned a proposal workflow where quotes are instant web links instead of static email attachments, clients can accept with a tap on their phone, and polite follow-ups trigger automatically until the deal is closed.",
    },
    {
      year: "Today",
      title: "Empowering Thousands Worldwide",
      desc: "Today, QuoteFlow powers independent contractors, digital agencies, consultancies, and trades across the US, UK, UAE, India, and beyond—turning proposal headaches into seamless cashflow.",
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-body)] transition-colors">
      <MarketingNavbar createQuoteHref="/#quote-maker" />

      {/* Hero Section */}
      <section className="relative px-6 lg:px-8 pt-20 pb-16 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-xs font-semibold text-[var(--color-primary)] mb-6 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Mission & Vision</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[var(--color-ink)] font-[family-name:var(--font-cormorant)] leading-[1.1] text-balance">
            Crafting clarity and momentum into every business proposal.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
            QuoteFlow was built on a simple belief: the hardest part of service work is delivering great craftsmanship—not wrestling with messy invoice templates or agonizing over follow-up emails.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/#quote-maker"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-all duration-200 shadow-sm"
            >
              Try QuoteFlow Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Stats Banner */}
      <section className="px-6 lg:px-8 py-12 border-y border-[var(--color-hairline)] bg-[var(--color-surface-card)]">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center sm:text-left space-y-1">
              <p className="text-3xl sm:text-4xl font-extrabold text-[var(--color-ink)] tracking-tight font-[family-name:var(--font-cormorant)]">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[var(--color-body-strong)]">
                {stat.label}
              </p>
              <p className="text-[11px] text-[var(--color-muted)]">
                {stat.change}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Story & Origin Section */}
      <section className="px-6 lg:px-8 py-20 max-w-5xl mx-auto space-y-16">
        <div className="max-w-2xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
            Why We Exist
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)] leading-tight">
            The proposal process was broken. We decided to rebuild it from first principles.
          </h2>
          <p className="text-sm sm:text-base text-[var(--color-body)] leading-relaxed">
            Every day, millions of agencies, consultants, software shops, and home service contractors lose revenue not because their prices are wrong or their work is deficient, but because proposals are painful to send and easy to ignore.
          </p>
        </div>

        {/* Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {timeline.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs flex flex-col justify-between space-y-4 hover:border-[var(--color-primary)]/50 transition-colors"
            >
              <div className="space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[var(--color-surface-soft)] text-[var(--color-primary)] text-xs font-bold">
                  {item.year}
                </span>
                <h3 className="text-base font-bold text-[var(--color-ink)]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--color-muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="pt-2 flex items-center text-xs font-semibold text-[var(--color-primary)]">
                <span>Step {idx + 1} of 3</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values Section */}
      <section className="px-6 lg:px-8 py-20 bg-[var(--color-surface-soft)]/50 border-t border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Our Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
              Built on empathy for founders and craftspeople
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-muted)]">
              We hold ourselves to high ethical and software standards to ensure your business thrives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div
                  key={i}
                  className="p-8 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs space-y-3 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-surface-soft)] flex items-center justify-center text-[var(--color-primary)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--color-ink)]">
                    {v.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-body)] leading-relaxed">
                    {v.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Global Reach & Technology Section */}
      <section className="px-6 lg:px-8 py-20 max-w-5xl mx-auto space-y-12">
        <div className="p-8 sm:p-12 rounded-3xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-sm space-y-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-primary)]">
              <Globe2 className="w-4 h-4" />
              <span>International by Design</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
              Engineered for global commerce with regional tax precision
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-body)] leading-relaxed">
              Whether you are generating GST invoices in Bangalore, Sales Tax proposals in Texas, VAT quotations in London, or 5% VAT estimates in Dubai, QuoteFlow adapts to your regional tax rules and currency standards automatically.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-medium text-[var(--color-ink)]">
            <div className="p-4 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-soft)]/60 text-center">
              <p className="text-lg mb-1">🇮🇳</p>
              <p className="font-semibold">India Edition</p>
              <p className="text-[11px] text-[var(--color-muted)]">Full CGST / SGST / IGST</p>
            </div>
            <div className="p-4 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-soft)]/60 text-center">
              <p className="text-lg mb-1">🇺🇸</p>
              <p className="font-semibold">United States</p>
              <p className="text-[11px] text-[var(--color-muted)]">State & County Sales Tax</p>
            </div>
            <div className="p-4 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-soft)]/60 text-center">
              <p className="text-lg mb-1">🇬🇧</p>
              <p className="font-semibold">United Kingdom</p>
              <p className="text-[11px] text-[var(--color-muted)]">HMRC Standard 20% VAT</p>
            </div>
            <div className="p-4 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-soft)]/60 text-center">
              <p className="text-lg mb-1">🇦🇪</p>
              <p className="font-semibold">UAE & Middle East</p>
              <p className="text-[11px] text-[var(--color-muted)]">Federal FTA 5% VAT</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="px-6 lg:px-8 py-20 bg-[var(--color-surface-dark)] text-[var(--color-on-dark)] border-t border-[var(--color-hairline)]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[var(--color-primary)]" />
            Join Thousands of Smart Businesses
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-[family-name:var(--font-cormorant)] text-balance">
            Stop losing proposals to the email void. Start closing deals with QuoteFlow.
          </h2>
          <p className="text-xs sm:text-base text-[var(--color-on-dark-soft)] max-w-xl mx-auto">
            Draft your first professional quotation in 2 minutes for free. No credit card required.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/#quote-maker"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
            >
              Launch Quote Maker
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[var(--radius-md)] bg-white/10 border border-white/20 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
            >
              View Pricing Plans
            </Link>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
