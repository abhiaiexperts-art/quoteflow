import type { MetadataRoute } from "next";
import { TEMPLATES } from "@/lib/templates-data";
import { SUPPORTED_LOCALES, localeToUrlSlug } from "@/lib/i18n";
import { getAllCountries } from "@/lib/geo/countries";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://quoteflow.com";
  const now = new Date();

  // Core Static SEO Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/free-quotation-software`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/features`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/templates`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/countries`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/free-quotation-generator-india`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/free-quotation-generator-uk`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/free-quotation-generator-us`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/free-quotation-generator-uae`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tools/free-quotation-generator`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools/free-invoice-generator`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/solutions`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/login`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/signup`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // 1. Multilingual Homepages (/en, /es, /de, /pt-br, /fr, /it)
  const localizedHomepages: MetadataRoute.Sitemap = SUPPORTED_LOCALES.map((locale) => {
    const slug = localeToUrlSlug(locale);
    return {
      url: `${baseUrl}/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    };
  });

  // 2. Dedicated Local SEO Keyword Landing Pages
  const dedicatedLocalSeoPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/en/free-quotation-software`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/es/software-de-presupuestos`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/de/angebotssoftware`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/pt-br/software-de-orcamento`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/fr/logiciel-de-devis`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/it/software-preventivi`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/ja/mitsumori-software`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
  ];

  // 3. Country-Aware Spanish Landing Pages
  const countrySpanishPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/es/es`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/es/mx`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/es/co`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  // 4. Localized Pricing & Features
  const localizedPricingAndFeatures: MetadataRoute.Sitemap = [
    // Standard /[locale]/pricing and /[locale]/features
    ...SUPPORTED_LOCALES.flatMap((locale) => {
      const slug = localeToUrlSlug(locale);
      return [
        {
          url: `${baseUrl}/${slug}/pricing`,
          lastModified: now,
          changeFrequency: "weekly" as const,
          priority: 0.85,
        },
        {
          url: `${baseUrl}/${slug}/features`,
          lastModified: now,
          changeFrequency: "weekly" as const,
          priority: 0.85,
        },
      ];
    }),
    // Native Aliases
    { url: `${baseUrl}/es/precios`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/es/caracteristicas`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/de/preise`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/de/funktionen`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/pt-br/precos`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/pt-br/recursos`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/fr/tarifs`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/fr/fonctionnalites`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/it/prezzi`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/it/funzionalita`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
  ];

  // Dynamic Template Pages from TEMPLATES registry
  const templateRoutes: MetadataRoute.Sitemap = Object.keys(TEMPLATES).map((slug) => ({
    url: `${baseUrl}/templates/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Dynamic Country Pages (/countries/us, /countries/ca, /countries/de, etc.)
  const allCountryPages: MetadataRoute.Sitemap = getAllCountries().map((c) => ({
    url: `${baseUrl}/countries/${c.code.toLowerCase()}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.95,
  }));

  return [
    ...staticRoutes,
    ...localizedHomepages,
    ...allCountryPages,
    ...dedicatedLocalSeoPages,
    ...countrySpanishPages,
    ...localizedPricingAndFeatures,
    ...templateRoutes,
  ];
}

