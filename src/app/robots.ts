import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://quoteflow.com";

  return {
    rules: [
      // Standard search engine crawlers
      {
        userAgent: "*",
        allow: [
          "/",
          "/countries/*",
          "/templates/*",
          "/features/*",
          "/tools/*",
          "/resources/*",
          "/compare/*",
          "/pricing",
          "/about",
          "/contact",
          "/llms.txt",
          "/llms-full.txt",
        ],
        disallow: [
          "/dashboard",
          "/dashboard/*",
          "/customers",
          "/customers/*",
          "/quotes",
          "/quotes/*",
          "/settings",
          "/settings/*",
          "/api/*",
          "/auth/*",
        ],
      },
      // AI Search & Generative Engine Crawlers (AEO / GEO optimization)
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
          "Amazonbot",
          "cohere-ai",
          "meta-externalagent",
        ],
        allow: [
          "/",
          "/countries/*",
          "/templates/*",
          "/features/*",
          "/tools/*",
          "/resources/*",
          "/compare/*",
          "/pricing",
          "/llms.txt",
          "/llms-full.txt",
        ],
        disallow: [
          "/dashboard/*",
          "/customers/*",
          "/quotes/*",
          "/settings/*",
          "/api/*",
          "/auth/*",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
