"use client";

import { useState } from "react";
import { login } from "@/actions/auth";
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);

    try {
      const result = await login(formData);
      if (result && !result.success) {
        setError(result.error || "Login failed");
      }
    } catch {
      // login() calls redirect() on success, which throws in Next.js
      // This is expected behavior — not an error
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Logo / Brand */}
      <div className="text-center mb-8">
        <Link href="/" className="inline-flex flex-col items-center gap-2.5 group">
          <div className="relative w-12 h-12 rounded-xl overflow-hidden ring-1 ring-black/10 dark:ring-white/10 shadow-md bg-[#252a36] transition-transform group-hover:scale-105">
            <Image
              src="/logo.png"
              alt="QuoteFlow Logo"
              width={48}
              height={48}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
            Quote<span className="text-[var(--color-primary)]">Flow</span>
          </h1>
        </Link>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Sign in to your account
        </p>
      </div>

      {/* Login Card */}
      <div className="bg-[var(--color-surface-card)] rounded-[var(--radius-lg)] border border-[var(--color-hairline)] p-8 shadow-[var(--shadow-sm)]">
        {error && (
          <div
            className="mb-4 rounded-[var(--radius-md)] bg-[var(--color-error-bg)] border border-[var(--color-error)]/20 px-4 py-3 text-sm text-[var(--color-error)]"
            role="alert"
            id="login-error"
          >
            {error}
          </div>
        )}

        <form action={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-base outline-none transition-[border-color,box-shadow] duration-[var(--transition-fast)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-[var(--color-ink)]"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] transition-colors"
              >
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              minLength={8}
              className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-base outline-none transition-[border-color,box-shadow] duration-[var(--transition-fast)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            id="login-submit"
            className="w-full h-10 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium transition-colors duration-[var(--transition-fast)] hover:bg-[var(--color-primary-hover)] disabled:bg-[var(--color-primary-disabled)] disabled:text-[var(--color-muted)] disabled:cursor-not-allowed"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>

      {/* Footer link */}
      <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] transition-colors"
        >
          Create one
        </Link>
      </p>
    </>
  );
}
