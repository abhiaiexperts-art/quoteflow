import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { type CountryCode, COUNTRIES_REGISTRY, DEFAULT_COUNTRY, COUNTRY_COOKIE_NAME } from "@/lib/geo/countries";
import { LOCALE_COOKIE_NAME, normalizeLocale } from "@/lib/i18n/config";

/**
 * Next.js Proxy (formerly Middleware in Next.js 16+)
 * Runs on every matched request.
 * Handles auth token refresh, route protection, and intelligent Geo/Language routing.
 */
export async function proxy(request: NextRequest) {
  const response = await updateSession(request);

  // Geo & Country Detection (Runs only if cookie is not yet set)
  if (!request.cookies.has(COUNTRY_COOKIE_NAME)) {
    const geoCountry =
      request.headers.get("x-vercel-ip-country") ||
      request.headers.get("cf-ipcountry") ||
      request.headers.get("x-country-code") ||
      request.headers.get("x-country");

    let detectedCountry: CountryCode = DEFAULT_COUNTRY;
    if (geoCountry && COUNTRIES_REGISTRY[geoCountry.toUpperCase() as CountryCode]) {
      detectedCountry = geoCountry.toUpperCase() as CountryCode;
    } else {
      // Infer from accept-language if available
      const acceptLang = request.headers.get("accept-language");
      if (acceptLang) {
        for (const part of acceptLang.split(",")) {
          const token = part.trim().split(";")[0];
          if (token.includes("-")) {
            const region = token.split("-")[1]?.toUpperCase() as CountryCode;
            if (region && COUNTRIES_REGISTRY[region]) {
              detectedCountry = region;
              break;
            }
          }
        }
      }
    }

    const maxAge = 60 * 60 * 24 * 365; // 1 year
    response.cookies.set(COUNTRY_COOKIE_NAME, detectedCountry, {
      path: "/",
      maxAge,
      sameSite: "lax",
    });
  }

  // Locale Preference Cookie Initialization (if not set)
  if (!request.cookies.has(LOCALE_COOKIE_NAME)) {
    const acceptLang = request.headers.get("accept-language");
    if (acceptLang) {
      const normalized = normalizeLocale(acceptLang);
      const maxAge = 60 * 60 * 24 * 365;
      response.cookies.set(LOCALE_COOKIE_NAME, normalized, {
        path: "/",
        maxAge,
        sameSite: "lax",
      });
    }
  }

  return response;
}

export default proxy;

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico (favicon)
     * - Public assets (svg, png, jpg, etc.)
     * - API webhook routes (they handle their own auth)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
