/**
 * Centralized SEO & Brand Configuration for QuoteFlow
 */
export const SITE_CONFIG = {
  name: "QuoteFlow",
  legalName: "QuoteFlow Inc.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://quoteflow.com",
  canonicalUrl: "https://quoteflow.com",
  titleSuffix: "| QuoteFlow",
  defaultTitle: "QuoteFlow — Free Quotation Software & Automated Follow-ups",
  description:
    "QuoteFlow is free quotation software that helps businesses, agencies, and freelancers create, send, track, and follow up on professional customer quotes online.",
  primaryKeyword: "free quotation software",
  category: "Business Application / Sales Quotation Software",
  logo: "https://quoteflow.com/logo.png",
  twitterHandle: "@QuoteFlowApp",
  creator: "QuoteFlow Team",
  pricing: {
    freeTier: "Starter (Free Forever: unlimited draft quotes, AI item descriptions, GST/VAT calculations, instant live preview)",
    proTier: "Pro Delivery (₹999/month: official watermark-free PDF exports, direct client dispatch, automated follow-up sequences, read tracking)",
  },
  links: {
    freeQuotationSoftware: "/free-quotation-software",
    pricing: "/pricing",
    features: "/features",
    templates: "/templates",
    tools: "/tools",
    solutions: "/solutions",
    compare: "/compare",
    resources: "/resources",
  },
};
