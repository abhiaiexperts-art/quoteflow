import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardHeader } from "@/components/dashboard/header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * Dashboard layout — sidebar + header + content area.
 * Protected: redirects to /login if not authenticated.
 */
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch user's organization
  const { data: membership } = await supabase
    .from("organization_members")
    .select("organization_id, role, organizations(id, name, email, currency)")
    .eq("user_id", user.id)
    .maybeSingle();

  const organization = (membership?.organizations as unknown as {
    id: string;
    name: string;
    email: string | null;
    currency: string;
  }) || null;

  return (
    <div className="min-h-screen flex bg-[var(--color-dash-bg)]">
      {/* Sidebar */}
      <DashboardSidebar
        organizationName={organization?.name ?? "My Business"}
        userEmail={user.email ?? ""}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
        <DashboardHeader
          userName={user.user_metadata?.full_name ?? user.email ?? "User"}
        />

        <main className="flex-1 px-3 sm:px-6 lg:px-8 py-4 sm:py-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
