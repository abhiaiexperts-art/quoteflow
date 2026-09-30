import { createClient } from "@/lib/supabase/server";
import { SettingsForm } from "@/components/settings/settings-form";
import { PasswordForm } from "@/components/settings/password-form";
import type { Metadata } from "next";
import type { Organization } from "@/types";

export const metadata: Metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const supabase = await createClient();

  const { data: membership } = await supabase
    .from("organization_members")
    .select("organization_id, role, organizations(*)")
    .single();

  const org = (membership?.organizations as unknown as Organization) ?? null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-ink)] tracking-tight">
          Settings
        </h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Manage your business profile, quote preferences, and account security
        </p>
      </div>

      {/* Business Profile Card */}
      <div className="bg-[var(--color-dash-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] overflow-hidden shadow-[var(--shadow-sm)]">
        <div className="px-6 py-4 border-b border-[var(--color-border)]">
          <h2 className="text-base font-semibold text-[var(--color-ink)]">
            Business Profile
          </h2>
          <p className="text-sm text-[var(--color-muted)] mt-0.5">
            This information will appear on your quotations, client links, and emails.
          </p>
        </div>

        <SettingsForm organization={org} />
      </div>

      {/* Security & Password Card */}
      <div className="bg-[var(--color-dash-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] overflow-hidden shadow-[var(--shadow-sm)]">
        <div className="px-6 py-4 border-b border-[var(--color-border)]">
          <h2 className="text-base font-semibold text-[var(--color-ink)]">
            Account Security & Password
          </h2>
          <p className="text-sm text-[var(--color-muted)] mt-0.5">
            Update your account password to keep your business workspace secure.
          </p>
        </div>

        <PasswordForm />
      </div>
    </div>
  );
}
