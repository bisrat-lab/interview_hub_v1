import { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/site";
import { robotsRules } from "@/lib/seo/robotsPolicy";
import { isNonProductionDeployment } from "@/lib/seo/deploymentEnv";

// Crawler policy and rationale: lib/seo/robotsPolicy.ts
export default function robots(): MetadataRoute.Robots {
  if (isNonProductionDeployment()) {
    // Preview: no sitemap advertised, and crawling stays allowed on purpose so
    // crawlers can fetch pages and see the X-Robots-Tag noindex header
    // (a Disallow would hide it and could leave bare URLs indexed).
    return { rules: { userAgent: "*", allow: "/" } };
  }
  return {
    rules: robotsRules(),
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
