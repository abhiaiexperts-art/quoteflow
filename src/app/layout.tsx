import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import { ToastProvider } from "@/components/ui/toast";
import { SchemaOrg, buildWebSiteSchema } from "@/components/seo/schema-org";
import "./globals.css";

import { getServerLocale } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/context";
import { LOCALES_CONFIG } from "@/lib/i18n/config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "QuoteFlow — Professional Quotations & Automated Follow-ups",
    template: "%s | QuoteFlow",
  },
  description:
    "Create professional quotations, leverage AI to improve your proposals, and automate customer follow-ups. Built for small businesses and freelancers.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://quoteflow.com"),
  alternates: {
    canonical: "https://quoteflow.com",
    languages: {
      en: "https://quoteflow.com",
      es: "https://quoteflow.com/es",
      de: "https://quoteflow.com/de",
      "pt-BR": "https://quoteflow.com/pt-br",
      fr: "https://quoteflow.com/fr",
      it: "https://quoteflow.com/it",
      ja: "https://quoteflow.com/ja",
      "x-default": "https://quoteflow.com",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "QuoteFlow",
    title: "QuoteFlow — Free Quotation Software & Automated Follow-ups",
    description:
      "QuoteFlow is free quotation software that helps businesses create, send, track, and manage professional customer quotes online.",
    url: "https://quoteflow.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "QuoteFlow — Free Quotation Software & Automated Follow-ups",
    description:
      "Create professional customer quotes online, leverage AI line items, and automate email follow-ups.",
    creator: "@QuoteFlowApp",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
};

import { getServerCountry } from "@/lib/geo/server";
import { GeoProvider } from "@/lib/geo/context";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getServerLocale();
  const countryConfig = await getServerCountry();
  const htmlLang = LOCALES_CONFIG[locale]?.htmlLang || "en";

  return (
    <html
      lang={htmlLang}
      suppressHydrationWarning
      className={`${inter.variable} ${cormorant.variable} h-full`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const stored = localStorage.getItem('theme');
                const isDark = stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches);
                if (isDark) {
                  document.documentElement.classList.add('dark');
                  document.documentElement.setAttribute('data-theme', 'dark');
                  document.documentElement.style.colorScheme = 'dark';
                } else {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.setAttribute('data-theme', 'light');
                  document.documentElement.style.colorScheme = 'light';
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <SchemaOrg schema={buildWebSiteSchema()} />
        <I18nProvider initialLocale={locale}>
          <GeoProvider initialCountry={countryConfig.code}>
            <ToastProvider>{children}</ToastProvider>
          </GeoProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
