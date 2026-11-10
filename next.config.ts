import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns : [{
      protocol : 'https',
      hostname: 'firebasestorage.googleapis.com',
      port:''
    }]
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
