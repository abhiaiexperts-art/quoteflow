import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Globe, 
  FileCheck2, 
  Landmark, 
  Receipt, 
  Building2, 
  CreditCard 
} from "lucide-react";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { 
  SchemaOrg, 
  buildSoftwareAppSchema, 
  buildOrganizationSchema, 
  buildFAQSchema, 
  buildBreadcrumbSchema, 
  buildHowToSchema 
} from "@/components/seo/schema-org";
import { 
  getAllCountries, 
  getCountryBySlug, 
  type CountryConfig, 
  type CountryCode 
} from "@/lib/geo/countries";

interface CountryPageProps {
  params: Promise<{
    country: string;
  }>;
}

export async function generateStaticParams() {
  const countries = getAllCountries();
  return countries.map((c) => ({
    country: c.code.toLowerCase(),
  }));
}

export async function generateMetadata({ params }: CountryPageProps): Promise<Metadata> {
  const { country } = await params;
  const config = getCountryBySlug(country);

  if (!config) {
    return {
      title: "Country Not Found | QuoteFlow",
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://quoteflow.com";
  const canonicalUrl = `${baseUrl}/countries/${config.code.toLowerCase()}`;

  const isJP = config.code === "JP";
  const title = isJP
    ? `【無料】見積書作成クラウド 日本・インボイス制度対応 | QuoteFlow (¥ JPY)`
    : `Free ${config.tax.taxName} Quotation Generator ${config.name} | Online Quote Maker (${config.defaultCurrency} ${config.currencySymbol})`;
  const description = isJP
    ? `日本のインボイス制度（適格請求書等保存方式）に完全対応した無料見積書作成サービス。消費税10%の自動計算、登録番号（T+13桁）記載、電子署名、美しいPDF出力に対応。`
    : `Create compliant business quotations in ${config.name} with automatic ${config.tax.taxName} (${config.tax.defaultRate}%), ${config.tax.taxIdLabel} verification, ${config.currencySymbol} ${config.defaultCurrency} calculations, and legal e-signatures. Instant PDF download.`;

  return {
    title,
    description,
    keywords: config.seoKeywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${baseUrl}/countries/us`,
        "en-GB": `${baseUrl}/countries/gb`,
        "en-IN": `${baseUrl}/countries/in`,
        "en-CA": `${baseUrl}/countries/ca`,
        "en-AU": `${baseUrl}/countries/au`,
        "de-DE": `${baseUrl}/countries/de`,
        "fr-FR": `${baseUrl}/countries/fr`,
        "it-IT": `${baseUrl}/countries/it`,
        "es-ES": `${baseUrl}/countries/es`,
        "es-MX": `${baseUrl}/countries/mx`,
        "es-CO": `${baseUrl}/countries/co`,
        "pt-BR": `${baseUrl}/countries/br`,
        "en-SG": `${baseUrl}/countries/sg`,
        "ja-JP": `${baseUrl}/countries/jp`,
        "x-default": `${baseUrl}/countries`,
      },
    },
    openGraph: {
      title: `Free ${config.name} Quotation Generator & Proposal Software`,
      description: config.aeoSummary,
      url: canonicalUrl,
      siteName: "QuoteFlow Global",
      locale: config.currencyLocale.replace("-", "_"),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `Free Quotation Generator ${config.name} (${config.defaultCurrency})`,
      description: config.aeoSummary,
      creator: "@QuoteFlowApp",
    },
  };
}

export default async function CountryQuotationPage({ params }: CountryPageProps) {
  const { country } = await params;
  const config = getCountryBySlug(country);

  if (!config) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://quoteflow.com";
  const canonicalUrl = `${baseUrl}/countries/${config.code.toLowerCase()}`;
  const allCountries = getAllCountries();

  const isJP = config.code === "JP";

  // Country specific FAQs for AEO & schema
  const faqs = isJP
    ? [
        {
          question: `日本において商業見積書に法的拘束力はありますか？`,
          answer: `日本では、発行された見積書の内容を相手方が承諾・発注した時点で契約が成立し、法的な拘束力を持ちます。電子署名法に基づき、QuoteFlowで取得した電子署名や承認ログは、従来の書面・押印と同様に法的に有効です。`,
        },
        {
          question: `日本の見積書に必要な記載事項は何ですか？`,
          answer: `インボイス制度（適格請求書等保存方式）および商慣習上、(1) 発行者の名称および適格請求書登録番号（T+13桁）、(2) 取引年月日、(3) 品名・業務内容、(4) 税率ごとに区分して合計した対価の額および適用税率 (10%)、(5) 消費税額等、(6) 書類の交付を受ける事業者の名称、が求められます。`,
        },
        {
          question: `QuoteFlowでは消費税や端数計算はどのように処理されますか？`,
          answer: `QuoteFlowは、標準税率10%および軽減税率8%の自動計算に対応し、インボイス制度で定められた「1つの適格請求書につき税率ごとに1回の端数処理」ルールに厳密に準拠しています。`,
        },
        {
          question: `作成した見積書はPDFダウンロードや自動フォローアップが可能ですか？`,
          answer: `はい。国税庁の商業基準に準拠したプロ仕様の高解像度PDFを即座に出力できます。また、顧客専用リンクを共有することで、閲覧確認や成約までの丁寧なリマインド通知を自動化できます。`,
        },
      ]
    : [
        {
          question: `Is a commercial quotation legally binding in ${config.name}?`,
          answer: `In ${config.name}, a quotation becomes a legally binding contract once the recipient signs or formally accepts the terms without condition before the stated expiration date. Under ${config.legalDetails.electronicSignatureLaw}, digital signatures captured on QuoteFlow have the same legal validity as handwritten ink signatures.`,
        },
        {
          question: `What mandatory details must be included in a ${config.name} quotation?`,
          answer: `A valid commercial quotation in ${config.name} must state: (1) Seller legal business name and ${config.tax.taxIdLabel}, (2) Client legal entity information, (3) Detailed breakdown of deliverables with unit pricing in ${config.defaultCurrency} (${config.currencySymbol}), (4) Explicit ${config.tax.taxName} rate of ${config.tax.defaultRate}%, (5) Quotation date and expiration timeline (typically ${config.legalDetails.standardValidityDays} calendar days), and (6) Payment terms (${config.bankingLabel}).`,
        },
        {
          question: `How does QuoteFlow handle ${config.tax.taxName} calculations for ${config.name}?`,
          answer: `QuoteFlow automatically calculates the standard ${config.tax.taxName} rate of ${config.tax.defaultRate}% across all taxable line items. For international or cross-border clients, you can toggle tax exemptions or reverse-charge rules with a single click.`,
        },
        {
          question: `Can I download the quotation as a PDF and send automated follow-ups in ${config.name}?`,
          answer: `Yes. QuoteFlow generates high-resolution, print-ready PDF quotations formatted specifically for ${config.name} commercial standards. You can also send quotes via secure client link and let automated, courteous follow-up emails ensure you close deals up to 47% faster.`,
        },
      ];

  // HowTo Steps
  const howToSteps = isJP
    ? [
        {
          name: `事業者情報および登録番号 (T+13桁) の入力`,
          text: `発行者名・屋号、連絡先住所、および適格請求書発行事業者登録番号 (${config.tax.taxIdPlaceholder}) を入力します。`,
        },
        {
          name: `明細品目と消費税 (10%) の自動計算`,
          text: `業務内容や品目名、数量、単価を入力します。税抜小計、消費税額、税込合計金額が自動で正確に計算されます。`,
        },
        {
          name: `銀行振込口座および有効期限の設定`,
          text: `お支払い先となる銀行口座（全銀フォーマット）と、見積書の有効期限（通常30日間）を設定します。`,
        },
        {
          name: `インボイス準拠PDFの出力または電子承認`,
          text: `国税庁基準に準拠した美しい見積書PDFをダウンロード、または専用リンクを発行してオンラインで電子署名・発注を受け付けます。`,
        },
      ]
    : [
        {
          name: `Enter Your Business & ${config.tax.taxIdLabel} Details`,
          text: `Fill in your registered business name, address, contact details, and local ${config.tax.taxIdLabel} (${config.tax.taxIdPlaceholder}).`,
        },
        {
          name: `Add Line Items with Automatic ${config.tax.taxName} (${config.tax.defaultRate}%)`,
          text: `List the services or products, quantities, units, and rates in ${config.defaultCurrency} (${config.currencySymbol}). The system calculates subtotal, tax, and gross totals instantly.`,
        },
        {
          name: `Set ${config.bankingLabel} & Valid Expiration Terms`,
          text: `Specify accepted settlement methods, payment milestones, and the quote validity window (standard ${config.legalDetails.standardValidityDays} days).`,
        },
        {
          name: `Export Compliant PDF or Collect Digital Signature`,
          text: `Download a pristine PDF quotation formatted to ${config.taxAuthority} commercial conventions or share a secure web link for one-click e-signature.`,
        },
      ];

  // Pre-configured QuoteMaker Data
  const initialQuoteData = {
    customerName: config.sampleClient.name,
    customerCompany: config.sampleClient.company,
    customerEmail: config.sampleClient.email,
    currency: config.defaultCurrency,
    taxRate: config.tax.defaultRate,
    gstType: config.tax.hasGstSplit ? ("cgst_sgst" as const) : undefined,
    items: config.sampleItems.map((item) => ({
      id: item.id,
      description: item.description,
      quantity: item.quantity,
      unit: item.unit as any,
      unit_price: item.unit_price,
      discount_percent: item.discount_percent,
      hsn_code: item.hsn_code,
      sac_code: item.sac_code,
    })),
    notes: config.sampleClient.notes || `Payment settlement via ${config.bankingLabel}.`,
    terms: config.sampleTerms,
  };

  // Structured Data Schemas
  const softwareSchema = buildSoftwareAppSchema({
    name: `QuoteFlow ${config.name} - Free ${config.tax.taxName} Quotation Generator`,
    description: config.aeoSummary,
    url: canonicalUrl,
    price: "0",
    currency: config.defaultCurrency,
    features: [
      `Automatic ${config.tax.taxName} (${config.tax.defaultRate}%) calculation`,
      `${config.defaultCurrency} (${config.currencySymbol}) currency formatting`,
      `${config.tax.taxIdLabel} validation and display`,
      `${config.legalDetails.electronicSignatureLaw} digital signature capture`,
      `Instant print-ready PDF export`,
      `Automated quote follow-up email sequences`,
    ],
  });

  const breadcrumbs = [
    { name: isJP ? "ホーム" : "Home", item: "/" },
    { name: isJP ? "国と通貨" : "Countries & Currencies", item: "/countries" },
    { name: `${config.name} (${config.defaultCurrency})`, item: `/countries/${config.code.toLowerCase()}` },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)] selection:bg-[var(--color-primary)]/20 selection:text-[var(--color-primary)]">
      <SchemaOrg
        schema={[
          softwareSchema,
          buildOrganizationSchema(),
          buildFAQSchema(faqs),
          buildBreadcrumbSchema(breadcrumbs),
          buildHowToSchema({
            name: `How to Create a Tax-Compliant Quotation in ${config.name}`,
            description: `Step-by-step instructions to create, calculate, and emit an official commercial quotation in ${config.name} using QuoteFlow.`,
            steps: howToSteps,
          }),
        ]}
      />

      {/* Navigation */}
      <MarketingNavbar badge={`${config.flag} ${config.localName || config.name}`} createQuoteHref="#generator" />

      {/* Breadcrumb Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
        <Breadcrumbs
          items={[
            { name: isJP ? "国・地域" : "Countries", href: "/countries" },
            { name: config.localName || config.name, href: `/countries/${config.code.toLowerCase()}` },
          ]}
        />
      </div>

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14 max-w-4xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 text-xs font-semibold text-[var(--color-primary)]">
          <span className="text-base">{config.flag}</span>
          <span>{isJP ? "日本向けインボイス制度完全対応エディション" : `${config.name} Commercial Edition`} · {config.defaultCurrency} ({config.currencySymbol})</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--color-ink)] leading-tight">
          {isJP ? "日本のインボイス制度に対応した無料見積書作成ツール" : `Free ${config.tax.taxName} Quotation Generator for ${config.name}`}
        </h1>

        <p className="text-base sm:text-lg text-[var(--color-body)] leading-relaxed max-w-2xl mx-auto">
          {isJP
            ? `日本の商習慣および適格請求書等保存方式に完全準拠。消費税（10%）の自動計算、登録番号（T+13桁）の表示、銀行振込情報の明記、電子署名法に基づくオンライン承認を数分で実現します。`
            : `Create legally compliant quotations for ${config.name} clients in seconds. Automatic ${config.tax.taxName} (${config.tax.defaultRate}%) calculations, ${config.tax.taxIdLabel} verification, local banking details, and legally binding e-signatures.`}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="#generator"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-hover)] transition-all shadow-xs"
          >
            {isJP ? "無料で見積書を作成する" : `Launch ${config.name} Generator`}
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#compliance"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-surface-soft)] transition-all shadow-xs"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            {isJP ? "インボイス制度・税制対応基準" : "Compliance & Tax Rules"}
          </a>
        </div>
      </section>

      {/* AEO Answer Box */}
      <section className="px-4 sm:px-6 lg:px-8 pb-10 max-w-4xl mx-auto">
        <AEOAnswerBox
          question={isJP ? `日本で法的に有効な見積書を作成するには？` : `How to make a legally compliant quotation in ${config.name}?`}
          definition={isJP
            ? `国税庁のインボイス制度（適格請求書等保存方式）に準拠した見積書を作成するには：(1) 発行者の氏名または名称および適格請求書登録番号（${config.tax.taxIdPlaceholder}）を明記し、(2) 業務内容・品目ごとに日本円（${config.currencySymbol}）で明細を記載し、(3) 適用税率（消費税10%）および税額を正しく算出し、(4) 発行日と見積有効期限（通常${config.legalDetails.standardValidityDays}日間）を明記し、(5) お支払い条件（${config.bankingLabel}）を記載します。`
            : `To ensure commercial validity in ${config.name} under ${config.taxAuthority} rules: (1) Clearly display your business legal title and ${config.tax.taxIdLabel} (${config.tax.taxIdPlaceholder}), (2) itemize deliverables with unit costs in ${config.defaultCurrency} (${config.currencySymbol}), (3) apply the accurate ${config.tax.taxName} rate of ${config.tax.defaultRate}%, (4) state quotation issue date and ${config.legalDetails.standardValidityDays}-day validity window, and (5) include verified settlement details (${config.bankingLabel}).`}
        />
      </section>

      {/* Interactive Quotation Generator */}
      <section id="generator" className="scroll-mt-12 px-4 sm:px-6 lg:px-8 pb-16 max-w-6xl mx-auto">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h2 className="text-sm font-bold text-[var(--color-ink)]">
              {isJP ? `【日本向け】即時見積書作成スタジオ（${config.defaultCurrency}）` : `Interactive ${config.name} Quote Maker (${config.defaultCurrency})`}
            </h2>
          </div>
          <span className="text-xs text-[var(--color-muted)] hidden sm:inline">
            {isJP ? `消費税10%・インボイス制度・日本円（¥）対応プリセット` : `Preloaded with ${config.name} standard tax rates & currency`}
          </span>
        </div>

        <QuoteMaker initialData={initialQuoteData} initialLocale={config.defaultLocale} />
      </section>

      {/* Compliance & Regulatory Specification Table */}
      <section id="compliance" className="scroll-mt-12 px-4 sm:px-6 lg:px-8 py-14 bg-[var(--color-surface-soft)]/60 border-y border-[var(--color-hairline)]">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Official Commercial Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
              {config.name} Quotation & Tax Specification
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-muted)]">
              Verified according to governing statutes and fiscal standards in {config.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--color-primary)]">
                <Landmark className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                  Tax Authority
                </h3>
              </div>
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                {config.taxAuthority}
              </p>
              <p className="text-xs text-[var(--color-muted)]">
                Standard: {config.legalDetails.invoicingStandard}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--color-primary)]">
                <Receipt className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                  Applicable Tax Rate
                </h3>
              </div>
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                {config.tax.taxName}: {config.tax.defaultRate}% Standard
              </p>
              <p className="text-xs text-[var(--color-muted)]">
                Zero-tax and exemption toggles supported
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--color-primary)]">
                <Building2 className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                  Tax & Business Identifier
                </h3>
              </div>
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                {config.tax.taxIdLabel}
              </p>
              <p className="text-xs font-mono text-[var(--color-muted)]">
                Format: {config.tax.taxIdPlaceholder}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--color-primary)]">
                <CreditCard className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                  Settlement Method
                </h3>
              </div>
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                {config.bankingLabel}
              </p>
              <p className="text-xs text-[var(--color-muted)]">
                Currency: {config.defaultCurrency} ({config.currencySymbol})
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--color-primary)]">
                <FileCheck2 className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                  Standard Validity
                </h3>
              </div>
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                {config.legalDetails.standardValidityDays} Calendar Days
              </p>
              <p className="text-xs text-[var(--color-muted)]">
                Customizable per client proposal
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--color-primary)]">
                <ShieldCheck className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
                  Digital Signature Law
                </h3>
              </div>
              <p className="text-xs font-semibold text-[var(--color-ink)] leading-snug">
                {config.legalDetails.electronicSignatureLaw}
              </p>
              <p className="text-xs text-[var(--color-muted)]">
                Audit trail with IP & timestamp
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Step by Step Guide (How to emit compliant quote) */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
            How to Issue a Professional Quote in {config.name}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-muted)]">
            Follow these verified steps to create compliant proposals and win more client contracts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {howToSteps.map((step, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <h3 className="text-sm font-bold text-[var(--color-ink)]">{step.name}</h3>
              </div>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed pl-8">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-14 max-w-4xl mx-auto border-t border-[var(--color-hairline)]">
        <FAQSection
          title={`Frequently Asked Questions About ${config.name} Quotations`}
          description={`Everything you need to know about commercial proposals, tax compliance, and legal signatures in ${config.name}.`}
          faqs={faqs}
        />
      </section>

      {/* Explore Other Regional Editions */}
      <section className="px-4 sm:px-6 lg:px-8 py-14 bg-[var(--color-surface-soft)]/50 border-t border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[var(--color-ink)]">
                Explore Other Supported Countries & Currencies
              </h2>
              <p className="text-xs text-[var(--color-muted)]">
                QuoteFlow supports 15+ regional tax jurisdictions with native currencies.
              </p>
            </div>
            <Link
              href="/countries"
              className="text-xs font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1"
            >
              <span>View All Countries</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {allCountries
              .filter((c) => c.code !== config.code)
              .map((c) => (
                <Link
                  key={c.code}
                  href={`/countries/${c.code.toLowerCase()}`}
                  className="p-3 rounded-lg bg-[var(--color-surface-card)] border border-[var(--color-hairline)] hover:border-[var(--color-primary)]/50 transition-all flex items-center gap-2 group"
                >
                  <span className="text-xl leading-none">{c.flag}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[var(--color-ink)] truncate group-hover:text-[var(--color-primary)]">
                      {c.name}
                    </p>
                    <p className="text-[10px] text-[var(--color-muted)] font-mono">
                      {c.defaultCurrency} · {c.tax.taxName}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Global Footer */}
      <MarketingFooter />
    </div>
  );
}
