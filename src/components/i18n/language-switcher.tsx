"use client";

import React, { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Globe, Check, ChevronDown } from "lucide-react";
import {
  type Locale,
  SUPPORTED_LOCALES,
  LOCALES_CONFIG,
} from "@/lib/i18n/config";
import { useLocale } from "@/lib/i18n/context";
import { switchPathLocale } from "@/lib/i18n/slugs";

interface LanguageSwitcherProps {
  variant?: "navbar" | "footer" | "settings" | "minimal";
  className?: string;
  showLabel?: boolean;
}

export function LanguageSwitcher({
  variant = "navbar",
  className = "",
  showLabel = true,
}: LanguageSwitcherProps) {
  const { locale, setLocale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  // Close dropdown on click outside or escape key
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const activeMeta = LOCALES_CONFIG[locale] || LOCALES_CONFIG.en;

  function handleSelectLanguage(targetLocale: Locale) {
    if (targetLocale === locale) {
      setIsOpen(false);
      return;
    }

    // 1. Update i18n state and persist cookie / localStorage
    setLocale(targetLocale);
    setIsOpen(false);

    // 2. If on a marketing or localized public page, navigate to equivalent URL
    if (pathname) {
      const newPath = switchPathLocale(pathname, targetLocale);
      if (newPath !== pathname) {
        router.push(newPath);
      }
    }
  }

  // Variant for Settings / Form Select
  if (variant === "settings") {
    return (
      <div className={`relative ${className}`}>
        <select
          id="preferred-language-select"
          value={locale}
          onChange={(e) => handleSelectLanguage(e.target.value as Locale)}
          className="w-full h-10 px-3.5 pr-8 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow] cursor-pointer appearance-none"
        >
          {SUPPORTED_LOCALES.map((code) => {
            const item = LOCALES_CONFIG[code];
            return (
              <option key={code} value={code}>
                {item.label}
              </option>
            );
          })}
        </select>
        <ChevronDown className="w-4 h-4 text-[var(--color-muted)] absolute right-2.5 top-3 pointer-events-none" />
      </div>
    );
  }

  // Variant for Footer
  if (variant === "footer") {
    return (
      <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-medium text-[var(--color-on-dark-soft)] hover:text-white transition-colors cursor-pointer"
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <Globe className="w-3.5 h-3.5 text-[var(--color-primary)]" />
          <span>{activeMeta.label}</span>
          <ChevronDown className="w-3 h-3 opacity-60" />
        </button>

        {isOpen && (
          <div className="absolute left-0 bottom-full mb-2 w-48 rounded-xl bg-[#1c1a17] border border-white/10 shadow-2xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
            {SUPPORTED_LOCALES.map((code) => {
              const item = LOCALES_CONFIG[code];
              const isSelected = code === locale;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleSelectLanguage(code)}
                  className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors ${
                    isSelected
                      ? "text-white font-semibold bg-white/10"
                      : "text-zinc-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-sm">{item.flag}</span>
                    <span>{item.label}</span>
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[var(--color-primary)]" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Standard Navbar / Header Switcher
  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      <button
        type="button"
        id="language-switcher-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-soft)] text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-primary)]/40 hover:text-[var(--color-primary)] transition-all cursor-pointer shadow-xs"
        aria-expanded={isOpen}
        aria-haspopup="true"
        title="Select Language"
      >
        <Globe className="w-3.5 h-3.5 text-[var(--color-primary)] shrink-0" />
        {showLabel && (
          <span className="hidden sm:inline font-medium">
            {activeMeta.label}
          </span>
        )}
        <ChevronDown className="w-3 h-3 text-[var(--color-muted)] shrink-0 opacity-70" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1.5 w-52 rounded-[var(--radius-lg)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-1.5 border-b border-[var(--color-hairline)] mb-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-muted)]">
              Select Language
            </p>
          </div>

          <div className="max-h-64 overflow-y-auto py-0.5">
            {SUPPORTED_LOCALES.map((code) => {
              const item = LOCALES_CONFIG[code];
              const isSelected = code === locale;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleSelectLanguage(code)}
                  className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors ${
                    isSelected
                      ? "text-[var(--color-primary)] font-semibold bg-[var(--color-primary)]/10"
                      : "text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-sm">{item.flag}</span>
                    <span>{item.label}</span>
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[var(--color-primary)]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
