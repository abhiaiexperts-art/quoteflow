import Link from "next/link";
import { 
  FileText, 
  Sparkles, 
  Mail, 
  BarChart3, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Zap, 
  CheckCircle2,
  Receipt
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features — QuoteFlow",
  description: "Explore the features of QuoteFlow: AI quotation assistant, automated tax invoices, email follow-ups, client acceptance portal, and multi-tenant security.",
};

export default function FeaturesPage() {
  const features = [
    {
      icon: Sparkles,
      title: "Generative AI Quote Creator",
      subtitle: "Turn messy client notes into polished quotations in seconds",
      description:
        "Paste messy client emails, chat transcripts, or brief requirement bullet points. QuoteFlow's integrated Gemini AI extracts line items, recommends quantities and pricing structures, and polishes your quotation descriptions to enterprise grade.",
      bullets: [
        "One-click description generator per line item",
        "Full requirement text to structured quote item extraction",
        "AI wording polisher for customer notes and payment terms",
      ],
    },
    {
      icon: Receipt,
      title: "Full-Cycle Billing & Tax Invoicing",
      subtitle: "Convert approved quotes into compliant tax invoices with 1 click",
      description:
        "Close the loop between proposal and payment. Generate standalone tax invoices or convert accepted quotations instantaneously. Features automated GST (CGST/SGST, IGST) or VAT calculations, custom payment terms (Net 15, Net 30), and banking instructions right on client-facing documents.",
      bullets: [
        "1-click quote-to-invoice conversion with zero duplicate data entry",
        "Configurable payment terms, due date presets, and bank/UPI details",
        "Accounts receivable tracking with live payment statuses (Draft, Unpaid, Paid, Overdue)",
      ],
    },
    {
      icon: Mail,
      title: "Automated Email Follow-Ups",
      subtitle: "Never let proposals go cold or die from follow-up fatigue",
      description:
        "Over 60% of proposals close on the follow-up, yet most freelancers and founders forget to check in. QuoteFlow automatically schedules courteous, non-intrusive reminder emails that trigger on schedule until the client responds.",
      bullets: [
        "Configurable schedule (e.g. follow-up after 3 days)",
        "Auto-cancels reminders the moment a client views or accepts",
        "Resend email infrastructure with full delivery tracking",
      ],
    },
    {
      icon: FileText,
      title: "Client-Facing Acceptance Portal",
      subtitle: "Frictionless online quote review on any phone or desktop",
      description:
        "Give your clients an interactive link where they can view clean, branded quotations. No PDF downloads or account creations required. Clients can accept with one click or provide feedback.",
      bullets: [
        "Unguessable 32-byte secure view tokens",
        "Instant 'Viewed' tracking timestamp",
        "Integrated Accept & Decline actions with optional client notes",
      ],
    },
    {
      icon: ShieldCheck,
      title: "Enterprise Multi-Tenant Security",
      subtitle: "PostgreSQL Row Level Security (RLS) built-in",
      description:
        "Your financial quotations and customer database are completely isolated at the database level. Every single query is verified against user organizational memberships, ensuring zero cross-tenant data leaks.",
      bullets: [
        "Supabase PostgreSQL with robust RLS policies",
        "Clean separation between organizations and team roles",
        "Cloudflare Workers edge deployment with nodejs_compat",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      {/* Responsive Navigation */}
      <MarketingNavbar createQuoteHref="/#quote-maker" />

      {/* Hero */}
      <section className="px-6 lg:px-8 py-20 max-w-5xl mx-auto text-center">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--color-surface-card)] text-[var(--color-primary)] text-xs font-medium uppercase mb-4">
          Capabilities
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-[var(--color-ink)] tracking-tight">
          Everything you need to quote, send, and close deals
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto">
          Explore the modern features designed to save you hours every week and give your clients a premier experience.
        </p>

        {/* Feature Sections */}
        <div className="mt-20 space-y-16 text-left">
          {features.map((feat, index) => (
            <div
              key={feat.title}
              className={`flex flex-col md:flex-row items-center gap-10 p-8 sm:p-12 rounded-[var(--radius-lg)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1 space-y-4">
                <div className="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">
                  <feat.icon className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-[var(--color-ink)]">
                  {feat.title}
                </h2>
                <p className="text-sm font-semibold text-[var(--color-primary)]">
                  {feat.subtitle}
                </p>
                <p className="text-sm text-[var(--color-body)] leading-relaxed">
                  {feat.description}
                </p>
                <ul className="space-y-2 pt-2 text-sm text-[var(--color-ink)]">
                  {feat.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-full md:w-80 h-56 rounded-[var(--radius-md)] bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] flex items-center justify-center p-6 text-center">
                <div className="space-y-2">
                  <Zap className="w-8 h-8 mx-auto text-[var(--color-primary)]" />
                  <p className="text-xs font-semibold text-[var(--color-ink)] uppercase">
                    Built for Speed
                  </p>
                  <p className="text-xs text-[var(--color-muted)]">
                    Fast response, Cloudflare edge delivery, and instant client acceptance.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 p-10 rounded-2xl bg-[var(--color-primary)] text-white text-center shadow-lg">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-white">
            Start closing proposals faster today
          </h2>
          <p className="text-sm text-white/80 max-w-xl mx-auto mb-6">
            Create your free account in under 60 seconds and draft your first quotation with AI.
          </p>
          <Link
            href="/#quote-maker"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] text-[var(--color-primary)] text-sm font-semibold hover:bg-[var(--color-surface-soft)] transition-colors shadow-sm"
          >
            Create Your First Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <MarketingFooter />
    </div>
  );
}
