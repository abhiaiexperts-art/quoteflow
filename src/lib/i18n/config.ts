export const SUPPORTED_LOCALES = [
  "en",
  "es",
  "de",
  "pt-BR",
  "fr",
  "it",
  "ja",
] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export interface LocaleDetails {
  code: Locale;
  urlSlug: string;
  label: string;
  nativeName: string;
  hreflang: string;
  htmlLang: string;
  defaultCurrency: string;
  currencyLocale: string;
  flag: string;
}

export const LOCALES_CONFIG: Record<Locale, LocaleDetails> = {
  en: {
    code: "en",
    urlSlug: "en",
    label: "English",
    nativeName: "English",
    hreflang: "en",
    htmlLang: "en",
    defaultCurrency: "USD",
    currencyLocale: "en-US",
    flag: "🇺🇸",
  },
  es: {
    code: "es",
    urlSlug: "es",
    label: "Español",
    nativeName: "Español",
    hreflang: "es",
    htmlLang: "es",
    defaultCurrency: "EUR",
    currencyLocale: "es-ES",
    flag: "🇪🇸",
  },
  de: {
    code: "de",
    urlSlug: "de",
    label: "Deutsch",
    nativeName: "Deutsch",
    hreflang: "de",
    htmlLang: "de",
    defaultCurrency: "EUR",
    currencyLocale: "de-DE",
    flag: "🇩🇪",
  },
  "pt-BR": {
    code: "pt-BR",
    urlSlug: "pt-br",
    label: "Português (Brasil)",
    nativeName: "Português do Brasil",
    hreflang: "pt-BR",
    htmlLang: "pt-BR",
    defaultCurrency: "BRL",
    currencyLocale: "pt-BR",
    flag: "🇧🇷",
  },
  fr: {
    code: "fr",
    urlSlug: "fr",
    label: "Français",
    nativeName: "Français",
    hreflang: "fr",
    htmlLang: "fr",
    defaultCurrency: "EUR",
    currencyLocale: "fr-FR",
    flag: "🇫🇷",
  },
  it: {
    code: "it",
    urlSlug: "it",
    label: "Italiano",
    nativeName: "Italiano",
    hreflang: "it",
    htmlLang: "it",
    defaultCurrency: "EUR",
    currencyLocale: "it-IT",
    flag: "🇮🇹",
  },
  ja: {
    code: "ja",
    urlSlug: "ja",
    label: "日本語",
    nativeName: "日本語",
    hreflang: "ja",
    htmlLang: "ja",
    defaultCurrency: "JPY",
    currencyLocale: "ja-JP",
    flag: "🇯🇵",
  },
};

export const LOCALE_COOKIE_NAME = "NEXT_LOCALE";

/**
 * Normalizes any locale string (from headers, cookies, or params) to a supported Locale.
 */
export function normalizeLocale(input?: string | null): Locale {
  if (!input) return DEFAULT_LOCALE;
  const clean = input.trim();
  
  if (clean.toLowerCase() === "pt-br" || clean === "pt-BR" || clean.startsWith("pt")) {
    return "pt-BR";
  }

  const prefix = clean.slice(0, 2).toLowerCase();
  switch (prefix) {
    case "ja":
    case "jp":
      return "ja";
    case "es":
      return "es";
    case "de":
      return "de";
    case "fr":
      return "fr";
    case "it":
      return "it";
    case "en":
    default:
      return "en";
  }
}

/**
 * Maps a URL segment (e.g., 'pt-br', 'es', 'de') to a valid Locale, or null if not a locale slug.
 */
export function urlSlugToLocale(slug: string): Locale | null {
  const normalized = slug.toLowerCase();
  if (normalized === "pt-br") return "pt-BR";
  if (SUPPORTED_LOCALES.includes(normalized as Locale)) {
    return normalized as Locale;
  }
  return null;
}

/**
 * Returns the URL path slug for a given locale (e.g., pt-BR -> pt-br).
 */
export function localeToUrlSlug(locale: Locale): string {
  return LOCALES_CONFIG[locale]?.urlSlug || locale.toLowerCase();
}
