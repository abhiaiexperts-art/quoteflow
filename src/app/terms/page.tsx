import type { Metadata } from "next";
import Link from "next/link";
import { 
  FileCheck2, 
  Scale, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  CreditCard, 
  ShieldAlert, 
  ArrowRight,
  Mail
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";

export const metadata: Metadata = {
  title: "Terms and Conditions — QuoteFlow",
  description: "Read the QuoteFlow Terms of Service and Conditions of Use. Clear, transparent terms for businesses, agencies, and freelancers.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms and Conditions — QuoteFlow",
    description: "Read the QuoteFlow Terms of Service and Conditions of Use.",
    url: "https://quoteflow.com/terms",
    type: "website",
  },
};

export default function TermsAndConditionsPage() {
  const lastUpdated = "September 28, 2026";

  const sections = [
    { id: "acceptance", title: "1. Acceptance of Terms" },
    { id: "service-scope", title: "2. The QuoteFlow Platform" },
    { id: "user-accounts", title: "3. Account Security & Responsibilities" },
    { id: "commercial-independence", title: "4. Quotation Independence & Customer Contracts" },
    { id: "ai-disclaimer", title: "5. AI Assistance & Calculations Disclaimer" },
    { id: "acceptable-use", title: "6. Acceptable Use Policy" },
    { id: "billing", title: "7. Subscriptions, Payments & Cancellations" },
    { id: "intellectual-property", title: "8. Ownership & Intellectual Property" },
    { id: "liability", title: "9. Warranty Disclaimers & Limitation of Liability" },
    { id: "termination", title: "10. Termination & Data Portability" },
    { id: "governing-law", title: "11. Governing Law & Jurisdiction" },
    { id: "contact-legal", title: "12. Legal Contact Information" },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-body)] transition-colors">
      <MarketingNavbar createQuoteHref="/#quote-maker" />

      {/* Hero Header */}
      <section className="relative px-6 lg:px-8 pt-16 pb-12 border-b border-[var(--color-hairline)] bg-[var(--color-surface-soft)]/50">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-xs font-semibold text-[var(--color-primary)] mb-4 shadow-xs">
            <Scale className="w-3.5 h-3.5" />
            <span>Legal Agreement</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)] font-[family-name:var(--font-cormorant)] text-balance">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[var(--color-muted)] max-w-2xl leading-relaxed">
            Please read these terms carefully before creating quotations or delivering proposals through QuoteFlow. They establish your legal rights and expectations.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[var(--color-muted)]">
            <span className="flex items-center gap-1.5 font-medium text-[var(--color-body-strong)]">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Effective Date: {lastUpdated}
            </span>
            <span>•</span>
            <span>Standard Commercial SaaS Terms</span>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Table of Contents Sidebar */}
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
                <p className="text-xs text-[var(--color-muted)] mb-2 font-medium">Questions about these terms?</p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)] hover:underline"
                >
                  Contact Legal Support <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Legal Text Body */}
          <main className="lg:col-span-8 space-y-12 leading-relaxed text-sm sm:text-[15px]">
            {/* Highlights Card */}
            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
                <FileCheck2 className="w-4 h-4 text-[var(--color-primary)]" />
                <span>Plain-Language Highlights</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--color-body)] list-disc pl-5">
                <li><strong>You Own Your Content:</strong> Your client records, trade secrets, logos, line item descriptions, and financial quotes belong entirely to you.</li>
                <li><strong>Customer Contracts Are Yours:</strong> QuoteFlow is an enabling software platform. Any contract formed between you and your client is strictly between the two of you.</li>
                <li><strong>Review AI Recommendations:</strong> Our AI line item generator assists your workflow, but you have the final say on pricing and calculations.</li>
                <li><strong>No Lock-in:</strong> You may cancel paid subscriptions or export your proposal records at any time.</li>
              </ul>
            </div>

            {/* Section 1 */}
            <section id="acceptance" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                1. Acceptance of Terms
              </h2>
              <p>
                These Terms and Conditions (&ldquo;Terms&rdquo;) constitute a legally binding agreement between QuoteFlow Inc. (&ldquo;QuoteFlow&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) and the business entity or individual (&ldquo;User&rdquo;, &ldquo;you&rdquo;) who accesses, creates an account on, or uses the QuoteFlow platform, APIs, websites, and associated services (the &ldquo;Service&rdquo;).
              </p>
              <p>
                By clicking &ldquo;Create account&rdquo;, logging into QuoteFlow, or generating proposals using our platform, you confirm that you have the authority to bind yourself or your company to these Terms. If you do not agree with all provisions of these Terms, you must not use QuoteFlow.
              </p>
            </section>

            {/* Section 2 */}
            <section id="service-scope" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                2. The QuoteFlow Platform
              </h2>
              <p>
                QuoteFlow provides a software-as-a-service application that allows users to create professional commercial quotations, estimate pricing and margin structures, generate PDF proposals, deliver proposals via encrypted online client review links, track client viewing events, and schedule automated follow-up email notifications.
              </p>
              <p>
                We reserve the right to continuously improve, update, or modify features of the Service. We will give reasonable advance notice for any material modifications that adversely impact active paid subscription tiers.
              </p>
            </section>

            {/* Section 3 */}
            <section id="user-accounts" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                3. Account Security & Responsibilities
              </h2>
              <p>
                To utilize advanced features, export official proposals, or track customer interactions, you must register for an account. You agree to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                <li>Provide accurate, current, and complete organizational registration information.</li>
                <li>Maintain the confidentiality and security of your account credentials.</li>
                <li>Promptly notify QuoteFlow if you suspect any unauthorized access or breach of security.</li>
                <li>Remain responsible for all activities, proposals sent, and automated emails dispatched under your organizational account.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section id="commercial-independence" className="space-y-3 scroll-mt-24 p-6 rounded-2xl bg-[var(--color-surface-soft)]/60 border border-[var(--color-hairline)]">
              <h2 className="text-lg sm:text-xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)] flex items-center gap-2">
                <Scale className="w-5 h-5 text-[var(--color-primary)]" />
                4. Quotation Independence & Customer Contracts
              </h2>
              <p className="text-xs sm:text-sm">
                <strong>Crucial Legal Clarification:</strong> QuoteFlow acts strictly as a neutral technology provider. When you send a quotation to a customer and the customer accepts, declines, or negotiates through the online portal, you are entering into a commercial relationship directly with your client.
              </p>
              <p className="text-xs sm:text-sm">
                QuoteFlow is <strong>not</strong> a party to any contract, scope of work, warranty, or financial transaction agreed upon between you and your clients. We disclaim all liability regarding the performance, quality, delivery, non-payment, dispute, or default arising out of any quotation prepared using QuoteFlow.
              </p>
            </section>

            {/* Section 5 */}
            <section id="ai-disclaimer" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                5. AI Assistance & Calculations Disclaimer
              </h2>
              <p>
                QuoteFlow integrates generative AI tools and automated math calculations (including regional GST, VAT, and sales tax models). While we strive for extreme computational precision and helpful AI line item drafting:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                <li>AI line items, scopes, and estimate suggestions are advisory in nature.</li>
                <li>You are solely responsible for reviewing and verifying the accuracy of all tax percentages, discount rates, currency conversions, line items, and terms before transmitting quotes to clients.</li>
                <li>QuoteFlow is not liable for typographical errors, omitted line items, miscalculated tax classifications, or revenue discrepancies resulting from unverified estimates.</li>
              </ul>
            </section>

            {/* Section 6 */}
            <section id="acceptable-use" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                6. Acceptable Use Policy
              </h2>
              <p>
                You agree not to misuse QuoteFlow or help anyone else do so. Prohibited conduct includes, but is not limited to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                <li>Sending unsolicited bulk commercial email (spam) or configuring aggressive automated follow-up sequences intended to harass recipients.</li>
                <li>Creating fraudulent quotes, deceptive invoices, phishing links, or impersonating other businesses or brands.</li>
                <li>Attempting to bypass security barriers, reverse-engineer database schemas, or disrupt server infrastructure.</li>
                <li>Uploading content that contains viruses, trojans, ransomware, or unlawful intellectual property.</li>
              </ul>
            </section>

            {/* Section 7 */}
            <section id="billing" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                7. Subscriptions, Payments & Cancellations
              </h2>
              <div className="space-y-2 text-xs sm:text-sm">
                <p>
                  <strong>Free Tier:</strong> QuoteFlow offers a Starter plan that enables quotation creation and testing with specified monthly limits.
                </p>
                <p>
                  <strong>Paid Subscriptions:</strong> Paid plans are billed in advance on a recurring monthly or annual basis. Fees are non-refundable except where required by statutory consumer law.
                </p>
                <p>
                  <strong>Cancellation:</strong> You can cancel your subscription at any time through your dashboard. Cancellation takes effect at the conclusion of your current paid billing period, and your account will transition to the free tier without loss of existing quotation archives.
                </p>
              </div>
            </section>

            {/* Section 8 */}
            <section id="intellectual-property" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                8. Ownership & Intellectual Property
              </h2>
              <p>
                <strong>Your Content:</strong> You retain all right, title, and interest (including all intellectual property rights) in the text, logos, customer lists, and pricing data you upload or generate. You grant QuoteFlow a limited, worldwide license to host, display, and process your content solely to provide the Service to you.
              </p>
              <p>
                <strong>QuoteFlow IP:</strong> QuoteFlow, our branding, website designs, component libraries, algorithms, and software code are the proprietary intellectual property of QuoteFlow Inc. and are protected by international copyright, trademark, and trade secret laws.
              </p>
            </section>

            {/* Section 9 */}
            <section id="liability" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                9. Warranty Disclaimers & Limitation of Liability
              </h2>
              <p className="uppercase text-xs font-semibold text-[var(--color-muted)] tracking-wider">
                Disclaimer of Warranties
              </p>
              <p className="text-xs sm:text-sm">
                The service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranty of any kind, either express or implied, including warranties of merchantability, fitness for a particular purpose, or non-infringement.
              </p>
              <p className="uppercase text-xs font-semibold text-[var(--color-muted)] tracking-wider pt-2">
                Limitation of Liability
              </p>
              <p className="text-xs sm:text-sm">
                To the fullest extent permitted by applicable law, in no event shall QuoteFlow, its founders, directors, employees, or contractors be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, lost revenue, or business interruption, arising out of your use of or inability to use the Service. In no event shall QuoteFlow’s total aggregate liability exceed the total amount paid by you to QuoteFlow during the twelve (12) months preceding the claim.
              </p>
            </section>

            {/* Section 10 */}
            <section id="termination" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                10. Termination & Data Portability
              </h2>
              <p>
                Either party may terminate this agreement at any time. Upon termination, your right to use the Service ceases immediately. You may request an export of your quotation records and client contact histories prior to account closure. We reserve the right to suspend or terminate accounts that violate our Acceptable Use Policy.
              </p>
            </section>

            {/* Section 11 */}
            <section id="governing-law" className="space-y-3 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                11. Governing Law & Jurisdiction
              </h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the State of Delaware, United States, without regard to conflict of law principles. Any legal disputes arising under these Terms shall be resolved exclusively through binding arbitration or the appropriate state/federal courts.
              </p>
            </section>

            {/* Section 12 */}
            <section id="contact-legal" className="space-y-4 scroll-mt-24 p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-[var(--color-primary)]" />
                <h2 className="text-lg sm:text-xl font-bold text-[var(--color-ink)] font-[family-name:var(--font-cormorant)]">
                  12. Legal Contact Information
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[var(--color-body)]">
                For questions regarding these Terms and Conditions or legal notices, please reach out to our legal department:
              </p>
              <div className="text-xs sm:text-sm space-y-1 text-[var(--color-body-strong)] font-medium">
                <p><strong>QuoteFlow Inc. — Legal & Compliance Affairs</strong></p>
                <p>Email: <a href="mailto:legal@quoteflow.com" className="text-[var(--color-primary)] hover:underline">legal@quoteflow.com</a></p>
                <p>Support Inquiries: <a href="mailto:support@quoteflow.com" className="text-[var(--color-primary)] hover:underline">support@quoteflow.com</a></p>
              </div>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-primary)] text-white text-xs font-semibold hover:bg-[var(--color-primary-hover)] transition-colors"
                >
                  Contact QuoteFlow Team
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
