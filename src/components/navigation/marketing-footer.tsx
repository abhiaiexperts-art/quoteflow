"use client";

import Link from "next/link";
import Image from "next/image";
import { CountryLanguageSwitcher } from "@/components/i18n/country-language-switcher";
import { useTranslation } from "@/lib/i18n/context";
import { getLocalizedPath } from "@/lib/i18n/slugs";

export function MarketingFooter() {
  const currentYear = new Date().getFullYear();
  const { t, locale } = useTranslation();

  const homePath = getLocalizedPath("home", locale);
  const quoteSoftwarePath = getLocalizedPath("free-quotation-software", locale);
  const featuresPath = getLocalizedPath("features", locale);
  const pricingPath = getLocalizedPath("pricing", locale);

  return (
    <footer className="px-6 lg:px-8 py-16 bg-[var(--color-surface-dark)] text-[var(--color-on-dark-soft)] border-t border-[var(--color-hairline)] dark:border-[#2e2c29] transition-colors">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-xs">
          {/* Brand Column */}
          <div className="col-span-2 space-y-3">
            <Link href={homePath} className="inline-flex items-center gap-2.5 text-base font-semibold text-[var(--color-on-dark)] group">
              <div className="relative w-7 h-7 rounded-md overflow-hidden ring-1 ring-white/15 shadow-xs shrink-0 bg-[#252a36] transition-transform group-hover:scale-105">
                <Image
                  src="/logo.png"
                  alt="QuoteFlow Logo"
                  width={28}
                  height={28}
                  className="w-full h-full object-cover"
                />
              </div>
              <span>
                Quote<span className="text-[var(--color-primary)]">Flow</span>
              </span>
            </Link>
            <p className="text-xs text-[var(--color-on-dark-soft)] max-w-sm leading-relaxed">
              {t("landing.heroSubtitle")}
            </p>
            <div className="pt-2 flex flex-col gap-1.5">
              <Link
                href={quoteSoftwarePath}
                className="font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1"
              >
                {t("navigation.freeQuoteSoftware")} →
              </Link>
              <div className="flex items-center gap-2 pt-1 text-[11px] text-[var(--color-on-dark-soft)]/80">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>All systems operational & secure</span>
              </div>
            </div>
          </div>

          {/* Product Column */}
          <div className="space-y-2.5">
            <p className="font-bold uppercase tracking-wider text-[var(--color-on-dark)] text-[11px]">
              {t("navigation.features")}
            </p>
            <ul className="space-y-1.5">
              <li>
                <Link href={quoteSoftwarePath} className="hover:text-[var(--color-on-dark)] transition-colors">
                  {t("navigation.freeQuoteSoftware")}
                </Link>
              </li>
              <li>
                <Link href={featuresPath} className="hover:text-[var(--color-on-dark)] transition-colors">
                  {t("navigation.features")}
                </Link>
              </li>
              <li>
                <Link href="/features/quote-tracking" className="hover:text-[var(--color-on-dark)] transition-colors">
                  Quote Tracking
                </Link>
              </li>
              <li>
                <Link href="/features/quote-follow-up" className="hover:text-[var(--color-on-dark)] transition-colors">
                  {t("followups.title")}
                </Link>
              </li>
              <li>
                <Link href={pricingPath} className="hover:text-[var(--color-on-dark)] transition-colors">
                  {t("navigation.pricing")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Templates & Tools */}
          <div className="space-y-2.5">
            <p className="font-bold uppercase tracking-wider text-[var(--color-on-dark)] text-[11px]">
              {t("navigation.templates")} & {t("navigation.tools")}
            </p>
            <ul className="space-y-1.5">
              <li>
                <Link href="/templates" className="hover:text-[var(--color-on-dark)] transition-colors">
                  {t("templates.browseTemplates")}
                </Link>
              </li>
              <li>
                <Link href="/templates/free-business-quotation-template" className="hover:text-[var(--color-on-dark)] transition-colors">
                  {t("templates.businessTitle")}
                </Link>
              </li>
              <li>
                <Link href="/templates/free-freelance-quotation-template" className="hover:text-[var(--color-on-dark)] transition-colors">
                  {t("templates.freelanceTitle")}
                </Link>
              </li>
              <li>
                <Link href="/tools" className="hover:text-[var(--color-on-dark)] transition-colors">
                  {t("tools.title")}
                </Link>
              </li>
              <li>
                <Link href="/tools/free-quotation-generator" className="hover:text-[var(--color-on-dark)] transition-colors">
                  {t("tools.quoteGenerator")}
                </Link>
              </li>
              <li>
                <Link href="/tools/free-invoice-generator" className="hover:text-[var(--color-on-dark)] transition-colors">
                  Free Invoice Generator
                </Link>
              </li>
              <li>
                <Link href="/compare/quoteflow-vs-pandadoc" className="hover:text-[var(--color-on-dark)] transition-colors">
                  QuoteFlow vs PandaDoc
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal Column */}
          <div className="space-y-2.5">
            <p className="font-bold uppercase tracking-wider text-[var(--color-on-dark)] text-[11px]">
              Company & Legal
            </p>
            <ul className="space-y-1.5">
              <li>
                <Link href="/about" className="hover:text-[var(--color-on-dark)] transition-colors font-medium">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--color-on-dark)] transition-colors font-medium">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[var(--color-on-dark)] transition-colors font-medium">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[var(--color-on-dark)] transition-colors font-medium">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/resources/guides/quote-vs-invoice" className="hover:text-[var(--color-on-dark)] transition-colors">
                  Quote vs Invoice Guide
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Global Regional Editions Links */}
        <div className="pt-6 border-t border-[var(--color-on-dark-soft)]/15 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-on-dark)]">
              Regional Editions & Country Quotation Generators
            </p>
            <Link
              href="/countries"
              className="text-[11px] font-semibold text-[var(--color-primary)] hover:underline inline-flex items-center gap-1"
            >
              View All 15+ Supported Countries →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <Link
              href="/free-quotation-generator-us"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇺🇸</span>
              <span>United States (USD)</span>
            </Link>
            <Link
              href="/free-quotation-generator-uk"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇬🇧</span>
              <span>United Kingdom (GBP)</span>
            </Link>
            <Link
              href="/free-quotation-generator-india"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇮🇳</span>
              <span>India (GST · INR)</span>
            </Link>
            <Link
              href="/free-quotation-generator-uae"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇦🇪</span>
              <span>UAE (VAT · AED)</span>
            </Link>
            <Link
              href="/de/angebotssoftware"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇩🇪</span>
              <span>Deutschland (MwSt · EUR)</span>
            </Link>
            <Link
              href="/fr/logiciel-de-devis"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇫🇷</span>
              <span>France (TVA · EUR)</span>
            </Link>
            <Link
              href="/it/software-preventivi"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇮🇹</span>
              <span>Italia (IVA · EUR)</span>
            </Link>
            <Link
              href="/es/es"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇪🇸</span>
              <span>España (IVA · EUR)</span>
            </Link>
            <Link
              href="/es/mx"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇲🇽</span>
              <span>México (IVA · MXN)</span>
            </Link>
            <Link
              href="/es/co"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇨🇴</span>
              <span>Colombia (IVA · COP)</span>
            </Link>
            <Link
              href="/pt-br/software-de-orcamento"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇧🇷</span>
              <span>Brasil (BRL)</span>
            </Link>
            <Link
              href="/countries/ca"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇨🇦</span>
              <span>Canada (CAD)</span>
            </Link>
            <Link
              href="/countries/au"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇦🇺</span>
              <span>Australia (AUD)</span>
            </Link>
            <Link
              href="/countries/sg"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇸🇬</span>
              <span>Singapore (SGD)</span>
            </Link>
            <Link
              href="/countries/jp"
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>🇯🇵</span>
              <span>Japan (JPY)</span>
            </Link>
          </div>
        </div>

        {/* Global Regional Editions & Language Selection Bar */}
        <div className="pt-6 pb-2 border-t border-[var(--color-on-dark-soft)]/15 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-medium text-[var(--color-on-dark)]">Region & Language:</span>
            <CountryLanguageSwitcher variant="footer" />
          </div>

          <div className="flex items-center gap-3 text-xs whitespace-nowrap z-10">
            <Link
              href="/login"
              className="px-3 py-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all font-medium"
            >
              {t("navigation.login")}
            </Link>
            <Link
              href="/signup"
              className="px-3.5 py-1.5 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white transition-all font-medium shadow-xs"
            >
              {t("navigation.signup")}
            </Link>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Direct Legal Links */}
        <div className="pt-6 border-t border-[var(--color-on-dark-soft)]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-[var(--color-on-dark-soft)]">
            <span>© {currentYear} QuoteFlow Inc. All rights reserved.</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-[var(--color-on-dark-soft)]">
            <Link href="/privacy" className="hover:text-[var(--color-on-dark)] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[var(--color-on-dark)] transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/about" className="hover:text-[var(--color-on-dark)] transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-[var(--color-on-dark)] transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
