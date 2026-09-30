"use client";

import Link from "next/link";
import { logout } from "@/actions/auth";
import { Home, Menu } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useTranslation } from "@/lib/i18n/context";

interface HeaderProps {
  userName: string;
}

export function DashboardHeader({ userName }: HeaderProps) {
  const { t } = useTranslation();

  function handleOpenSidebar() {
    window.dispatchEvent(new CustomEvent("open-dashboard-sidebar"));
  }

  return (
    <header className="sticky top-0 z-30 h-16 flex items-center justify-between px-3 sm:px-6 lg:px-8 bg-[var(--color-dash-card)] border-b border-[var(--color-border)]">
      {/* Mobile sidebar toggle button & quick navigation */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          id="sidebar-toggle"
          onClick={handleOpenSidebar}
          className="p-2 -ml-1 rounded-[var(--radius-md)] text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)] transition-colors lg:hidden cursor-pointer"
          aria-label="Open sidebar menu"
        >
          <Menu className="w-5 h-5 text-[var(--color-ink)]" />
        </button>

        {/* Quick navigation / Home exit */}
        <Link
          href="/"
          id="exit-to-home-btn"
          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-soft)] text-xs font-semibold text-[var(--color-ink)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]/40 transition-colors shadow-xs"
        >
          <Home className="w-3.5 h-3.5 text-[var(--color-primary)]" />
          <span>{t("navigation.exitToHome")}</span>
        </Link>
      </div>

      <div className="flex-1" />

      {/* Right section */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Multilingual Selector */}
        <LanguageSwitcher variant="navbar" />

        {/* Dark / Light Theme Toggle */}
        <ThemeToggle />

        {/* User info */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-[var(--color-ink)] leading-tight max-w-[140px] truncate">
              {userName}
            </p>
          </div>
          <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0 border border-[var(--color-primary)]/20">
            <span className="text-xs font-bold text-[var(--color-primary)]">
              {userName.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>

        {/* Logout */}
        <form action={logout}>
          <button
            type="submit"
            id="logout-button"
            className="text-xs sm:text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
          >
            {t("navigation.logout")}
          </button>
        </form>
      </div>
    </header>
  );
}
