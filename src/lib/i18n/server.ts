import { cookies, headers } from "next/headers";
import {
  type Locale,
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  normalizeLocale,
} from "./config";
import {
  type Messages,
  getMessages,
  translateKey,
  DICTIONARIES,
} from "./dictionaries";

/**
 * Resolves the active locale on the server.
 * Priority order:
 * 1. Explicit locale passed into helper
 * 2. NEXT_LOCALE cookie
 * 3. Accept-Language request header
 * 4. Default ("en")
 */
export async function getServerLocale(explicitLocale?: string | null): Promise<Locale> {
  if (explicitLocale) {
    return normalizeLocale(explicitLocale);
  }

  try {
    const cookieStore = await cookies();
    const cookieVal = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
    if (cookieVal) {
      return normalizeLocale(cookieVal);
    }
  } catch {
    // cookies() may throw in non-request contexts (e.g. static generation)
  }

  try {
    const headerStore = await headers();
    const acceptLang = headerStore.get("accept-language");
    if (acceptLang) {
      return normalizeLocale(acceptLang);
    }
  } catch {
    // headers() may throw in non-request contexts
  }

  return DEFAULT_LOCALE;
}

/**
 * Returns a server-side translation helper for the active or specified locale.
 */
export async function getServerTranslations(localeOverride?: Locale) {
  const locale = localeOverride || (await getServerLocale());
  const messages: Messages = getMessages(locale);
  const fallbackMessages: Messages = DICTIONARIES[DEFAULT_LOCALE];

  const t = (
    key: string,
    params?: Record<string, string | number | undefined | null>
  ): string => {
    return translateKey(messages, fallbackMessages, key, params);
  };

  return { t, locale, messages };
}
