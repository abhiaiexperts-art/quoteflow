"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Globe, Check, ChevronDown, X, Sparkles, MapPin, Search } from "lucide-react";
import {
  type Locale,
  SUPPORTED_LOCALES,
  LOCALES_CONFIG,
} from "@/lib/i18n/config";
import { useLocale } from "@/lib/i18n/context";
import { switchPathLocale } from "@/lib/i18n/slugs";
import { useCountry } from "@/lib/geo/context";
import {
  type CountryCode,
  COUNTRIES_REGISTRY,
  getAllCountries,
} from "@/lib/geo/countries";
import { toast } from "@/components/ui/toast";

interface CountryLanguageSwitcherProps {
  variant?: "navbar" | "footer" | "minimal";
  className?: string;
}

export function CountryLanguageSwitcher({
  variant = "navbar",
  className = "",
}: CountryLanguageSwitcherProps) {
  const { locale, setLocale } = useLocale();
  const { country, setCountry, availableCountries } = useCountry();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listContainerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  // Close on Escape or click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
      setTimeout(() => {
        searchInputRef.current?.focus();
        if (listContainerRef.current) {
          listContainerRef.current.scrollTop = 0;
        }
      }, 50);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Handle country selection: changes country AND automatically switches whole SaaS language!
  function handleSelectCountry(targetCountry: CountryCode) {
    const targetConfig = COUNTRIES_REGISTRY[targetCountry];
    if (!targetConfig) return;

    // 1. Update Country
    setCountry(targetCountry);

    // 2. Automatically update language of whole SaaS according to selected country
    const targetLocale = targetConfig.defaultLocale;
    setLocale(targetLocale);

    // 3. Persist cookies & storage
    try {
      const maxAge = 60 * 60 * 24 * 365;
      document.cookie = `NEXT_COUNTRY=${encodeURIComponent(
        targetCountry
      )}; path=/; max-age=${maxAge}; SameSite=Lax`;
      document.cookie = `NEXT_LOCALE=${encodeURIComponent(
        targetLocale
      )}; path=/; max-age=${maxAge}; SameSite=Lax`;
      localStorage.setItem("preferred_country", targetCountry);
      localStorage.setItem("preferred_language", targetLocale);

      window.dispatchEvent(
        new CustomEvent("country_change", { detail: { country: targetCountry } })
      );
      window.dispatchEvent(
        new CustomEvent("locale_change", { detail: { locale: targetLocale } })
      );
    } catch {}

    setIsOpen(false);
    setSearchQuery("");

    // 4. Update route if on a localized slug
    if (pathname) {
      const newPath = switchPathLocale(pathname, targetLocale);
      if (newPath !== pathname) {
        router.push(newPath);
      }
    }

    // 5. Toast notification
    const langLabel = LOCALES_CONFIG[targetLocale]?.label || "English";
    const msg =
      targetLocale === "ja"
        ? `${targetConfig.flag} ${targetConfig.name} を選択しました（通貨: ${targetConfig.defaultCurrency}、言語: 日本語）`
        : targetLocale === "pt-BR"
        ? `${targetConfig.flag} ${targetConfig.name} selecionado (Moeda: ${targetConfig.defaultCurrency}, Idioma: Português)`
        : targetLocale === "de"
        ? `${targetConfig.flag} ${targetConfig.name} ausgewählt (Währung: ${targetConfig.defaultCurrency}, Sprache: Deutsch)`
        : targetLocale === "fr"
        ? `${targetConfig.flag} ${targetConfig.name} sélectionné (Devise: ${targetConfig.defaultCurrency}, Langue: Français)`
        : targetLocale === "es"
        ? `${targetConfig.flag} ${targetConfig.name} seleccionado (Moneda: ${targetConfig.defaultCurrency}, Idioma: Español)`
        : targetLocale === "it"
        ? `${targetConfig.flag} ${targetConfig.name} selezionato (Valuta: ${targetConfig.defaultCurrency}, Lingua: Italiano)`
        : `${targetConfig.flag} ${targetConfig.name} selected (Currency: ${targetConfig.defaultCurrency}, Language: ${langLabel})`;

    toast.success(msg);
  }

  // Filter countries by search term (supporting smart aliases like "uk", "usa", "america", "britain", etc.)
  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return availableCountries;
    return availableCountries.filter((c) => {
      // Direct matches
      if (c.name.toLowerCase().includes(q)) return true;
      if (c.localName.toLowerCase().includes(q)) return true;
      if (c.code.toLowerCase().includes(q)) return true;
      if (c.defaultCurrency.toLowerCase().includes(q)) return true;
      if ((LOCALES_CONFIG[c.defaultLocale]?.label || "").toLowerCase().includes(q)) return true;
      if (c.aliases?.some((alias) => alias.toLowerCase().includes(q))) return true;

      // Common UK & US variations
      if ((q === "uk" || q === "gb" || q === "britain" || q === "great britain" || q === "england") && c.code === "GB") {
        return true;
      }
      if ((q === "us" || q === "usa" || q === "america" || q === "united states") && c.code === "US") {
        return true;
      }
      if ((q === "uae" || q === "dubai" || q === "emirates") && c.code === "AE") {
        return true;
      }
      if ((q === "japan" || q === "nihon" || q === "nippon" || q === "日本") && c.code === "JP") {
        return true;
      }

      return false;
    });
  }, [availableCountries, searchQuery]);

  const activeLocaleMeta = LOCALES_CONFIG[locale] || LOCALES_CONFIG.en;

  // Localized modal labels based on active locale
  const modalLabels = useMemo(() => {
    switch (locale) {
      case "ja":
        return {
          title: "国・地域を選択",
          subtitle: "言語、通貨、消費税率、各種フォーマットが選択した国に合わせて自動的に最適化されます。",
          searchPlaceholder: "国名、通貨、言語を検索...",
          activeText: "選択中:",
          noResults: "該当する国が見つかりません。",
          buttonTitle: "国と地域・言語を変更",
        };
      case "pt-BR":
        return {
          title: "Selecione seu País",
          subtitle: "O idioma, moeda, impostos e formatos ajustam-se automaticamente ao país escolhido.",
          searchPlaceholder: "Buscar país, moeda ou idioma...",
          activeText: "Ativo:",
          noResults: "Nenhum país encontrado.",
          buttonTitle: "Mudar País e Idioma",
        };
      case "de":
        return {
          title: "Wählen Sie Ihr Land",
          subtitle: "Sprache, Währung, Steuern und Formate passen sich automatisch an das gewählte Land an.",
          searchPlaceholder: "Land, Währung oder Sprache suchen...",
          activeText: "Aktiv:",
          noResults: "Kein Land gefunden.",
          buttonTitle: "Land & Sprache ändern",
        };
      case "fr":
        return {
          title: "Sélectionnez votre pays",
          subtitle: "La langue, devise, taxes et formats s'adaptent automatiquement au pays choisi.",
          searchPlaceholder: "Rechercher pays, devise ou langue...",
          activeText: "Actif :",
          noResults: "Aucun pays trouvé.",
          buttonTitle: "Changer de pays et de langue",
        };
      case "es":
        return {
          title: "Seleccione su País",
          subtitle: "El idioma, moneda, impuestos y formatos se ajustan automáticamente según el país seleccionado.",
          searchPlaceholder: "Buscar país, moneda o idioma...",
          activeText: "Activo:",
          noResults: "No se encontraron países.",
          buttonTitle: "Cambiar País e Idioma",
        };
      case "it":
        return {
          title: "Seleziona il tuo Paese",
          subtitle: "Lingua, valuta, tasse e formati si adattano automaticamente al paese selezionato.",
          searchPlaceholder: "Cerca paese, valuta o lingua...",
          activeText: "Attivo:",
          noResults: "Nessun paese trovato.",
          buttonTitle: "Cambia Paese e Lingua",
        };
      default:
        return {
          title: "Select Your Country",
          subtitle: "Language, currency, taxes, and pricing automatically adjust for your selected country.",
          searchPlaceholder: "Search country, currency, or language...",
          activeText: "Active:",
          noResults: "No countries found.",
          buttonTitle: "Select Country & Language",
        };
    }
  }, [locale]);

  // ========================
  // FOOTER VARIANT
  // ========================
  if (variant === "footer") {
    return (
      <div className={`relative inline-block ${className}`} ref={modalRef}>
        <button
          type="button"
          id="country-selection-footer-btn"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-medium text-[var(--color-on-dark-soft)] hover:text-white transition-colors cursor-pointer"
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          title={modalLabels.buttonTitle}
        >
          <span className="text-sm leading-none">{country.flag}</span>
          <span className="font-semibold text-white">{country.name}</span>
          <span className="text-white/40">·</span>
          <span className="text-[var(--color-primary)] font-medium">
            {country.defaultCurrency}
          </span>
          <ChevronDown className="w-3 h-3 opacity-60 ml-0.5" />
        </button>

        {isOpen && renderModal()}
      </div>
    );
  }

  // ========================
  // NAVBAR / HEADER VARIANT (DEFAULT)
  // ========================
  return (
    <div className={`relative inline-block ${className}`} ref={modalRef}>
      <button
        type="button"
        id="country-selection-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1.5 sm:gap-2 h-8 sm:h-9 px-2.5 sm:px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-soft)] text-xs font-semibold text-[var(--color-ink)] hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)] transition-all cursor-pointer shadow-xs group"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        title={modalLabels.buttonTitle}
      >
        <span className="text-sm leading-none shrink-0 group-hover:scale-110 transition-transform">
          {country.flag}
        </span>
        <span className="hidden sm:inline font-semibold text-xs tracking-tight">
          {country.name}
        </span>
        <span className="sm:hidden font-bold text-xs uppercase">
          {country.code}
        </span>
        <span className="text-[var(--color-muted)] font-normal text-[11px]">|</span>
        <span className="font-mono font-medium text-[11px] text-[var(--color-primary)]">
          {country.defaultCurrency}
        </span>
        <ChevronDown className="w-3 h-3 text-[var(--color-muted)] shrink-0 opacity-70 group-hover:text-[var(--color-primary)] transition-colors" />
      </button>

      {isOpen && renderModal()}
    </div>
  );

  // ========================
  // SHARED MODAL CONTENT
  // ========================
  function renderModal() {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
        <div
          className="relative w-full max-w-xl rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-2xl overflow-hidden text-left flex flex-col max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-hairline)] shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 flex items-center justify-center text-[var(--color-primary)]">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[var(--color-ink)]">
                  {modalLabels.title}
                </h3>
                <p className="text-[11px] text-[var(--color-muted)]">
                  {modalLabels.subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setSearchQuery("");
              }}
              className="p-1.5 rounded-lg text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Active State Banner */}
          <div className="px-5 py-2.5 bg-[var(--color-primary)]/8 border-b border-[var(--color-primary)]/15 flex items-center justify-between text-xs shrink-0">
            <div className="flex items-center gap-2 min-w-0 truncate">
              <Sparkles className="w-3.5 h-3.5 text-[var(--color-primary)] shrink-0" />
              <span className="text-[var(--color-ink)] text-[11px] truncate">
                {modalLabels.activeText} <strong>{country.flag} {country.name}</strong> ({country.defaultCurrency}) · <strong>{activeLocaleMeta.label}</strong>
              </span>
            </div>
            <span className="text-[10px] font-semibold text-[var(--color-primary)] uppercase tracking-wider shrink-0 ml-2">
              {country.tax.taxName} ({country.tax.defaultRate}%)
            </span>
          </div>

          {/* Search Box */}
          <div className="p-3 border-b border-[var(--color-hairline)] bg-[var(--color-surface-soft)]/50 shrink-0">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[var(--color-muted)] absolute left-3 top-2.5" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={modalLabels.searchPlaceholder}
                className="w-full h-8 pl-8 pr-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-2 text-[var(--color-muted)] hover:text-[var(--color-ink)] text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Quick Select Popular Countries Chips */}
          <div className="px-4 sm:px-5 py-2.5 bg-[var(--color-surface-soft)]/50 border-b border-[var(--color-hairline)] flex items-center gap-1.5 overflow-x-auto text-xs no-scrollbar shrink-0">
            <span className="text-[10px] uppercase font-bold text-[var(--color-muted)] shrink-0 mr-1 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[var(--color-primary)]" />
              Quick Pick:
            </span>
            {[
              { code: "US", label: "🇺🇸 US / USA" },
              { code: "GB", label: "🇬🇧 UK" },
              { code: "IN", label: "🇮🇳 India" },
              { code: "JP", label: "🇯🇵 Japan" },
              { code: "CA", label: "🇨🇦 Canada" },
              { code: "AU", label: "🇦🇺 Australia" },
              { code: "DE", label: "🇩🇪 Germany" },
              { code: "AE", label: "🇦🇪 UAE" },
            ].map((item) => {
              const isCur = country.code === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleSelectCountry(item.code as CountryCode)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                    isCur
                      ? "bg-[var(--color-primary)] text-white shadow-xs font-bold"
                      : "bg-[var(--color-surface-card)] hover:bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] text-[var(--color-ink)] hover:border-[var(--color-primary)]/40"
                  }`}
                >
                  <span>{item.label}</span>
                  {isCur && <Check className="w-3 h-3 stroke-[3]" />}
                </button>
              );
            })}
          </div>

          {/* Countries Grid */}
          <div ref={listContainerRef} className="p-4 sm:p-5 overflow-y-auto flex-1">
            {filteredCountries.length === 0 ? (
              <div className="py-8 text-center text-xs text-[var(--color-muted)]">
                {modalLabels.noResults}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {filteredCountries.map((c) => {
                  const isSelected = c.code === country.code;
                  const isPriority = c.code === "US" || c.code === "GB";
                  const langMeta = LOCALES_CONFIG[c.defaultLocale] || LOCALES_CONFIG.en;

                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => handleSelectCountry(c.code)}
                      className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer group ${
                        isSelected
                          ? "bg-[var(--color-primary)]/10 border-[var(--color-primary)] text-[var(--color-ink)] ring-1 ring-[var(--color-primary)]/30 shadow-xs"
                          : isPriority
                          ? "bg-[var(--color-surface-card)] border-[var(--color-primary)]/30 text-[var(--color-ink)] hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-soft)]"
                          : "bg-[var(--color-surface-card)] border-[var(--color-hairline)] text-[var(--color-ink)] hover:border-[var(--color-primary)]/50 hover:bg-[var(--color-surface-soft)]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] flex flex-col items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs">
                          <span className="text-xl leading-none">{c.flag}</span>
                          <span className="text-[9px] font-mono font-bold text-[var(--color-muted)] mt-0.5 uppercase tracking-tight">
                            {c.code === "GB" ? "UK" : c.code}
                          </span>
                        </div>
                        <div className="truncate">
                          <p className="text-xs font-bold text-[var(--color-ink)] truncate flex items-center gap-1.5">
                            <span>
                              {c.code === "US"
                                ? "United States (US / USA)"
                                : c.code === "GB"
                                ? "United Kingdom (UK)"
                                : c.name}
                            </span>
                            {c.localName && c.localName !== c.name && (
                              <span className="text-[10px] font-normal text-[var(--color-muted)] truncate">
                                ({c.localName})
                              </span>
                            )}
                          </p>
                          <p className="text-[10px] text-[var(--color-muted)] mt-0.5 flex items-center gap-1.5">
                            <span className="font-semibold text-[var(--color-primary)]">
                              {c.defaultCurrency}
                            </span>
                            <span>•</span>
                            <span>{c.tax.taxName} {c.tax.defaultRate}%</span>
                            <span>•</span>
                            <span className="text-[var(--color-ink)]/70">{langMeta.label}</span>
                          </p>
                        </div>
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center shrink-0 ml-2 shadow-xs">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}
