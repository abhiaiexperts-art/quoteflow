"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X, Sparkles, Globe, FileText, ChevronRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { CountryLanguageSwitcher } from "@/components/i18n/country-language-switcher";
import { useTranslation } from "@/lib/i18n/context";
import { getLocalizedPath } from "@/lib/i18n/slugs";

interface MarketingNavbarProps {
  user?: { email?: string; name?: string } | null;
  badge?: string;
  createQuoteHref?: string;
}

export function MarketingNavbar({
  user,
  badge,
  createQuoteHref = "/#quote-maker",
}: MarketingNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, locale } = useTranslation();

  // Close mobile menu on Esc key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileMenuOpen(false);
    }
    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const homePath = getLocalizedPath("home", locale);
  const quoteSoftwarePath = getLocalizedPath("free-quotation-software", locale);
  const featuresPath = getLocalizedPath("features", locale);
  const pricingPath = getLocalizedPath("pricing", locale);

  return (
    <nav className="sticky top-0 z-40 h-16 w-full bg-[var(--color-canvas)]/95 backdrop-blur-md border-b border-[var(--color-hairline)] transition-colors">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo & Optional Badge */}
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href={homePath}
            className="text-lg font-semibold tracking-tight text-[var(--color-ink)] shrink-0 flex items-center gap-2.5 group"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="relative w-8 h-8 rounded-lg overflow-hidden ring-1 ring-black/10 dark:ring-white/10 shadow-xs shrink-0 bg-[#252a36] transition-transform group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="QuoteFlow Logo"
                width={32}
                height={32}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <span className="flex items-center">
              <span>Quote</span>
              <span className="text-[var(--color-primary)]">Flow</span>
            </span>
          </Link>
          {badge && (
            <span className="truncate max-w-[130px] sm:max-w-none text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/20">
              {badge}
            </span>
          )}
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-5 text-sm font-medium text-[var(--color-ink)]">
          <Link
            href={quoteSoftwarePath}
            className="text-[var(--color-primary)] font-semibold hover:opacity-85 transition-opacity"
          >
            {t("navigation.freeQuoteSoftware")}
          </Link>
          <Link
            href={featuresPath}
            className="hover:text-[var(--color-primary)] transition-colors"
          >
            {t("navigation.features")}
          </Link>
          <Link
            href="/templates"
            className="hover:text-[var(--color-primary)] transition-colors"
          >
            {t("navigation.templates")}
          </Link>
          <Link
            href="/tools"
            className="hover:text-[var(--color-primary)] transition-colors"
          >
            {t("navigation.tools")}
          </Link>
          <Link
            href="/tools/free-invoice-generator"
            className="hover:text-[var(--color-primary)] transition-colors inline-flex items-center gap-1.5"
          >
            <span>Invoices</span>
            <span className="px-1.5 py-0.2 rounded-full text-[9px] font-extrabold uppercase bg-amber-400/20 text-amber-600 dark:text-amber-400 border border-amber-400/30">
              New
            </span>
          </Link>
          <Link
            href={pricingPath}
            className="hover:text-[var(--color-primary)] transition-colors"
          >
            {t("navigation.pricing")}
          </Link>
        </div>

        {/* Right Section (Theme Toggle + Language Switcher + Actions + Mobile Menu Button) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <CountryLanguageSwitcher variant="navbar" />
          <ThemeToggle />

          {/* Desktop Auth Links */}
          {user ? (
            <Link
              href="/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--color-primary)] hover:underline"
            >
              <span>{t("navigation.dashboard")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <Link
              href="/login"
              className="hidden sm:inline-flex text-xs sm:text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors"
            >
              {t("navigation.login")}
            </Link>
          )}

          {/* Main Action CTA */}
          <Link
            href={createQuoteHref}
            className="inline-flex items-center justify-center h-8 sm:h-9 px-3 sm:px-4 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-xs sm:text-sm font-medium hover:bg-[var(--color-primary-hover)] transition-all shadow-xs"
          >
            <span className="hidden xs:inline">{t("navigation.createQuote")}</span>
            <span className="xs:hidden">{t("common.edit") === "Bearbeiten" ? "Angebot" : "Quote"}</span>
          </Link>

          {/* Mobile Menu Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors focus:outline-none"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Slide-Over Drawer */}
      {mobileMenuOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 top-16 z-30 bg-pink-950/20 backdrop-blur-xs md:hidden animate-in fade-in duration-200"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Dropdown / Drawer Content */}
          <div
            className="fixed top-16 left-0 right-0 z-40 bg-[var(--color-canvas)] border-b border-[var(--color-hairline)] shadow-xl md:hidden max-h-[calc(100vh-4rem)] overflow-y-auto animate-in slide-in-from-top-2 duration-200"
          >
            <div className="px-5 py-6 space-y-5">
              {/* Primary Links */}
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-muted)] px-3 mb-1">
                  {t("navigation.home")} / {t("navigation.features")}
                </p>
                <Link
                  href={homePath}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
                >
                  <span>{t("navigation.home")}</span>
                  <ChevronRight className="w-4 h-4 text-[var(--color-muted)]" />
                </Link>
                <Link
                  href={quoteSoftwarePath}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold text-[var(--color-primary)] hover:bg-[var(--color-surface-soft)] transition-colors"
                >
                  <span>{t("navigation.freeQuoteSoftware")}</span>
                  <ChevronRight className="w-4 h-4 text-[var(--color-primary)]" />
                </Link>
                <Link
                  href={featuresPath}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
                >
                  <span>{t("navigation.features")}</span>
                  <ChevronRight className="w-4 h-4 text-[var(--color-muted)]" />
                </Link>
                <Link
                  href="/templates"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
                >
                  <span>{t("navigation.templates")}</span>
                  <ChevronRight className="w-4 h-4 text-[var(--color-muted)]" />
                </Link>
                <Link
                  href="/tools"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
                >
                  <span>{t("navigation.tools")}</span>
                  <ChevronRight className="w-4 h-4 text-[var(--color-muted)]" />
                </Link>
                <Link
                  href="/tools/free-invoice-generator"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span>Free Invoice Generator</span>
                    <span className="px-1.5 py-0.2 rounded-full text-[9px] font-extrabold uppercase bg-amber-400/20 text-amber-600 dark:text-amber-400">
                      New
                    </span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-[var(--color-muted)]" />
                </Link>
                <Link
                  href={pricingPath}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
                >
                  <span>{t("navigation.pricing")}</span>
                  <ChevronRight className="w-4 h-4 text-[var(--color-muted)]" />
                </Link>
                <Link
                  href="/resources"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
                >
                  <span>Guides & Resources</span>
                  <ChevronRight className="w-4 h-4 text-[var(--color-muted)]" />
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
                >
                  <span>About Us</span>
                  <ChevronRight className="w-4 h-4 text-[var(--color-muted)]" />
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
                >
                  <span>Contact Us</span>
                  <ChevronRight className="w-4 h-4 text-[var(--color-muted)]" />
                </Link>
              </div>

              {/* Country Generators */}
              <div className="pt-2 border-t border-[var(--color-hairline)] space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-muted)] px-3 mb-1 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                  Regional Quote Makers
                </p>
                <div className="grid grid-cols-2 gap-2 px-1">
                  <Link
                    href="/free-quotation-generator-india"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2.5 rounded-lg border border-[var(--color-hairline)] dark:border-[#33302c] bg-white dark:bg-[#22201d] text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-soft)] dark:hover:bg-[#2c2925] transition-colors"
                  >
                    🇮🇳 India (GST)
                  </Link>
                  <Link
                    href="/free-quotation-generator-us"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2.5 rounded-lg border border-[var(--color-hairline)] dark:border-[#33302c] bg-white dark:bg-[#22201d] text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-soft)] dark:hover:bg-[#2c2925] transition-colors"
                  >
                    🇺🇸 US (Sales Tax)
                  </Link>
                  <Link
                    href="/free-quotation-generator-uk"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2.5 rounded-lg border border-[var(--color-hairline)] dark:border-[#33302c] bg-white dark:bg-[#22201d] text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-soft)] dark:hover:bg-[#2c2925] transition-colors"
                  >
                    🇬🇧 UK (VAT)
                  </Link>
                  <Link
                    href="/free-quotation-generator-uae"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2.5 rounded-lg border border-[var(--color-hairline)] dark:border-[#33302c] bg-white dark:bg-[#22201d] text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-soft)] dark:hover:bg-[#2c2925] transition-colors"
                  >
                    🇦🇪 UAE (VAT 5%)
                  </Link>
                </div>
              </div>

              {/* Bottom Auth & CTA Section */}
              <div className="pt-3 border-t border-[var(--color-hairline)] space-y-2.5">
                {user ? (
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full h-11 rounded-[var(--radius-md)] bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] text-sm font-semibold text-[var(--color-primary)]"
                  >
                    <span>Go to Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center h-10 rounded-[var(--radius-md)] border border-[var(--color-hairline)] text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)]"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/signup"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center h-10 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)]"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}

                <Link
                  href={createQuoteHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full h-11 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-colors shadow-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  Create a Quote Now
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
