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
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software de Orçamento Online e Grátis para Empresas | QuoteFlow",
  description:
    "QuoteFlow é o software de orçamento ideal para prestadores de serviços, freelancers e PMEs no Brasil. Crie orçamentos profissionais com IA, assinatura digital e acompanhamento.",
  keywords: [
    "software de orçamento",
    "sistema de orçamento",
    "criar orçamento online",
    "orçamento grátis",
    "programa para fazer orçamento",
    "software para orçamentos",
    "modelo de orçamento comercial",
    "sistema para prestador de serviço",
  ],
  ...buildInternationalMetadata({
    conceptKey: "free-quotation-software",
    currentLocale: "pt-BR",
    canonicalPath: "/pt-br/software-de-orcamento",
  }).alternates,
  openGraph: {
    title: "Software de Orçamento Online | QuoteFlow Brasil",
    description:
      "Crie orçamentos comerciais profissionais em minutos. Cálculo automático de descontos, impostos, assinatura digital e notificações de leitura.",
    url: "https://quoteflow.com/pt-br/software-de-orcamento",
    type: "website",
    locale: "pt_BR",
  },
};

export default function PortugueseSoftwareOrcamentoPage() {
  const faqs = [
    {
      question: "O que é um software de orçamento?",
      answer:
        "Um software de orçamento é uma solução digital que permite a prestadores de serviços, profissionais autônomos e empresas calcular custos, cadastrar itens, emitir propostas comerciais e enviar links ou PDFs profissionais para aprovação dos clientes.",
    },
    {
      question: "Posso criar orçamentos grátis no QuoteFlow?",
      answer:
        "Sim. O plano Starter do QuoteFlow é 100% gratuito e não exige cartão de crédito. Você pode gerar rascunhos ilimitados de orçamentos, estruturar itens com inteligência artificial e visualizar a prévia em tempo real em Reais (BRL) ou moedas internacionais.",
    },
    {
      question: "Como os clientes assinam o orçamento online?",
      answer:
        "Ao receber o link seguro do QuoteFlow, o cliente acessa o documento em qualquer celular ou computador e assina diretamente na tela com o dedo ou mouse, registrando a aprovação eletrônica instantaneamente.",
    },
    {
      question: "Qual a diferença entre orçamento e nota fiscal / fatura?",
      answer:
        "O orçamento é a proposta prévia enviada antes do serviço para detalhar escopo e preço ao cliente. A fatura ou nota fiscal é o documento fiscal emitido após o acordo ou entrega para cobrança e fins tributários.",
    },
    {
      question: "Como funciona o acompanhamento e follow-up automático?",
      answer:
        "O QuoteFlow avisa no instante em que seu cliente abre a proposta comercial e pode disparar lembretes educados automáticos para aumentar a taxa de fechamento sem exigir trabalho manual diário.",
    },
  ];

  const appSchema = buildSoftwareAppSchema({
    name: "QuoteFlow - Software de Orçamento",
    description:
      "Software de orçamento e propostas comerciais para prestadores de serviços e empresas no Brasil.",
    url: "https://quoteflow.com/pt-br/software-de-orcamento",
    price: "0",
    currency: "BRL",
    features: [
      "Gerador de itens de serviço com Inteligência Artificial",
      "Cálculo automático de subtotais, descontos e impostos",
      "Assinatura eletrônica e link interativo para o cliente",
      "Notificação de leitura e abertura de orçamento",
      "Geração de PDF de alta definição",
    ],
  });

  const orgSchema = buildOrganizationSchema();
  const faqSchema = buildFAQSchema(faqs);

  const breadcrumbs = [
    { name: "Início", href: "/pt-br" },
    { name: "Software de Orçamento", href: "/pt-br/software-de-orcamento" },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)]">
      <SchemaOrg schema={[appSchema, orgSchema, faqSchema]} />
      <MarketingNavbar createQuoteHref="#quote-maker" />

      {/* Breadcrumb Navigation */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] text-xs font-semibold text-[var(--color-primary)]">
            <Sparkles className="w-3.5 h-3.5" />
            Software de Orçamento Online para Empresas e Autônomos
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-ink)]">
            Crie orçamentos profissionais.
            <br />
            <span className="text-[var(--color-primary)]">Feche mais negócios no Brasil.</span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--color-body)] max-w-2xl mx-auto leading-relaxed">
            Abandone planilhas confusas e modelos em Word. Gere propostas comerciais impecáveis com assistência de inteligência artificial, cálculos em Reais (BRL) e assinatura digital instantânea.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              href="#quote-maker"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-hover)] transition-all shadow-sm w-full sm:w-auto"
            >
              Criar orçamento grátis
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pt-br/precos"
              className="inline-flex items-center justify-center h-12 px-7 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-surface-soft)] transition-all w-full sm:w-auto"
            >
              Ver planos e preços
            </Link>
          </div>
        </div>
      </section>

      {/* AEO / Answer Box */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12 max-w-4xl mx-auto">
        <AEOAnswerBox
          question="O que um sistema moderno de orçamentos oferece?"
          definition="Um sistema moderno de orçamentos como o QuoteFlow simplifica todo o ciclo de vendas: formulação ágil de serviços com IA, cálculo automático de valores e descontos em moeda nacional (R$), envio de link direto sem necessidade de anexos pesados e confirmação com assinatura digital com validade jurídica comercial."
        />
      </section>

      {/* Live Interactive Quote Maker */}
      <section id="quote-maker" className="px-4 sm:px-6 lg:px-8 py-16 bg-[var(--color-surface-soft)]/50 border-y border-[var(--color-hairline)]">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Gerador em Tempo Real
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] mt-1">
              Monte seu orçamento interativo agora
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
              Preencha os itens à esquerda e veja a folha timbrada oficial atualizar imediatamente à direita.
            </p>
          </div>

          <div className="bg-[var(--color-surface-card)] rounded-2xl border border-[var(--color-hairline)] shadow-[var(--shadow-sm)] overflow-hidden">
            <QuoteMaker
              initialData={{
                currency: "BRL",
                vendorName: "Sua Agência / Empresa de Serviços",
                customerName: "Cliente Exemplo Ltda",
                notes: "Orçamento válido por 15 dias corridos. Agradecemos pela oportunidade.",
                terms: "1. Pagamento de 50% de entrada e 50% na conclusão.\n2. Início das atividades após confirmação da assinatura.",
              }}
            />
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24 max-w-6xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
            Desenvolvido para prestadores de serviço e pequenas empresas
          </h2>
          <p className="text-sm text-[var(--color-muted)] mt-2">
            Apresentação profissional que transmite credibilidade e acelera a tomada de decisão do cliente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Detalhamento com IA</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Escreva tópicos simples e a IA redige descrições de serviço completas com escopo claro e precificação transparente.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Assinatura Eletrônica</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Sem necessidade de imprimir, escanear ou autenticar em cartório. O cliente assina digitalmente em segundos.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center font-bold">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[var(--color-ink)]">Acompanhamento e Avisos</h3>
            <p className="text-xs text-[var(--color-muted)] leading-relaxed">
              Receba notificação no instante em que o cliente visualizar o orçamento e envie lembretes automáticos com um clique.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-4xl mx-auto border-t border-[var(--color-hairline)]">
        <FAQSection
          title="Dúvidas comuns sobre software de orçamento"
          description="Tudo o que você precisa saber para modernizar suas propostas comerciais."
          faqs={faqs}
        />
      </section>

      <MarketingFooter />
    </div>
  );
}
