"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  FileText,
  Receipt,
  Settings,
  X,
  Home,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "@/lib/i18n/context";

interface SidebarProps {
  organizationName: string;
  userEmail: string;
}

export function DashboardSidebar({ organizationName }: SidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useTranslation();

  const navItems = [
    {
      label: t("navigation.exitToHome"),
      href: "/",
      icon: Home,
    },
    {
      label: t("navigation.dashboard"),
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: t("navigation.customers"),
      href: "/customers",
      icon: Users,
    },
    {
      label: t("navigation.quotes"),
      href: "/quotes",
      icon: FileText,
    },
    {
      label: t("navigation.invoices"),
      href: "/invoices",
      icon: Receipt,
    },
    {
      label: t("navigation.settings"),
      href: "/settings",
      icon: Settings,
    },
  ];

  // Close on route navigation
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Listen to open event from header & Escape key
  useEffect(() => {
    function handleOpen() {
      setMobileOpen(true);
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("open-dashboard-sidebar", handleOpen);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("open-dashboard-sidebar", handleOpen);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden animate-in fade-in duration-200"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 flex flex-col bg-[var(--color-dash-sidebar)] border-r border-[var(--color-border)] shadow-2xl lg:shadow-none transition-transform duration-200 ease-out",
          "lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo + Close */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-[var(--color-border)]">
          <Link href="/dashboard" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8 rounded-lg overflow-hidden ring-1 ring-black/10 dark:ring-white/10 shadow-xs shrink-0 bg-[#252a36] transition-transform group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="QuoteFlow Logo"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-lg font-semibold tracking-tight text-[var(--color-ink)]">
              Quote<span className="text-[var(--color-primary)]">Flow</span>
            </span>
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1 rounded-[var(--radius-sm)] text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)] transition-colors"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Organization name */}
        <div className="px-6 py-3 border-b border-[var(--color-border)]">
          <p className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
            Organization
          </p>
          <p className="text-sm font-medium text-[var(--color-ink)] truncate mt-0.5">
            {organizationName}
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                id={`nav-${item.label.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] text-sm font-medium transition-colors duration-[var(--transition-fast)]",
                  isActive
                    ? "bg-[var(--color-primary)]/8 text-[var(--color-primary)]"
                    : "text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)]"
                )}
              >
                <item.icon className={cn("w-[18px] h-[18px]", isActive ? "text-[var(--color-primary)]" : "")} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-3 py-4 border-t border-[var(--color-border)]">
          <Link
            href="/quotes/new"
            id="nav-new-quote"
            className="flex items-center justify-center gap-2 w-full h-10 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium transition-colors duration-[var(--transition-fast)] hover:bg-[var(--color-primary-hover)]"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Quote
          </Link>
        </div>
      </aside>
    </>
  );
}
