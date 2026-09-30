import type { Metadata } from "next";
import Link from "next/link";
import { 
  ShieldCheck, 
  Lock, 
  Eye, 
  FileText, 
  Database, 
  Server, 
  Mail, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  ArrowRight
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";

export const metadata: Metadata = {
  title: "Privacy Policy — QuoteFlow",
  description: "Learn how QuoteFlow protects your business data, customer quotations, and personal information. Transparent, GDPR & CCPA compliant privacy practices.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy — QuoteFlow",
    description: "Learn how QuoteFlow protects your business data, customer quotations, and personal information.",
    url: "https://quoteflow.com/privacy",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "September 28, 2026";

  const sections = [
    { id: "overview", title: "1. Overview & Commitment" },
    { id: "information-collected", title: "2. Information We Collect" },
    { id: "how-we-use", title: "3. How We Use Information" },
    { id: "ai-privacy", title: "4. AI & Proposal Data Confidentiality" },
    { id: "security", title: "5. Security & Multi-Tenant Isolation" },
    { id: "third-parties", title: "6. Third-Party Service Providers" },
    { id: "retention", title: "7. Data Retention & Deletion" },
    { id: "user-rights", title: "8. Your Privacy Rights (GDPR / CCPA)" },
    { id: "cookies", title: "9. Cookies & Tracking" },
    { id: "contact", title: "10. Contact Our Privacy Team" },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-body)] transition-colors">
      <MarketingNavbar createQuoteHref="/#quote-maker" />

      {/* Hero Header */}
      <section className="relative px-6 lg:px-8 pt-16 pb-12 border-b border-[var(--color-hairline)] bg-[var(--color-surface-soft)]/50">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-xs font-semibold text-[var(--color-primary)] mb-4 shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Trust & Data Protection</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)] font-[family-name:var(--font-cormorant)] text-balance">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[var(--color-muted)] max-w-2xl leading-relaxed">
            Your trust is our cornerstone. We are committed to transparent, principled data stewardship. Here is exactly how QuoteFlow collects, uses, protects, and respects your business data.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[var(--color-muted)]">
            <span className="flex items-center gap-1.5 font-medium text-[var(--color-body-strong)]">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Effective Date: {lastUpdated}
            </span>
            <span>•</span>
            <span>Version 2.4</span>
            <span>•</span>
            <span>Applies to QuoteFlow Web & Cloud API</span>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Quick Table of Contents Sidebar */}
          <aside className="lg:col-span-4 hidden lg:block">
            <div className="sticky top-24 p-5 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                Contents
              </p>
              <nav className="flex flex-col space-y-1.5 text-xs text-[var(--color-muted)]">
                {sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="hover:text-[var(--color-primary)] transition-colors py-1 hover:translate-x-1 duration-150"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>

              <div className="pt-4 border-t border-[var(--color-hairline)]">
                <p className="text-xs text-[var(--color-muted)] mb-2 font-medium">Need privacy assistance?</p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)] hover:underline"
                >
                  Contact Data Privacy Officer <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Legal Text Body */}
          <main className="lg:col-span-8 space-y-12 leading-relaxed text-sm sm:text-[15px]">
            {/* Summary Box */}
            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Executive Summary at a Glance</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--color-body)] list-disc pl-5">
                <li><strong>No Advertising Sale:</strong> We never sell your personal or financial data to data brokers or advertisers.</li>
                <li><strong>Isolated Storage:</strong> All customer data is shielded by PostgreSQL Row Level Security (RLS).</li>
                <li><strong>Strict AI Isolation:</strong> Prompts sent to our generative AI line item assistant are not used to train public foundational models.</li>
                <li><strong>Full Portability:</strong> You can export or delete your quotations and account at any time.</li>
              </ul>
            </div>

            {/* Section 1 */}
            <section id="overview" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                1. Overview & Commitment
              </h2>
              <p>
                QuoteFlow (&ldquo;QuoteFlow&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) provides commercial quotation authoring, proposal delivery, client acceptance, and automated follow-up software. This Privacy Policy describes how we collect, store, handle, and safeguard personal and commercial information when you interact with our websites, software applications, APIs, and client-facing quote portals (collectively, the &ldquo;Service&rdquo;).
              </p>
              <p>
                By accessing or using QuoteFlow, you acknowledge that you have read and understood the practices described in this policy. If you do not agree with our practices, please discontinue use of our Service.
              </p>
            </section>

            {/* Section 2 */}
            <section id="information-collected" className="space-y-4 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                2. Information We Collect
              </h2>
              <p>We collect information in three primary ways: information you provide, information generated during quotation workflows, and technical telemetry collected automatically.</p>

              <div className="space-y-3">
                <h3 className="text-base font-semibold text-[var(--color-ink)] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[var(--color-primary)]" />
                  A. Account & Profile Information
                </h3>
                <p className="text-xs sm:text-sm text-[var(--color-body)]">
                  When you register for QuoteFlow, we collect your name, business name, work email address, encrypted login credentials, company logo, tax identification numbers (e.g. GSTIN, VAT ID), billing address, and default payment terms.
                </p>

                <h3 className="text-base font-semibold text-[var(--color-ink)] flex items-center gap-2 pt-2">
                  <Database className="w-4 h-4 text-[var(--color-primary)]" />
                  B. Quotation & Customer Recipient Data
                </h3>
                <p className="text-xs sm:text-sm text-[var(--color-body)]">
                  To compose and deliver quotations, you enter line item descriptions, pricing, quantities, discounts, and customer contact information (recipient name, company, email, phone number, and physical billing address). This information is processed exclusively to deliver the proposal services on your behalf.
                </p>

                <h3 className="text-base font-semibold text-[var(--color-ink)] flex items-center gap-2 pt-2">
                  <Eye className="w-4 h-4 text-[var(--color-primary)]" />
                  C. Quotation Telemetry & Recipient Interactions
                </h3>
                <p className="text-xs sm:text-sm text-[var(--color-body)]">
                  When a client views or signs an online quotation via their unique view token, QuoteFlow logs the interaction timestamp, approximate geographic location by IP address, user-agent device type, and client accept/decline responses. This telemetry enables quote tracking and triggers follow-up automation rules.
                </p>

                <h3 className="text-base font-semibold text-[var(--color-ink)] flex items-center gap-2 pt-2">
                  <Server className="w-4 h-4 text-[var(--color-primary)]" />
                  D. Device and Diagnostic Logs
                </h3>
                <p className="text-xs sm:text-sm text-[var(--color-body)]">
                  Like most cloud services, our edge routers automatically log system performance data, standard HTTP headers, IP addresses, referrers, error codes, and browser versions for DDoS mitigation and performance optimization.
                </p>
              </div>
            </section>

            {/* Section 3 */}
            <section id="how-we-use" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                3. How We Use Information
              </h2>
              <p>We process your data strictly for legitimate operational purposes:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                <li>Providing the quotation editor, PDF rendering engine, and proposal delivery tools.</li>
                <li>Executing automated polite follow-up emails according to the timeline you define.</li>
                <li>Displaying real-time proposal status (Drafted, Sent, Viewed, Accepted, Declined).</li>
                <li>Authenticating user sessions and enforcing multi-factor security rules.</li>
                <li>Providing prompt customer care and technical troubleshooting.</li>
                <li>Billing paid plan subscriptions and verifying tax rates.</li>
                <li>Detecting fraudulent activity, abuse, unauthorized access, and spam generation.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section id="ai-privacy" className="space-y-4 scroll-mt-24 p-6 rounded-2xl bg-[var(--color-surface-soft)]/60 border border-[var(--color-hairline)]">
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-[var(--color-primary)]" />
                <h2 className="text-lg sm:text-xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                  4. AI & Proposal Data Confidentiality
                </h2>
              </div>
              <p className="text-xs sm:text-sm">
                QuoteFlow features generative AI capabilities (powered by Google Gemini models) that help users extract line items from rough client notes, write persuasive scope descriptions, and refine pricing terms.
              </p>
              <div className="space-y-2 text-xs sm:text-sm">
                <p className="font-semibold text-[var(--color-ink)]">Our Core AI Privacy Safeguards:</p>
                <ul className="list-disc pl-5 space-y-1 text-[var(--color-body)]">
                  <li><strong>Zero Foundation Model Training:</strong> Your quote contents, client negotiations, and confidential pricing are never used to train public LLM models.</li>
                  <li><strong>Ephemerality:</strong> AI prompts are processed in transient memory to generate line items and are not retained for external data mining.</li>
                  <li><strong>Human Control:</strong> AI never sends proposals or alters quotes without your explicit review and confirmation.</li>
                </ul>
              </div>
            </section>

            {/* Section 5 */}
            <section id="security" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                5. Security & Multi-Tenant Isolation
              </h2>
              <p>
                We implement industry standard physical, organizational, and technological controls to prevent unauthorized access, alteration, or disclosure of your records.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                <li><strong>PostgreSQL Row Level Security (RLS):</strong> Every database table enforces cryptographic tenancy policies. Queries are strictly scoped to verified user tokens.</li>
                <li><strong>Encryption in Transit & at Rest:</strong> All data transmitted between your browser and our edge servers uses TLS 1.3 encryption. At rest, data is encrypted using AES-256.</li>
                <li><strong>Cryptographically Secure View Tokens:</strong> Client quote viewing URLs use high-entropy 32-byte nonces that cannot be enumerated by third parties.</li>
              </ul>
            </section>

            {/* Section 6 */}
            <section id="third-parties" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                6. Third-Party Service Providers
              </h2>
              <p>
                We partner with select, audited third-party service providers (&ldquo;sub-processors&rdquo;) who meet strict data security standards:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)]">
                  <p className="font-semibold text-xs text-[var(--color-ink)]">Supabase</p>
                  <p className="text-[11px] text-[var(--color-muted)] mt-1">Managed PostgreSQL database hosting, authentication & encrypted storage.</p>
                </div>
                <div className="p-3 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)]">
                  <p className="font-semibold text-xs text-[var(--color-ink)]">Cloudflare</p>
                  <p className="text-[11px] text-[var(--color-muted)] mt-1">Global edge content distribution, DDoS mitigation & DNS routing.</p>
                </div>
                <div className="p-3 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)]">
                  <p className="font-semibold text-xs text-[var(--color-ink)]">Resend</p>
                  <p className="text-[11px] text-[var(--color-muted)] mt-1">Transactional email delivery for proposals and automated follow-ups.</p>
                </div>
              </div>
            </section>

            {/* Section 7 */}
            <section id="retention" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                7. Data Retention & Deletion
              </h2>
              <p>
                We retain your account information and quotation history for as long as your account remains active or as required to meet legal, tax, and auditing obligations. If you choose to close your account, you can request full erasure of your organization records, customer lists, and past proposals by contacting our support team or navigating to your Organization Settings.
              </p>
            </section>

            {/* Section 8 */}
            <section id="user-rights" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                8. Your Privacy Rights (GDPR & CCPA/CPRA)
              </h2>
              <p>
                Depending on your location, you hold significant statutory rights regarding your personal information, including:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                <li><strong>Right of Access:</strong> Request a copy of the personal data we hold about you.</li>
                <li><strong>Right to Rectification:</strong> Request correction of inaccurate or incomplete records.</li>
                <li><strong>Right to Erasure (&ldquo;Right to be Forgotten&rdquo;):</strong> Request full deletion of your personal data.</li>
                <li><strong>Right to Data Portability:</strong> Export your customer and quotation records in machine-readable JSON/CSV formats.</li>
                <li><strong>Right to Object & Restrict:</strong> Object to processing of data where applicable.</li>
                <li><strong>Non-Discrimination:</strong> We will never discriminate against you, alter service tiers, or deny functionality for exercising your legal privacy rights.</li>
              </ul>
            </section>

            {/* Section 9 */}
            <section id="cookies" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                9. Cookies & Local Storage
              </h2>
              <p>
                QuoteFlow uses essential cookies and browser local storage strictly necessary for authentication tokens, active session persistence, and dark/light color theme preferences. We do not use third-party behavioral advertising cookies or cross-site tracking pixels.
              </p>
            </section>

            {/* Section 10 */}
            <section id="contact" className="space-y-4 scroll-mt-24 p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-[var(--color-primary)]" />
                <h2 className="text-lg sm:text-xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                  10. Contact Our Privacy Team
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[var(--color-body)]">
                If you have questions, feedback, or requests regarding this Privacy Policy or your personal data, please reach out to our dedicated privacy contact:
              </p>
              <div className="text-xs sm:text-sm space-y-1 text-[var(--color-body-strong)] font-medium">
                <p><strong>QuoteFlow Inc. — Data Protection Office</strong></p>
                <p>Email: <a href="mailto:privacy@quoteflow.com" className="text-[var(--color-primary)] hover:underline">privacy@quoteflow.com</a></p>
                <p>Support Inquiries: <a href="mailto:support@quoteflow.com" className="text-[var(--color-primary)] hover:underline">support@quoteflow.com</a></p>
                <p>Response Time: Within 24-48 business hours</p>
              </div>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-primary)] text-white text-xs font-semibold hover:bg-[var(--color-primary-hover)] transition-colors"
                >
                  Visit Contact Page
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </section>
          </main>
        </div>
      </div>

      <MarketingFooter />
    </div>
  );
}
