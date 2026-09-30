"use client";

import { useState } from "react";
import { updatePassword } from "@/actions/auth";
import { Lock, Check, AlertCircle, Loader2 } from "lucide-react";

export function PasswordForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const result = await updatePassword(formData);

    setLoading(false);
    if (!result.success) {
      setError(result.error || "Failed to update password");
    } else {
      setSuccess(true);
      form.reset();
      setTimeout(() => setSuccess(false), 5000);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4">
      {error && (
        <div className="flex items-center gap-2 p-3 text-sm text-[var(--color-error)] bg-[var(--color-error-bg)] rounded-[var(--radius-md)] border border-red-200 dark:border-red-900/50">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 p-3 text-sm text-[var(--color-success)] bg-[var(--color-success-bg)] rounded-[var(--radius-md)] border border-emerald-200 dark:border-emerald-900/50">
          <Check className="w-4 h-4 shrink-0" />
          <span>Your password has been updated successfully!</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="new-password" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            New Password <span className="text-red-500">*</span>
          </label>
          <input
            id="new-password"
            name="newPassword"
            type="password"
            required
            minLength={8}
            placeholder="Min. 8 characters"
            className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow]"
          />
        </div>

        <div>
          <label htmlFor="confirm-password" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
            Confirm New Password <span className="text-red-500">*</span>
          </label>
          <input
            id="confirm-password"
            name="confirmPassword"
            type="password"
            required
            minLength={8}
            placeholder="Repeat your new password"
            className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow]"
          />
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 h-10 px-5 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium hover:bg-[var(--color-primary-hover)] transition-colors disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Updating Password...
            </>
          ) : (
            <>
              <Lock className="w-3.5 h-3.5" />
              Update Password
            </>
          )}
        </button>
      </div>
    </form>
  );
}
