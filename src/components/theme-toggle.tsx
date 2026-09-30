"use client";

import { useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};

  window.addEventListener("quoteflow-theme-change", callback);
  window.addEventListener("storage", callback);

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener("change", callback);
  }

  return () => {
    window.removeEventListener("quoteflow-theme-change", callback);
    window.removeEventListener("storage", callback);
    if (mediaQuery.removeEventListener) {
      mediaQuery.removeEventListener("change", callback);
    }
  };
}

function getSnapshot(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  try {
    const stored = localStorage.getItem("theme");
    if (stored === "dark" || stored === "light") return stored;
    if (document.documentElement.classList.contains("dark")) return "dark";
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
  } catch {}
  return "light";
}

function getServerSnapshot(): "light" | "dark" {
  return "light";
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    const isDark = next === "dark";

    try {
      if (isDark) {
        document.documentElement.classList.add("dark");
        document.documentElement.setAttribute("data-theme", "dark");
        document.documentElement.style.colorScheme = "dark";
      } else {
        document.documentElement.classList.remove("dark");
        document.documentElement.setAttribute("data-theme", "light");
        document.documentElement.style.colorScheme = "light";
      }

      localStorage.setItem("theme", next);
      window.dispatchEvent(
        new CustomEvent("quoteflow-theme-change", { detail: { theme: next } })
      );
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      id="theme-toggle-btn"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className={`relative inline-flex items-center justify-center p-2 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] hover:bg-[var(--color-surface-soft)] text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-all cursor-pointer shadow-xs ${className}`}
    >
      {theme === "light" ? (
        <Moon className="w-4 h-4 transition-transform duration-200 hover:-rotate-12 text-[var(--color-ink)]" />
      ) : (
        <Sun className="w-4 h-4 text-amber-400 transition-transform duration-200 hover:rotate-45" />
      )}
    </button>
  );
}
