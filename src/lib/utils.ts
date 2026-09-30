import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines class names with Tailwind merge support.
 * Prevents conflicting Tailwind classes from both being applied.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats a number as currency.
 * Defaults to INR but supports any locale/currency.
 */
const LOCALE_MAP: Record<string, string> = {
  en: "en-US",
  es: "es-ES",
  de: "de-DE",
  "pt-br": "pt-BR",
  "pt-BR": "pt-BR",
  pt: "pt-BR",
  fr: "fr-FR",
  it: "it-IT",
  hi: "hi-IN",
};

const CURRENCY_LOCALES: Record<string, string> = {
  INR: "en-IN",
  USD: "en-US",
  EUR: "de-DE",
  GBP: "en-GB",
  BRL: "pt-BR",
  MXN: "es-MX",
  AED: "en-AE",
  CAD: "en-CA",
  AUD: "en-AU",
};

export function formatCurrency(
  amount: number,
  currency: string = "USD",
  locale?: string
): string {
  // If locale passed, prioritize formatting with user's language while preserving currency
  const normalizedLocale = locale ? LOCALE_MAP[locale.toLowerCase()] || locale : undefined;
  const chosenLocale = normalizedLocale || CURRENCY_LOCALES[currency.toUpperCase()] || "en-US";
  
  try {
    return new Intl.NumberFormat(chosenLocale, {
      style: "currency",
      currency: currency.toUpperCase(),
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

/**
 * Formats a date for display according to active locale.
 */
export function formatDate(
  date: string | Date,
  locale: string = "en"
): string {
  const chosenLocale = LOCALE_MAP[locale.toLowerCase()] || locale || "en-US";
  try {
    return new Intl.DateTimeFormat(chosenLocale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(date));
  } catch {
    return String(date);
  }
}

/**
 * Formats a date with time according to active locale.
 */
export function formatDateTime(
  date: string | Date,
  locale: string = "en"
): string {
  const chosenLocale = LOCALE_MAP[locale.toLowerCase()] || locale || "en-US";
  try {
    return new Intl.DateTimeFormat(chosenLocale, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  } catch {
    return String(date);
  }
}

/**
 * Generates a URL-safe slug from a string.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Truncates a string to a maximum length with ellipsis.
 */
export function truncate(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "…";
}

/**
 * Returns a human-readable relative time string.
 */
export function timeAgo(date: string | Date): string {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now.getTime() - past.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHour < 24) return `${diffHour}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;
  return formatDate(date);
}

/**
 * Safe JSON parse that returns null on failure.
 */
export function safeJsonParse<T>(json: string): T | null {
  try {
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}
