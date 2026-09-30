import {
  type Locale,
  SUPPORTED_LOCALES,
  LOCALES_CONFIG,
  DEFAULT_LOCALE,
} from "./config";
import { LOCALIZED_SLUGS } from "./slugs";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://quoteflow.com";

export interface HreflangAlternate {
  hreflang: string;
  href: string;
}

export interface InternationalMetadataOptions {
  conceptKey?: keyof typeof LOCALIZED_SLUGS;
  currentLocale: Locale;
  canonicalPath: string;
  customAlternates?: Record<Locale, string>;
}

/**
 * Builds reciprocal hreflang tags, self-referencing canonical URL, and Next.js alternates metadata.
 */
export function buildInternationalMetadata({
  conceptKey,
  currentLocale,
  canonicalPath,
  customAlternates,
}: InternationalMetadataOptions) {
  const alternates: Record<string, string> = {};
  const baseUrl = APP_URL.replace(/\/$/, "");

  // 1. Self-referencing canonical URL
  const canonical = `${baseUrl}${canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`}`;

  // 2. Build alternates across all supported locales
  for (const loc of SUPPORTED_LOCALES) {
    const config = LOCALES_CONFIG[loc];
    let path = "";

    if (customAlternates && customAlternates[loc]) {
      path = customAlternates[loc];
    } else if (conceptKey && LOCALIZED_SLUGS[conceptKey]?.[loc]) {
      path = LOCALIZED_SLUGS[conceptKey][loc];
    } else if (loc === "en") {
      path = canonicalPath;
    } else {
      path = `/${config.urlSlug}${canonicalPath}`;
    }

    const fullHref = `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
    alternates[config.hreflang] = fullHref;
  }

  // 3. x-default points to default English version
  const xDefaultHref = alternates["en"] || `${baseUrl}/`;
  alternates["x-default"] = xDefaultHref;

  return {
    canonical,
    alternates: {
      canonical,
      languages: alternates,
    },
    hreflangsList: Object.entries(alternates).map(([hreflang, href]) => ({
      hreflang,
      href,
    })),
  };
}
