import Link from "next/link";
import { 
  Check, 
  ArrowRight, 
  Sparkles, 
  FileText, 
  Mail, 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  Globe 
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { AEOAnswerBox } from "@/components/seo/aeo-answer-box";
import { FAQSection } from "@/components/seo/faq-section";
import { 
  SchemaOrg, 
  buildSoftwareAppSchema, 
  buildOrganizationSchema, 
  buildFAQSchema 
} from "@/components/seo/schema-org";
import { buildInternationalMetadata } from "@/lib/i18n/hreflang";
import { COUNTRIES_REGISTRY } from "@/lib/geo/countries";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "無料見積書作成ソフト・インボイス制度対応クラウド | QuoteFlow",
  description:
    "QuoteFlowは、日本のインボイス制度（適格請求書等保存方式）に完全対応した無料見積書作成クラウドサービスです。AIによる品目作成、消費税10%自動計算、電子署名、美しいPDF出力に対応。",
  keywords: [
    "見積書作成 無料",
    "見積書 ソフト",
    "オンライン見積書 クラウド",
    "インボイス対応 見積書",
    "適格請求書 見積書 テンプレート",
    "フリーランス 見積書",
    "見積書作成ツール",
    "見積書 PDF 作成",
  ],
  ...buildInternationalMetadata({
    conceptKey: "free-quotation-software",
    currentLocale: "ja",
    canonicalPath: "/ja/mitsumori-software",
  }).alternates,
  openGraph: {
    title: "無料見積書作成ソフト・インボイス制度対応クラウド | QuoteFlow",
    description:
      "洗練された見積書をわずか数分で作成。日本のインボイス制度（適格請求書）準拠、消費税自動計算、電子署名、開封追跡で成約率アップ。",
    url: "https://quoteflow.com/ja/mitsumori-software",
    type: "website",
    locale: "ja_JP",
  },
};

export default function JapaneseMitsumoriSoftwarePage() {
  const faqs = [
    {
      question: "QuoteFlowは日本のインボイス制度（適格請求書等保存方式）に対応していますか？",
      answer:
        "はい、完全対応しています。適格請求書発行事業者の登録番号（T+13桁）の表示、標準税率10%および軽減税率8%の自動計算、税率ごとの端数処理など、国税庁の規定に沿った正しい見積書が発行可能です。",
    },
    {
      question: "本当に無料で利用できますか？",
      answer:
        "はい。QuoteFlowのStarterプランはずっと無料で利用可能です。クレジットカードの登録は不要で、無制限の見積書下書き作成、リアルタイムプレビュー、AIによる品目下書き機能をすぐにお試しいただけます。",
    },
    {
      question: "見積書と請求書の違いは何ですか？",
      answer:
        "見積書は業務開始前にお客様に提示する概算費用や提供範囲の提案書です。請求書は業務完了後や契約合意後に代金の支払いを請求する確定書類です。QuoteFlowなら承認された見積書をワンクリックで請求書に変換できます。",
    },
    {
      question: "クライアントはスマートフォンから電子署名できますか？",
      answer:
        "はい。専用のセキュアなリンクをお客様に共有するだけで、スマートフォンやタブレット、PCから内容を確認し、ワンタップまたは手書きサインで電子署名・オンライン発注が完了します。",
    },
    {
      question: "自動フォローアップ機能はどのように役立ちますか？",
      answer:
        "見積書を送付した後にクライアントが開封したかどうかをリアルタイムで追跡できます。返信がない案件に対しては、成約率を高める丁寧なリマインドメールを自動送信できます。",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow - 日本向け無料見積書作成ソフト",
    description:
      "日本のインボイス制度に完全準拠した無料見積書作成クラウド。AI支援、電子署名、美しいPDF出力に対応。",
    url: "https://quoteflow.com/ja/mitsumori-software",
    price: "0",
    currency: "JPY",
    features: [
      "適格請求書（インボイス制度）登録番号T+13桁の記載",
      "消費税10%・8%の自動区分計算と端数処理",
      "ワンタップ電子署名＆オンライン発注受付",
      "プロフェッショナルな高解像度PDF出力",
      "商談成約率を高める自動フォローアップメール",
    ],
  });

  const breadcrumbs = [
    { name: "ホーム", item: "/" },
    { name: "日本語版", item: "/ja" },
    { name: "無料見積書作成ソフト", item: "/ja/mitsumori-software" },
  ];

  const jpConfig = COUNTRIES_REGISTRY.JP;
  const initialQuoteData = {
    customerName: jpConfig.sampleClient.name,
    customerCompany: jpConfig.sampleClient.company,
    customerEmail: jpConfig.sampleClient.email,
    currency: "JPY",
    taxRate: 10,
    items: jpConfig.sampleItems.map((item) => ({
      id: item.id,
      description: item.description,
      quantity: item.quantity,
      unit: item.unit as any,
      unit_price: item.unit_price,
      discount_percent: item.discount_percent,
    })),
    notes: jpConfig.sampleClient.notes,
    terms: jpConfig.sampleTerms,
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)] selection:bg-[var(--color-primary)]/20 selection:text-[var(--color-primary)]">
      <SchemaOrg
        schema={[
          appSchema,
          buildOrganizationSchema(),
          buildFAQSchema(faqs),
        ]}
      />

      <MarketingNavbar badge="🇯🇵 日本・インボイス制度対応" createQuoteHref="#generator" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
        <Breadcrumbs items={breadcrumbs.map((b) => ({ name: b.name, href: b.item }))} />
      </div>

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-4xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 text-xs font-semibold text-[var(--color-primary)]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>日本のインボイス制度（適格請求書）完全対応 · 日本円（¥）</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--color-ink)] leading-tight">
          プロ品質の見積書をわずか数分で作成
          <br />
          <span className="text-[var(--color-primary)]">商談成約率を最大化する無料クラウド</span>
        </h1>

        <p className="text-base sm:text-lg text-[var(--color-body)] leading-relaxed max-w-2xl mx-auto">
          フリーランス、制作会社、中小企業に最適なオンライン見積書作成ソフト。消費税10%の自動計算、登録番号（T+13桁）の表示、法的効力を持つ電子署名、スマートなフォローアップを完備。
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <a
            href="#generator"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-hover)] transition-all shadow-xs"
          >
            無料で見積書を作成する
            <ArrowRight className="w-4 h-4" />
          </a>
          <Link
            href="/ja/kino"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-surface-soft)] transition-all shadow-xs"
          >
            機能一覧を見る
          </Link>
        </div>
      </section>

      {/* AEO Answer Box */}
      <section className="px-4 sm:px-6 lg:px-8 pb-10 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="日本で有効な見積書作成ソフトとは？"
          definition="日本のインボイス制度（適格請求書等保存方式）に準拠し、適格請求書発行事業者登録番号（T+13桁）、10%・8%の消費税区分計算、日本円（¥）表記、発行日および有効期限を正確に記載できるクラウド型見積書作成サービスです。QuoteFlowなら登録不要ですぐに使い始められ、電子署名やPDF出力にも対応しています。"
        />
      </section>

      {/* Interactive Quote Maker */}
      <section id="generator" className="scroll-mt-12 px-4 sm:px-6 lg:px-8 pb-16 max-w-6xl mx-auto">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h2 className="text-sm font-bold text-[var(--color-ink)]">
              【日本向け】リアルタイム見積書作成スタジオ（JPY ¥）
            </h2>
          </div>
          <span className="text-xs text-[var(--color-muted)] hidden sm:inline">
            消費税10%・インボイス制度・日本円（¥）プリセット適用中
          </span>
        </div>

        <QuoteMaker initialData={initialQuoteData} initialLocale="ja" />
      </section>

      {/* Value Pillars */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-[var(--color-surface-soft)]/50 border-t border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
              日本のビジネスを加速する4つの機能
            </h2>
            <p className="text-sm text-[var(--color-muted)]">
              面倒な書類作成や計算ミスをなくし、営業と商談に集中できる環境を提供します。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-[var(--color-primary)] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[var(--color-ink)]">インボイス制度完全準拠</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                T番号（13桁）の表示、10%・8%の税率別小計、正しい端数処理に対応した安心の適格見積書を発行。
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[var(--color-ink)]">AI文章推敲・品目生成</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                打ち合わせメモを貼り付けるだけで、AIが品名やわかりやすい説明文、単価を自動的に提案します。
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[var(--color-ink)]">電子署名・オンライン発注</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                紙の印刷や押印、郵送は不要。クライアントはスマホからワンタップで法的効力のある電子承認が可能です。
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[var(--color-ink)]">自動リマインド通知</h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                見積書の開封状況を追跡し、返信がない顧客に対して失礼のないリマインドメールを自動送信します。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto border-t border-[var(--color-hairline)]">
        <FAQSection
          title="よくあるご質問（FAQ）"
          description="QuoteFlowの日本向け仕様や見積書作成に関する疑問にお答えします。"
          faqs={faqs}
        />
      </section>

      <MarketingFooter />
    </div>
  );
}
