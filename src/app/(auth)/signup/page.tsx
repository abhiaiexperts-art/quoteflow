"use client";

import { useState } from "react";
import { signup } from "@/actions/auth";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);

    const result = await signup(formData);

    if (!result.success) {
      setError(result.error || "Signup failed");
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
  }

  if (success) {
    return (
      <>
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
            Check your email
          </h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            We&apos;ve sent you a confirmation link.
          </p>
        </div>
        <div className="bg-[var(--color-surface-card)] rounded-[var(--radius-lg)] border border-[var(--color-hairline)] p-8 shadow-[var(--shadow-sm)] text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[var(--color-success-bg)] flex items-center justify-center">
            <svg className="w-6 h-6 text-[var(--color-success)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-sm text-[var(--color-body)]">
            Please check your email and click the confirmation link to activate your account.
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
          Create your free account
        </p>
      </div>

      {/* Signup Card */}
      <div className="bg-[var(--color-surface-card)] rounded-[var(--radius-lg)] border border-[var(--color-hairline)] p-8 shadow-[var(--shadow-sm)]">
        {error && (
          <div
            className="mb-4 rounded-[var(--radius-md)] bg-[var(--color-error-bg)] border border-[var(--color-error)]/20 px-4 py-3 text-sm text-[var(--color-error)]"
            role="alert"
            id="signup-error"
          >
            {error}
          </div>
        )}

        <form action={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
            >
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-base outline-none transition-[border-color,box-shadow] duration-[var(--transition-fast)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15"
              placeholder="John Doe"
            />
          </div>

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
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-base outline-none transition-[border-color,box-shadow] duration-[var(--transition-fast)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15"
              placeholder="Min. 8 characters"
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
            >
              Confirm password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-base outline-none transition-[border-color,box-shadow] duration-[var(--transition-fast)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15"
              placeholder="Repeat your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            id="signup-submit"
            className="w-full h-10 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium transition-colors duration-[var(--transition-fast)] hover:bg-[var(--color-primary-hover)] disabled:bg-[var(--color-primary-disabled)] disabled:text-[var(--color-muted)] disabled:cursor-not-allowed"
          >
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-[var(--color-muted-soft)]">
          By creating an account, you agree to our{" "}
          <Link href="/terms" className="text-[var(--color-primary)] hover:underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-[var(--color-primary)] hover:underline">
            Privacy Policy
          </Link>.
        </p>
      </div>

      {/* Footer link */}
      <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
        Already have an account?{" "}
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
