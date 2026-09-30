import type { Locale } from "./config";
import { DEFAULT_LOCALE } from "./config";

import en from "@/messages/en.json";
import es from "@/messages/es.json";
import de from "@/messages/de.json";
import ptBR from "@/messages/pt-BR.json";
import fr from "@/messages/fr.json";
import it from "@/messages/it.json";
import ja from "@/messages/ja.json";

export type Messages = typeof en;

export const DICTIONARIES: Record<Locale, Messages> = {
  en,
  es,
  de,
  "pt-BR": ptBR,
  fr,
  it,
  ja,
};

/**
 * Retrieves the message dictionary for the requested locale, falling back to English.
 */
export function getMessages(locale: Locale): Messages {
  return DICTIONARIES[locale] || DICTIONARIES[DEFAULT_LOCALE];
}

/**
 * Replaces `{placeholder}` tokens in text with provided values.
 */
export function interpolate(
  template: string,
  params?: Record<string, string | number | undefined | null>
): string {
  if (!params) return template;
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key) => {
    const val = params[key];
    return val !== undefined && val !== null ? String(val) : match;
  });
}

/**
 * Looks up a nested translation key (e.g., "quotes.newQuote" or "common.save").
 * Automatically falls back to English if the key is missing or empty in the active locale.
 */
export function translateKey(
  messages: Messages,
  fallbackMessages: Messages,
  key: string,
  params?: Record<string, string | number | undefined | null>
): string {
  const parts = key.split(".");

  // 1. Traverse active locale dictionary
  let current: unknown = messages;
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      current = undefined;
      break;
    }
  }

  // 2. If found valid string, return interpolated
  if (typeof current === "string" && current.trim() !== "") {
    return interpolate(current, params);
  }

  // 3. Fallback to base English
  let fallback: unknown = fallbackMessages;
  for (const part of parts) {
    if (fallback && typeof fallback === "object" && part in fallback) {
      fallback = (fallback as Record<string, unknown>)[part];
    } else {
      fallback = undefined;
      break;
    }
  }

  if (typeof fallback === "string" && fallback.trim() !== "") {
    return interpolate(fallback, params);
  }

  // 4. Safe last resort (e.g. "quoteDetails" -> "Quote Details")
  const lastPart = parts[parts.length - 1];
  return lastPart.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase());
}
