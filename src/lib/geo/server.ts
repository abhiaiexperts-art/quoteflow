import { cookies, headers } from "next/headers";
import {
  type CountryCode,
  type CountryConfig,
  COUNTRIES_REGISTRY,
  DEFAULT_COUNTRY,
  COUNTRY_COOKIE_NAME,
  normalizeCountry,
} from "./countries";

/**
 * Resolves active country on the server.
 * Priority order:
 * 1. Explicit country passed
 * 2. NEXT_COUNTRY cookie
 * 3. Cloudflare / Vercel Geo headers (cf-ipcountry, x-vercel-ip-country, x-country-code)
 * 4. Accept-Language region inference
 * 5. Default ("US")
 */
export async function getServerCountry(explicitCountry?: string | null): Promise<CountryConfig> {
  if (explicitCountry) {
    const code = normalizeCountry(explicitCountry);
    return COUNTRIES_REGISTRY[code];
  }

  // 1. Check NEXT_COUNTRY cookie
  try {
    const cookieStore = await cookies();
    const cookieVal = cookieStore.get(COUNTRY_COOKIE_NAME)?.value;
    if (cookieVal) {
      const code = normalizeCountry(cookieVal);
      return COUNTRIES_REGISTRY[code];
    }
  } catch {
    // Non-request context
  }

  // 2. Check Geo IP headers
  try {
    const headerStore = await headers();
    const geoCountry =
      headerStore.get("x-vercel-ip-country") ||
      headerStore.get("cf-ipcountry") ||
      headerStore.get("x-country-code") ||
      headerStore.get("x-country");

    if (geoCountry) {
      const code = normalizeCountry(geoCountry);
      if (COUNTRIES_REGISTRY[code]) {
        return COUNTRIES_REGISTRY[code];
      }
    }

    // 3. Fallback: Parse accept-language header (e.g. "en-GB", "es-MX", "pt-BR", "de-DE", "en-IN")
    const acceptLang = headerStore.get("accept-language");
    if (acceptLang) {
      const parts = acceptLang.split(",");
      for (const part of parts) {
        const langRegion = part.trim().split(";")[0]; // e.g. "en-GB"
        if (langRegion.includes("-")) {
          const region = langRegion.split("-")[1]?.toUpperCase();
          if (region && COUNTRIES_REGISTRY[region as CountryCode]) {
            return COUNTRIES_REGISTRY[region as CountryCode];
          }
        }
      }
    }
  } catch {
    // Non-request context
  }

  return COUNTRIES_REGISTRY[DEFAULT_COUNTRY];
}
