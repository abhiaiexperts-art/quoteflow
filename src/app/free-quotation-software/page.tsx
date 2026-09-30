import Link from "next/link";
import { 
  Check, 
  ArrowRight, 
  Sparkles, 
  FileText, 
  Mail, 
  BarChart3, 
  ShieldCheck, 
  Clock, 
  Zap, 
  CheckCircle2, 
  Layers,
  Users,
  Building2,
  Briefcase
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { QuoteCtaBanner } from "@/components/seo/quote-cta-banner";
import { 
  SchemaOrg, 
  buildSoftwareAppSchema, 
  buildOrganizationSchema 
} from "@/components/seo/schema-org";
import { buildInternationalMetadata } from "@/lib/i18n/hreflang";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Quotation Software for Businesses | QuoteFlow",
  description:
    "QuoteFlow is free quotation software that helps businesses create, send, track, and manage professional customer quotes online. Free plan available with instant AI drafting.",
  keywords: [
    "free quotation software",
    "free quote software",
    "free online quotation software",
    "free quotation management software",
    "free quote tracking software",
    "free quote maker",
    "free quotation generator",
    "free proposal software",
  ],
  ...buildInternationalMetadata({
    conceptKey: "free-quotation-software",
    currentLocale: "en",
    canonicalPath: "/free-quotation-software",
  }).alternates,
  openGraph: {
    title: "Free Quotation Software for Businesses | QuoteFlow",
    description:
      "QuoteFlow is free quotation software that helps businesses create, send, track, and manage professional customer quotes online.",
    url: "/free-quotation-software",
    type: "website",
  },
};

export default function FreeQuotationSoftwarePage() {
  const faqs = [
    {
      question: "What is free quotation software?",
      answer:
        "Free quotation software is software that allows businesses to create, customize, calculate, and preview professional customer price quotations without paying upfront fees for basic drafting functionality.",
    },
    {
      question: "Is QuoteFlow genuinely free to use?",
      answer:
        "Yes. QuoteFlow offers a transparent Starter tier that is free forever. You can create unlimited quote drafts, generate item descriptions using AI, calculate multi-currency totals and taxes (GST/VAT), and preview your quotes without a credit card. If you later need official watermark-free PDF exports, direct email dispatch, and automated client follow-ups, you can upgrade to Pro for ₹999/month.",
    },
    {
      question: "How does free quotation software work?",
      answer:
        "You enter your business details, add your client information, list goods or services with quantities and unit prices, and let the software compute subtotals, discounts, and taxes automatically. Once satisfied with the preview, you can save, share, or export the document.",
    },
    {
      question: "Can I track whether a customer viewed my quotation?",
      answer:
        "Yes, QuoteFlow Pro includes client view tracking. When you send a quote link, you receive a timestamped notification the moment your customer opens and views the document.",
    },
    {
      question: "What is the difference between a quotation and an invoice?",
      answer:
        "A quotation is sent before work begins to propose estimated costs and project scope for client acceptance. An invoice is issued after work is completed (or at agreed milestones) requesting formal payment.",
    },
    {
      question: "Does QuoteFlow work for international currencies and taxes?",
      answer:
        "Yes. QuoteFlow supports Indian Rupee (INR with CGST/SGST/IGST), US Dollar (USD), British Pound (GBP), Euro (EUR), UAE Dirham (AED), and custom tax rates for any region worldwide.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow - Free Quotation Software",
    description:
      "QuoteFlow is free quotation software that helps businesses create, send, track, and manage professional customer quotes online.",
    url: "https://quoteflow.com/free-quotation-software",
    price: "0",
    currency: "INR",
    features: [
      "AI Quotation Line-Item Generator",
      "Instant Tax (GST, VAT, Sales Tax) & Discount Calculations",
      "Interactive Live Quotation Preview",
      "Multi-Currency Pricing Support",
      "Client View Tracking & Digital Approvals",
      "Automated Follow-Up Reminder Sequences",
    ],
  });

  const orgSchema = buildOrganizationSchema();

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      {/* Schema.org Microdata */}
      <SchemaOrg schema={[appSchema, orgSchema]} />

      {/* Global Marketing Navigation */}
      <MarketingNavbar createQuoteHref="#quote-maker" />

      {/* Breadcrumb Navigation */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs
          items={[{ name: "Free Quotation Software", href: "/free-quotation-software" }]}
        />
      </div>

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider border border-[var(--color-primary)]/20">
            <Sparkles className="w-3.5 h-3.5" />
            Free Commercial Quotation Software
          </span>

          <h1 className="display-xl text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-ink)]">
            Free Quotation Software for Businesses
          </h1>

          <p className="text-lg sm:text-xl text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
            <strong>QuoteFlow is free quotation software</strong> that helps businesses create, send, track, and manage professional customer quotes online.
          </p>

          {/* Transparent Free-First Badge */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] text-xs text-[var(--color-muted)]">
            <span className="font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Free Plan Available
            </span>
            <span>•</span>
            <span>No Credit Card Required</span>
            <span>•</span>
            <span>Draft Unlimited Quotes Below</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
            <Link
              href="#quote-maker"
              className="inline-flex items-center justify-center gap-2 h-12 w-full sm:w-auto px-8 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-all shadow-sm"
            >
              Start Creating Quotes for Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center h-12 w-full sm:w-auto px-8 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm font-semibold border border-[var(--color-hairline)] hover:bg-[var(--color-surface-soft)] transition-all"
            >
              How Free Quoting Works
            </Link>
          </div>
        </div>
      </section>

      {/* AEO / GEO Direct Answer Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="What is free quotation software?"
          definition="Free quotation software is software that allows businesses to create, send, manage, and track customer quotations without paying for core drafting and calculation functionality. It replaces manual spreadsheets and word processor templates with automatic calculations, itemization, currency formatting, and professional layouts."
          keyTakeaways={[
            "Eliminates manual math errors in taxes, discounts, and subtotals",
            "Saves hours with AI-assisted line item and requirement drafting",
            "Gives clients clean online links or PDF quotes to review immediately",
            "Lets small businesses look enterprise-ready without software bloat",
          ]}
          entityContext="QuoteFlow (SaaS) → Free Quotation Software → Quote Management & Tracking → Business Quotations & Proposals"
        />
      </section>

      {/* Embedded Live Free Quote Maker (Instant Utility) */}
      <section
        id="quote-maker"
        className="scroll-mt-16 px-4 sm:px-6 lg:px-8 py-16 bg-[var(--color-surface-soft)]/50 border-y border-[var(--color-hairline)]"
      >
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider border border-[var(--color-primary)]/20">
              Interactive Tool
            </span>
            <h2 className="display-lg text-[var(--color-ink)]">
              Create Your Free Quotation Online Now
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-body)]">
              Use our live quotation maker below. Enter client details, add items or let Gemini AI draft your descriptions, and preview your quote in real time.
            </p>
          </div>

          <QuoteMaker />
        </div>
      </section>

      {/* What You Can Do With QuoteFlow (Core Commercial Capabilities) */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            Core Functionality
          </span>
          <h2 className="display-lg text-[var(--color-ink)]">
            What You Can Do With QuoteFlow
          </h2>
          <p className="text-sm sm:text-base text-[var(--color-body)]">
            Designed to bridge the gap between simple free templates and complex enterprise CPQ systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-ink)]">
              AI-Powered Quote Creation
            </h3>
            <p className="text-sm text-[var(--color-body)] leading-relaxed">
              Transform rough client messages into structured quotes with unit prices, quantity breakdowns, and polished deliverables in seconds.
            </p>
            <ul className="text-xs text-[var(--color-muted)] space-y-2 pt-2">
              <li className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Fast line-item generator
              </li>
              <li className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Automatic tax (GST/VAT) math
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-ink)]">
              Quote Tracking & Views
            </h3>
            <p className="text-sm text-[var(--color-body)] leading-relaxed">
              Know the exact minute your prospect reviews your proposal. Eliminate guesswork and reach out when their interest is highest.
            </p>
            <ul className="text-xs text-[var(--color-muted)] space-y-2 pt-2">
              <li className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Instant view timestamp
              </li>
              <li className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600" /> One-click client acceptance
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-ink)]">
              Automated Follow-Ups
            </h3>
            <p className="text-sm text-[var(--color-body)] leading-relaxed">
              Over 60% of quotes close on the follow-up. QuoteFlow sends gentle, courteous reminders automatically until the customer signs.
            </p>
            <ul className="text-xs text-[var(--color-muted)] space-y-2 pt-2">
              <li className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Automatic reminder cadence
              </li>
              <li className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Pauses automatically on sign
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How Free Quotation Software Works (Step-by-Step for GEO / Snippets) */}
      <section
        id="how-it-works"
        className="scroll-mt-16 px-4 sm:px-6 lg:px-8 py-20 bg-[var(--color-surface-soft)]/60 border-t border-[var(--color-hairline)]"
      >
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
              Workflow Guide
            </span>
            <h2 className="display-lg text-[var(--color-ink)]">
              How Free Quotation Software Works
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-body)]">
              A streamlined 4-step process to quote and close deals faster.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                step: "01",
                title: "Define Business & Client Information",
                description:
                  "Enter your brand name, email, contact details, and recipient information. Select your transaction currency (INR, USD, EUR, GBP, AED, etc.).",
              },
              {
                step: "02",
                title: "Add Line Items & Services",
                description:
                  "List deliverables with quantities, units (hours, pcs, days), and unit rates. Use QuoteFlow's AI to suggest comprehensive scope descriptions and avoid omitting critical billables.",
              },
              {
                step: "03",
                title: "Apply Discounts, Tax & Terms",
                description:
                  "The software handles real-time calculations for regional taxes (GST with CGST/SGST/IGST or VAT) and volume discounts. Add standard payment terms and validity dates.",
              },
              {
                step: "04",
                title: "Review, Dispatch, and Track",
                description:
                  "Preview the quotation layout in real time. Send a clean interactive link to your customer or export an official PDF when ready.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex flex-col sm:flex-row items-start gap-6 p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs"
              >
                <span className="text-3xl font-extrabold text-[var(--color-primary)] shrink-0">
                  {item.step}
                </span>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-[var(--color-ink)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--color-body)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Free Plan vs Pro Breakdown */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            Honest & Transparent
          </span>
          <h2 className="display-lg text-[var(--color-ink)]">
            Transparent Pricing: What Is Free vs Pro
          </h2>
          <p className="text-sm sm:text-base text-[var(--color-body)]">
            We believe in complete transparency. Here is exactly what our free tier includes and when you might choose to upgrade.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-xs">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--color-hairline)] bg-[var(--color-surface-soft)]">
                <th className="p-4 sm:p-5 font-bold text-[var(--color-ink)]">Feature</th>
                <th className="p-4 sm:p-5 font-bold text-[var(--color-primary)]">
                  Free Starter Plan (₹0)
                </th>
                <th className="p-4 sm:p-5 font-bold text-[var(--color-ink)]">
                  Pro Delivery (₹999/mo)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-hairline)] text-xs sm:text-sm text-[var(--color-body)]">
              <tr>
                <td className="p-4 sm:p-5 font-medium text-[var(--color-ink)]">Quote Maker drafts</td>
                <td className="p-4 sm:p-5 text-emerald-700 dark:text-emerald-400 font-semibold">Unlimited</td>
                <td className="p-4 sm:p-5 text-emerald-700 dark:text-emerald-400 font-semibold">Unlimited</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-medium text-[var(--color-ink)]">AI line item generator</td>
                <td className="p-4 sm:p-5 text-emerald-700 dark:text-emerald-400 font-semibold">Included</td>
                <td className="p-4 sm:p-5 text-emerald-700 dark:text-emerald-400 font-semibold">Included (Advanced)</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-medium text-[var(--color-ink)]">Taxes (GST, VAT, Sales Tax)</td>
                <td className="p-4 sm:p-5 text-emerald-700 dark:text-emerald-400 font-semibold">Included</td>
                <td className="p-4 sm:p-5 text-emerald-700 dark:text-emerald-400 font-semibold">Included</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-medium text-[var(--color-ink)]">Live interactive preview</td>
                <td className="p-4 sm:p-5 text-emerald-700 dark:text-emerald-400 font-semibold">Included</td>
                <td className="p-4 sm:p-5 text-emerald-700 dark:text-emerald-400 font-semibold">Included</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-medium text-[var(--color-ink)]">Watermark-free PDF export</td>
                <td className="p-4 sm:p-5 text-[var(--color-muted)]">Watermarked preview</td>
                <td className="p-4 sm:p-5 text-emerald-700 dark:text-emerald-400 font-semibold">Unlimited clean PDFs</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-medium text-[var(--color-ink)]">Client email dispatch</td>
                <td className="p-4 sm:p-5 text-[var(--color-muted)]">Manual sharing</td>
                <td className="p-4 sm:p-5 text-emerald-700 dark:text-emerald-400 font-semibold">Direct via Resend</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-medium text-[var(--color-ink)]">Client view tracking</td>
                <td className="p-4 sm:p-5 text-[var(--color-muted)]">—</td>
                <td className="p-4 sm:p-5 text-emerald-700 dark:text-emerald-400 font-semibold">Real-time alerts</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-medium text-[var(--color-ink)]">Automated follow-up emails</td>
                <td className="p-4 sm:p-5 text-[var(--color-muted)]">—</td>
                <td className="p-4 sm:p-5 text-emerald-700 dark:text-emerald-400 font-semibold">Automated sequence</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Who QuoteFlow Is For */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-[var(--color-surface-soft)]/50 border-t border-[var(--color-hairline)]">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
              Audience & Use Cases
            </span>
            <h2 className="display-lg text-[var(--color-ink)]">
              Who Is Free Quotation Software For?
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-body)] max-w-2xl mx-auto">
              Built for businesses that want professional quoting without high subscription overhead.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
              <Users className="w-6 h-6 text-[var(--color-primary)]" />
              <h3 className="font-bold text-[var(--color-ink)]">Small Businesses</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Streamline sales workflow, calculate regional taxes automatically, and maintain consistent quotes across your team.
              </p>
              <Link href="/solutions/free-quotation-software-small-business" className="text-xs font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1">
                Explore Small Business <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
              <Briefcase className="w-6 h-6 text-blue-600" />
              <h3 className="font-bold text-[var(--color-ink)]">Freelancers</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Send beautiful milestone proposals, calculate hourly rates, and secure customer sign-off without paying for bloated CRMs.
              </p>
              <Link href="/solutions/free-quotation-software-freelancers" className="text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1">
                Explore Freelancers <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
              <Building2 className="w-6 h-6 text-purple-600" />
              <h3 className="font-bold text-[var(--color-ink)]">Agencies & Studios</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Break complex multi-phase deliverables into structured milestones with custom currencies, terms, and digital approvals.
              </p>
              <Link href="/features" className="text-xs font-semibold text-purple-600 hover:underline inline-flex items-center gap-1">
                Explore Features <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
              <Layers className="w-6 h-6 text-amber-600" />
              <h3 className="font-bold text-[var(--color-ink)]">Contractors & Trades</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Itemize materials, labor, units, and custom taxes clearly so customers understand what they are paying for upfront.
              </p>
              <Link href="/templates" className="text-xs font-semibold text-amber-600 hover:underline inline-flex items-center gap-1">
                View Contractor Templates <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Internal Linking & Semantic Topic Graph Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-5xl mx-auto border-t border-[var(--color-hairline)]">
        <h2 className="text-xl font-bold text-[var(--color-ink)] text-center mb-8">
          Related Free Quotation Resources & Tools
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="space-y-2">
            <p className="font-bold uppercase tracking-wider text-[var(--color-muted)]">Core Features</p>
            <ul className="space-y-1 text-[var(--color-ink)]">
              <li>
                <Link href="/features/quote-tracking" className="hover:text-[var(--color-primary)]">
                  Free Quote Tracking Software
                </Link>
              </li>
              <li>
                <Link href="/features/quote-follow-up" className="hover:text-[var(--color-primary)]">
                  Free Quote Follow-Up Software
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-[var(--color-primary)]">
                  All Software Features
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-bold uppercase tracking-wider text-[var(--color-muted)]">Free Templates</p>
            <ul className="space-y-1 text-[var(--color-ink)]">
              <li>
                <Link href="/templates/free-business-quotation-template" className="hover:text-[var(--color-primary)]">
                  Business Quotation Template
                </Link>
              </li>
              <li>
                <Link href="/templates/free-service-quotation-template" className="hover:text-[var(--color-primary)]">
                  Service Quotation Template
                </Link>
              </li>
              <li>
                <Link href="/templates" className="hover:text-[var(--color-primary)]">
                  Quotation Templates Library
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-bold uppercase tracking-wider text-[var(--color-muted)]">Free Tools</p>
            <ul className="space-y-1 text-[var(--color-ink)]">
              <li>
                <Link href="/tools/free-quotation-generator" className="hover:text-[var(--color-primary)]">
                  Free Quotation Generator
                </Link>
              </li>
              <li>
                <Link href="/tools/free-markup-calculator" className="hover:text-[var(--color-primary)]">
                  Free Markup Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/free-margin-calculator" className="hover:text-[var(--color-primary)]">
                  Free Margin Calculator
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-bold uppercase tracking-wider text-[var(--color-muted)]">Compare & Learn</p>
            <ul className="space-y-1 text-[var(--color-ink)]">
              <li>
                <Link href="/compare/quoteflow-vs-pandadoc" className="hover:text-[var(--color-primary)]">
                  QuoteFlow vs PandaDoc
                </Link>
              </li>
              <li>
                <Link href="/resources/guides/quote-vs-invoice" className="hover:text-[var(--color-primary)]">
                  Quotation vs Invoice Guide
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[var(--color-primary)]">
                  QuoteFlow Pricing
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Structured FAQ Section */}
      <FAQSection
        title="Frequently Asked Questions About Free Quotation Software"
        description="Everything you need to know about creating, tracking, and following up on business quotations for free."
        faqs={faqs}
      />

      {/* Final Conversion CTA */}
      <QuoteCtaBanner
        title="Start creating business quotes for free today"
        description="No credit card, no waiting. Experience how QuoteFlow makes quoting, tracking, and closing proposals effortless."
        primaryButtonText="Make Your Free Quote Now"
        primaryButtonHref="#quote-maker"
        secondaryButtonText="Explore All Features"
        secondaryButtonHref="/features"
      />

      {/* Comprehensive Footer */}
      <footer className="px-6 lg:px-8 py-12 bg-[var(--color-surface-dark)] text-[var(--color-on-dark-soft)] border-t border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm">
            <span className="font-semibold text-[var(--color-on-dark)]">
              Quote<span className="text-[var(--color-primary)]">Flow</span>
            </span>
            <span className="ml-3 text-[var(--color-on-dark-soft)]">
              © {new Date().getFullYear()} QuoteFlow Inc. Free Quotation Software.
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-[var(--color-on-dark-soft)]">
            <Link href="/" className="hover:text-[var(--color-on-dark)] transition-colors">
              Home
            </Link>
            <Link href="/features" className="hover:text-[var(--color-on-dark)] transition-colors">
              Features
            </Link>
            <Link href="/pricing" className="hover:text-[var(--color-on-dark)] transition-colors">
              Pricing
            </Link>
            <Link href="/templates" className="hover:text-[var(--color-on-dark)] transition-colors">
              Templates
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
