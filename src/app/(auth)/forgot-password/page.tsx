"use client";

import { useState } from "react";
import { forgotPassword } from "@/actions/auth";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);

    const result = await forgotPassword(formData);

    if (!result.success) {
      setError(result.error || "Failed to send reset email");
    } else {
      setSuccess(true);
    }

    setLoading(false);
  }

  if (success) {
    return (
      <>
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
            Check your email
          </h1>
        </div>
        <div className="bg-[var(--color-surface-card)] rounded-[var(--radius-lg)] border border-[var(--color-hairline)] p-8 shadow-[var(--shadow-sm)] text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[var(--color-info-bg)] flex items-center justify-center">
            <svg className="w-6 h-6 text-[var(--color-info)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-sm text-[var(--color-body)]">
            If an account exists with that email, we&apos;ve sent a password reset link.
          </p>
          <Link
            href="/login"
            className="inline-block mt-4 text-sm font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
          >
            Back to sign in
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="text-center mb-8">
        <Link href="/" className="inline-block">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
            Quote<span className="text-[var(--color-primary)]">Flow</span>
          </h1>
        </Link>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Reset your password
        </p>
      </div>

      <div className="bg-[var(--color-surface-card)] rounded-[var(--radius-lg)] border border-[var(--color-hairline)] p-8 shadow-[var(--shadow-sm)]">
        {error && (
          <div
            className="mb-4 rounded-[var(--radius-md)] bg-[var(--color-error-bg)] border border-[var(--color-error)]/20 px-4 py-3 text-sm text-[var(--color-error)]"
            role="alert"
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

          <button
            type="submit"
            disabled={loading}
            className="w-full h-10 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium transition-colors duration-[var(--transition-fast)] hover:bg-[var(--color-primary-hover)] disabled:bg-[var(--color-primary-disabled)] disabled:text-[var(--color-muted)] disabled:cursor-not-allowed"
          >
            {loading ? "Sending…" : "Send reset link"}
          </button>
        </form>
      </div>

      <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
        Remember your password?{" "}
        <Link
          href="/login"
          className="font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] transition-colors"
        >
          Sign in
        </Link>
      </p>
    </>
  );
}
