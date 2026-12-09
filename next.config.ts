import type { NextConfig } from "next";
import { NOINDEX_HEADER, isNonProductionDeployment } from "./lib/seo/deploymentEnv";

const nextConfig: NextConfig = {
  // Lint runs as its own step (`npm run lint`, ESLint CLI). The codebase has
  // historical findings, so keep `next build` behaving as it did before ESLint
  // was installed instead of failing deploys on them.
  eslint: { ignoreDuringBuilds: true },
  // Do not advertise the framework in an `X-Powered-By: Next.js` header.
  // Other security headers (CSP, HSTS preload, etc.) need a separate,
  // staged rollout; see the SEO Phase 0 report.
  poweredByHeader: false,
  images: {
    remotePatterns : [{
      protocol : 'https',
      hostname: 'firebasestorage.googleapis.com',
      port:''
    }]
  },
  async headers() {
    // Preview / development deployments must never be indexed (covers custom
    // branch domains, where Vercel drops its automatic noindex header).
    // Production and builds without VERCEL_ENV emit nothing here.
    if (!isNonProductionDeployment()) return [];
    return [{ source: "/:path*", headers: [NOINDEX_HEADER] }];
  },
  async redirects() {
    // Legacy category slugs ending in ".js" match the middleware's static-file
    // exclusion, so they never reach clerkMiddleware and the page 500s. They
    // must be redirected here, before middleware and rendering. Other slug
    // variants (case, spaces) are 308'd by the pages (lib/seo/categories.ts).
    return [
      { source: "/interview/language-specific/node.js", destination: "/interview/language-specific/node", permanent: true },
      { source: "/interview/language-specific/node.js/:filter", destination: "/interview/language-specific/node/:filter", permanent: true },
      { source: "/interview/language-specific/next.js", destination: "/interview/language-specific/next", permanent: true },
      { source: "/interview/language-specific/next.js/:filter", destination: "/interview/language-specific/next/:filter", permanent: true },
    ];
  },
};

export default nextConfig;
