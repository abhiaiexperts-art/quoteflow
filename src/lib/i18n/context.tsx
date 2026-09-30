"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import {
  type Locale,
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  LOCALES_CONFIG,
  normalizeLocale,
} from "./config";
import {
  type Messages,
  getMessages,
  translateKey,
  DICTIONARIES,
} from "./dictionaries";

export type TranslateFunction = (
  key: string,
  params?: Record<string, string | number | undefined | null>
) => string;

interface I18nContextValue {
  locale: Locale;
  messages: Messages;
  t: TranslateFunction;
  setLocale: (newLocale: Locale) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

interface I18nProviderProps {
  children: React.ReactNode;
  initialLocale?: Locale;
}

export function I18nProvider({
  children,
  initialLocale = DEFAULT_LOCALE,
}: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const prevInitialLocaleRef = useRef(initialLocale);

  // Sync state only if initialLocale prop actually changes
  useEffect(() => {
    if (prevInitialLocaleRef.current !== initialLocale) {
      prevInitialLocaleRef.current = initialLocale;
      setLocaleState(initialLocale);
    }
  }, [initialLocale]);

  // Read saved preference from cookie or localStorage on initial client hydration
  useEffect(() => {
    try {
      let savedLocale: Locale | null = null;

      // 1. Check cookie
      const cookieMatch = document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${LOCALE_COOKIE_NAME}=`));
      if (cookieMatch) {
        const cookieVal = cookieMatch.split("=")[1];
        if (cookieVal) {
          savedLocale = normalizeLocale(decodeURIComponent(cookieVal));
        }
      }

      // 2. Check localStorage
      if (!savedLocale) {
        const stored = localStorage.getItem("preferred_language");
        if (stored) {
          savedLocale = normalizeLocale(stored);
        }
      }

      if (savedLocale) {
        setLocaleState((prev) => (prev !== savedLocale ? savedLocale : prev));
      }
    } catch {
      // Ignore client storage exceptions
    }
  }, []);

  // Update HTML lang attribute whenever locale changes
  useEffect(() => {
    const meta = LOCALES_CONFIG[locale] || LOCALES_CONFIG[DEFAULT_LOCALE];
    document.documentElement.lang = meta.htmlLang;
  }, [locale]);

  // Listen for locale_change events from any component
  useEffect(() => {
    function handleLocaleChange(e: Event) {
      const customEvent = e as CustomEvent<{ locale: Locale }>;
      if (customEvent.detail?.locale) {
        setLocaleState((prev) =>
          prev !== customEvent.detail.locale ? customEvent.detail.locale : prev
        );
      }
    }
    window.addEventListener("locale_change", handleLocaleChange);
    return () => window.removeEventListener("locale_change", handleLocaleChange);
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      // Save cookie (1 year expiry)
      const maxAge = 60 * 60 * 24 * 365;
      document.cookie = `${LOCALE_COOKIE_NAME}=${encodeURIComponent(
        newLocale
      )}; path=/; max-age=${maxAge}; SameSite=Lax`;

      // Save localStorage
      localStorage.setItem("preferred_language", newLocale);

      // Update HTML lang
      const meta = LOCALES_CONFIG[newLocale] || LOCALES_CONFIG[DEFAULT_LOCALE];
      document.documentElement.lang = meta.htmlLang;

      // Dispatch window event so all components react immediately
      window.dispatchEvent(
        new CustomEvent("locale_change", { detail: { locale: newLocale } })
      );
    } catch {
      // Ignore
    }
  }, []);

  const messages = useMemo(() => getMessages(locale), [locale]);
  const fallbackMessages = DICTIONARIES[DEFAULT_LOCALE];

  const t: TranslateFunction = useCallback(
    (key, params) => {
      return translateKey(messages, fallbackMessages, key, params);
    },
    [messages, fallbackMessages]
  );

  const contextValue = useMemo(
    () => ({
      locale,
      messages,
      t,
      setLocale,
    }),
    [locale, messages, t, setLocale]
  );

  return (
    <I18nContext.Provider value={contextValue}>{children}</I18nContext.Provider>
  );
}

/**
 * Access the core i18n context.
 */
export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    const fallbackMessages = DICTIONARIES[DEFAULT_LOCALE];
    return {
      locale: DEFAULT_LOCALE,
      messages: fallbackMessages,
      t: (key, params) =>
        translateKey(fallbackMessages, fallbackMessages, key, params),
      setLocale: () => {},
    };
  }
  return context;
}

/**
 * Get active locale and setLocale function.
 */
export function useLocale(): {
  locale: Locale;
  setLocale: (locale: Locale) => void;
} {
  const { locale, setLocale } = useI18n();
  return { locale, setLocale };
}

/**
 * Hook for translating keys, optionally scoped to a namespace.
 *
 * Example:
 * const { t } = useTranslation();
 * t("quotes.newQuote")
 *
 * Scoped:
 * const { t } = useTranslation("quotes");
 * t("newQuote")
 */
export function useTranslation(namespace?: string): {
  t: TranslateFunction;
  locale: Locale;
} {
  const { t, locale } = useI18n();

  const scopedT: TranslateFunction = useCallback(
    (key, params) => {
      const fullKey = namespace ? `${namespace}.${key}` : key;
      return t(fullKey, params);
    },
    [t, namespace]
  );

  return { t: scopedT, locale };
}
