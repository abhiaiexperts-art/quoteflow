import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * Auth layout — minimal centered layout for login/signup pages.
 * No dashboard sidebar, no marketing navbar.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-canvas)] px-4 py-12">
      <div className="w-full max-w-[420px]">{children}</div>
    </div>
  );
}
