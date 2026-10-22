import { createClient } from "@/lib/supabase/server";
import { buildInternationalMetadata } from "@/lib/i18n/hreflang";
import { HomeLanding } from "@/components/home/home-landing";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QuoteFlow — AI Quotation & Tax Invoice Generator Software",
  description:
    "Create professional client quotes and tax invoices in seconds with AI assistance, multi-currency support, digital signatures, and automated follow-ups.",
  ...buildInternationalMetadata({
    conceptKey: "home",
    currentLocale: "en",
    canonicalPath: "/",
  }).alternates,
};

/**
 * Landing page — Marketing homepage for QuoteFlow.
 * Uses HomeLanding client wrapper to provide instantaneous real-time translation,
 * country presets, dynamic pricing, and unified region switcher synchronization.
 */
export default async function HomePage() {
  let user: { email?: string; name?: string } | null = null;
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (data?.user) {
      user = {
        email: data.user.email,
        name: data.user.user_metadata?.full_name || data.user.email?.split("@")[0],
      };
    }
  } catch {}

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "QuoteFlow",
    "operatingSystem": "All (Web-based)",
    "applicationCategory": "BusinessApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
    },
    "description":
      "QuoteFlow is an AI-powered quotation, tax invoice generator, and automated follow-up SaaS platform for freelancers, agencies, and small businesses.",
  };

  return (
    <>
      {/* Schema.org Structured Data for SEO / GEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeLanding user={user} />
    </>
  );
}
