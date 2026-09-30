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
  type CountryCode,
  type CountryConfig,
  COUNTRIES_REGISTRY,
  DEFAULT_COUNTRY,
  COUNTRY_COOKIE_NAME,
  getAllCountries,
  normalizeCountry,
} from "./countries";

interface GeoContextValue {
  country: CountryConfig;
  countryCode: CountryCode;
  setCountry: (newCountry: CountryCode) => void;
  availableCountries: CountryConfig[];
}

const GeoContext = createContext<GeoContextValue | null>(null);

interface GeoProviderProps {
  children: React.ReactNode;
  initialCountry?: CountryCode;
}

export function GeoProvider({
  children,
  initialCountry = DEFAULT_COUNTRY,
}: GeoProviderProps) {
  const [countryCode, setCountryCode] = useState<CountryCode>(initialCountry);
  const prevInitialCountryRef = useRef(initialCountry);

  // Sync state if initialCountry prop changes from server
  useEffect(() => {
    if (prevInitialCountryRef.current !== initialCountry) {
      prevInitialCountryRef.current = initialCountry;
      setCountryCode(initialCountry);
    }
  }, [initialCountry]);

  // Read saved preference from cookie or localStorage on initial client hydration
  useEffect(() => {
    try {
      let savedCountry: CountryCode | null = null;

      // 1. Check cookie
      const cookieMatch = document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${COUNTRY_COOKIE_NAME}=`));
      if (cookieMatch) {
        const cookieVal = cookieMatch.split("=")[1];
        if (cookieVal) {
          savedCountry = normalizeCountry(decodeURIComponent(cookieVal));
        }
      }

      // 2. Check localStorage if cookie wasn't found
      if (!savedCountry) {
        const stored = localStorage.getItem("preferred_country");
        if (stored) {
          savedCountry = normalizeCountry(stored);
        }
      }

      if (savedCountry) {
        setCountryCode((prev) => (prev !== savedCountry ? savedCountry : prev));
      }
    } catch {
      // Ignore client storage exceptions
    }
  }, []);

  // Listen for country_change events from any switcher or component
  useEffect(() => {
    function handleCountryChange(e: Event) {
      const customEvent = e as CustomEvent<{ country: CountryCode }>;
      if (customEvent.detail?.country) {
        setCountryCode((prev) =>
          prev !== customEvent.detail.country ? customEvent.detail.country : prev
        );
      }
    }
    window.addEventListener("country_change", handleCountryChange);
    return () => window.removeEventListener("country_change", handleCountryChange);
  }, []);

  const setCountry = useCallback((newCountry: CountryCode) => {
    const normalized = normalizeCountry(newCountry);
    setCountryCode(normalized);

    try {
      // Save cookie (1 year expiry)
      const maxAge = 60 * 60 * 24 * 365;
      document.cookie = `${COUNTRY_COOKIE_NAME}=${encodeURIComponent(
        normalized
      )}; path=/; max-age=${maxAge}; SameSite=Lax`;

      // Save localStorage
      localStorage.setItem("preferred_country", normalized);

      // Dispatch window event so components can react across tabs/windows
      window.dispatchEvent(
        new CustomEvent("country_change", { detail: { country: normalized } })
      );
    } catch {
      // Ignore client storage exceptions
    }
  }, []);

  const country = useMemo(
    () => COUNTRIES_REGISTRY[countryCode] || COUNTRIES_REGISTRY[DEFAULT_COUNTRY],
    [countryCode]
  );

  const availableCountries = useMemo(() => getAllCountries(), []);

  const value = useMemo(
    () => ({
      country,
      countryCode,
      setCountry,
      availableCountries,
    }),
    [country, countryCode, setCountry, availableCountries]
  );

  return <GeoContext.Provider value={value}>{children}</GeoContext.Provider>;
}

export function useCountry(): GeoContextValue {
  const context = useContext(GeoContext);
  if (!context) {
    return {
      country: COUNTRIES_REGISTRY[DEFAULT_COUNTRY],
      countryCode: DEFAULT_COUNTRY,
      setCountry: () => {},
      availableCountries: getAllCountries(),
    };
  }
  return context;
}
