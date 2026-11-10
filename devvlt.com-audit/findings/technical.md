# Technical SEO findings - www.devvlt.com (2026-11-04)
Score: 58/100

## Critical
1. Blog post canonical points to the homepage. /blog/<slug> renders canonical=https://devvlt.com. generateMetadata in app/(root)/blog/[slug]/page.tsx sets openGraph.url but no alternates.canonical, so it inherits app/layout.tsx:33. Fix: add alternates:{canonical:`https://www.devvlt.com/blog/${slug}`}.
2. Soft-404s with indexable 200: /interview/language-specific/zzzz returns 200, title "Zzzz Interview Questions", robots "index, follow". /interview/by-profession/mobile/zzzz returns 200 with title "Not Found". Fix: call notFound() in [category]/[filter]/[role] pages when the slug is not in tech/professions, and set dynamicParams=false. Also the "data" and "analytics" language slugs look generic, so verify they are real.

## High
3. Non-www/www mismatch. Every canonical, og:url, sitemap <loc>, robots Sitemap: line and metadataBase (app/layout.tsx:21, app/sitemap.ts baseUrl, app/robots.ts, lib/seo/metadata-generator.ts:85,150,178) uses https://devvlt.com. The site serves on www and 308s non-www to www. Result: canonicals point at a redirecting URL and 150 sitemap URLs are redirects. Fix: replace the host with https://www.devvlt.com everywhere (one SITE_URL const), or flip the redirect so the apex is canonical. Pick one.
4. Clerk DEVELOPMENT instance in production (dev-browser-missing handshake, 307 chain for cookieless clients). Fix: switch to a production Clerk instance (pk_live/sk_live), custom domain. Googlebot gets 200 but users, Bing and other crawlers hit the handshake chain.
5. middleware.ts isSearchBot() returns before admin/auth checks. A spoofed "Googlebot" UA gets 200 on /admin (title "DevVlt Admin Dashboard") and /hub. Fix: verify bots by reverse DNS or drop the bypass (public routes already need none); keep auth.protect() for /admin regardless of UA.
6. No caching: HTML has Cache-Control private, no-cache, no-store, x-vercel-cache MISS. Likely caused by Clerk middleware and dynamic rendering (headers/auth). Pages are 55-260 KB. Hurts TTFB/LCP. Fix: make public pages static/ISR (avoid calling auth() in the public layout, move ClerkProvider dynamic parts to client), and set s-maxage via ISR.

## Medium
7. Security headers: only HSTS (max-age=63072000, no includeSubDomains/preload). Missing CSP, X-Frame-Options/frame-ancestors, X-Content-Type-Options, Referrer-Policy, Permissions-Policy. Fix: add headers() in next.config.ts (nosniff, SAMEORIGIN, strict-origin-when-cross-origin, a restrictive Permissions-Policy, a CSP allowing Clerk/Firebase/Monaco).
8. Duplicate brand in titles: "Html Interview Questions - DevVlt | DevVlt", "Zzzz ... | DevVlt". Fix: drop the suffix in the metadata-generator title or set a layout title.template once. Also "Html" should be "HTML", and some titles carry a hard-coded "(2025)".
9. Pages are large (language pages 150-160 KB; home 258 KB), with the same /interview tree repeated. Check the amount of inline RSC payload.
10. robots.txt blocks Google-Extended, GPTBot, CCBot, anthropic-ai, Claude-Web, ChatGPT-User: this removes visibility in AI answers/Gemini training; consider allowing OAI-SearchBot/ChatGPT-User/PerplexityBot for citation. Intentional policy decision.
11. Sitemap has 79 by-profession and 55 language URLs, but only 2 blog posts; lastModified for static pages is new Date() (always "now", which erodes trust) - use real dates. Remove changeFrequency/priority (ignored).
12. Internal links are relative (good), but absolute links (logo/home) use https://devvlt.com (2 on home) so they redirect; fix with item 3.

## Low
13. Junk URL handling is OK: /zz-junk-123 returns 404 with noindex; /blog/zzzz returns 404; /Blog returns 404 (case sensitive, fine). Note the 404 page has two robots metas ("noindex" and "noindex, nofollow"): dedupe.
14. Trailing slash: /blog/ 308 to /blog (consistent, no-slash). HTTP -> HTTPS -> www works (http://www gives 308 to https). HSTS present.
15. Viewport: width=device-width, initial-scale=1, maximum-scale=5 (acceptable). html lang="en", single h1 on home.
16. JS rendering: content is server-rendered (200 with full HTML for Googlebot; not an SPA shell). Structured data present (ld+json: 6 blocks on home, 4 on profession page).

## Passes
Status codes 200 on 17/17 sampled indexable pages; no stray noindex on public pages; /hub has noindex,follow; canonical self-referencing path on all interview/difficulty/type pages (apart from the host issue); robots.txt allows crawling of content and disallows admin/api/sign-in/hub/ai.

## Canonical sample (www URL -> canonical)
/ -> https://devvlt.com ; /blog, /pricing, /interview, language-specific/{html,react,data}, by-profession/mobile(/senior), language-specific/html/technical, difficulty/{easy,medium,hard}, type/{technical,behavioral}: all self-path on non-www. Blog posts (2 of 2): -> https://devvlt.com (WRONG).
