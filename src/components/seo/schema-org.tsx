import React from "react";

export interface SchemaOrgProps {
  schema: Record<string, unknown> | Array<Record<string, unknown>>;
}

/**
 * Renders verified Schema.org JSON-LD scripts for Next.js Server Components.
 */
export function SchemaOrg({ schema }: SchemaOrgProps) {
  const jsonContent = JSON.stringify(schema);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonContent }}
    />
  );
}

/**
 * Helpers to build standard Schema.org structures for SaaS, AEO, and Product listings
 */
export function buildSoftwareAppSchema({
  name = "QuoteFlow",
  description,
  url = "https://quoteflow.com/free-quotation-software",
  price = "0",
  currency = "INR",
  applicationCategory = "BusinessApplication",
  operatingSystem = "Web, Windows, macOS, iOS, Android",
  features = [],
}: {
  name?: string;
  description: string;
  url?: string;
  price?: string;
  currency?: string;
  applicationCategory?: string;
  operatingSystem?: string;
  features?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url,
    applicationCategory,
    operatingSystem,
    offers: {
      "@type": "Offer",
      price,
      priceCurrency: currency,
      availability: "https://schema.org/InStock",
      description: "Free starter tier for unlimited quote drafting, live calculation, and instant preview",
    },
    featureList: features,
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "QuoteFlow",
    legalName: "QuoteFlow Inc.",
    url: "https://quoteflow.com",
    logo: "https://quoteflow.com/logo.png",
    sameAs: [
      "https://twitter.com/QuoteFlowApp",
      "https://linkedin.com/company/quoteflow",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@quoteflow.com",
    },
  };
}

export function buildFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; item: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item.startsWith("http") ? crumb.item : `https://quoteflow.com${crumb.item}`,
    })),
  };
}

export function buildHowToSchema({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: Array<{ name: string; text: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

export function buildWebSiteSchema({
  url = "https://quoteflow.com",
  name = "QuoteFlow",
  description = "Free quotation software, proposals, and automated follow-ups.",
}: {
  url?: string;
  name?: string;
  description?: string;
} = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${url}/#website`,
    name,
    url,
    description,
    publisher: {
      "@type": "Organization",
      "@id": `${url}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${url}/templates?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    inLanguage: ["en", "es", "de", "fr", "it", "pt-BR"],
  };
}

