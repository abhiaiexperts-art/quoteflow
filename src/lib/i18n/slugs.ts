import { type Locale, SUPPORTED_LOCALES, localeToUrlSlug } from "./config";

/**
 * High-value localized semantic routes and keyword slugs for each supported locale.
 * These align with native search patterns:
 * - EN: free-quotation-software
 * - ES: software-de-presupuestos
 * - DE: angebotssoftware
 * - PT-BR: software-de-orcamento
 * - FR: logiciel-de-devis
 * - IT: software-preventivi
 */
export const LOCALIZED_SLUGS: Record<string, Record<Locale, string>> = {
  "free-quotation-software": {
    en: "/free-quotation-software",
    es: "/es/software-de-presupuestos",
    de: "/de/angebotssoftware",
    "pt-BR": "/pt-br/software-de-orcamento",
    fr: "/fr/logiciel-de-devis",
    it: "/it/software-preventivi",
    ja: "/ja/mitsumori-software",
  },
  pricing: {
    en: "/pricing",
    es: "/es/precios",
    de: "/de/preise",
    "pt-BR": "/pt-br/precos",
    fr: "/fr/tarifs",
    it: "/it/prezzi",
    ja: "/ja/kakaku",
  },
  features: {
    en: "/features",
    es: "/es/caracteristicas",
    de: "/de/funktionen",
    "pt-BR": "/pt-br/recursos",
    fr: "/fr/fonctionnalites",
    it: "/it/funzionalita",
    ja: "/ja/kino",
  },
  home: {
    en: "/",
    es: "/es",
    de: "/de",
    "pt-BR": "/pt-br",
    fr: "/fr",
    it: "/it",
    ja: "/ja",
  },
};

/**
 * Returns the equivalent localized URL path for a given page concept and target locale.
 */
export function getLocalizedPath(concept: string, targetLocale: Locale): string {
  if (LOCALIZED_SLUGS[concept]?.[targetLocale]) {
    return LOCALIZED_SLUGS[concept][targetLocale];
  }
  const slug = localeToUrlSlug(targetLocale);
  return targetLocale === "en" ? `/${concept}` : `/${slug}/${concept}`;
}

/**
 * Given the current pathname, finds the matching URL in a new target locale.
 */
export function switchPathLocale(currentPath: string, newLocale: Locale): string {
  // Check exact matches across all concepts
  for (const [, localeMap] of Object.entries(LOCALIZED_SLUGS)) {
    for (const [loc, path] of Object.entries(localeMap)) {
      if (currentPath === path || currentPath === `${path}/`) {
        return localeMap[newLocale];
      }
    }
  }

  // Handle standard /[locale]/... prefix swaps
  for (const locale of SUPPORTED_LOCALES) {
    const slug = localeToUrlSlug(locale);
    if (currentPath === `/${slug}` || currentPath.startsWith(`/${slug}/`)) {
      const rest = currentPath.slice(slug.length + 1);
      const newSlug = localeToUrlSlug(newLocale);
      return newLocale === "en" ? rest || "/" : `/${newSlug}${rest}`;
    }
  }

  // Dashboard / app routes: stay on the same path, locale preference is persisted in cookie & state
  if (
    currentPath.startsWith("/dashboard") ||
    currentPath.startsWith("/quotes") ||
    currentPath.startsWith("/customers") ||
    currentPath.startsWith("/invoices") ||
    currentPath.startsWith("/settings") ||
    currentPath.startsWith("/q/")
  ) {
    return currentPath;
  }

  // Root or standard pages
  if (currentPath === "/" || currentPath === "") {
    return newLocale === "en" ? "/" : `/${localeToUrlSlug(newLocale)}`;
  }

  // Generic fallback
  return newLocale === "en"
    ? currentPath
    : `/${localeToUrlSlug(newLocale)}${currentPath}`;
}
