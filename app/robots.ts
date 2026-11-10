import { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/site";

// The AI-crawler groups below are an intentional policy decision and are
// unchanged by the Phase 1 SEO work. Only host/path correctness was fixed.

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/blog",
          "/blog/*",
          "/interview",
          "/interview/*",
          "/code-challenge",
          "/pricing",
          "/contact",
          "/privacy-policy",
          "/terms-conditions",
          "/disclaimer",
        ],
        disallow: [
          "/admin",
          "/admin/*",
          "/api",
          "/api/*",
          "/sign-in",
          "/sign-in/*",
          "/sign-up",
          "/sign-up/*",
          "/profile",
          "/profile/*",
          "/billing",
          "/billing/*",
          "/hub",
          "/hub/*",
          "/ai",
          "/ai/*",
          // Auth-gated "share a question" forms (redirect to sign-in).
          "/interview/by-profession/new",
          "/interview/language-specific/new",
        ],
      },
      {
        userAgent: "GPTBot",
        disallow: "/",
      },
      {
        userAgent: "ChatGPT-User",
        disallow: "/",
      },
      {
        userAgent: "Google-Extended",
        disallow: "/",
      },
      {
        userAgent: "CCBot",
        disallow: "/",
      },
      {
        userAgent: "anthropic-ai",
        disallow: "/",
      },
      {
        userAgent: "Claude-Web",
        disallow: "/",
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}