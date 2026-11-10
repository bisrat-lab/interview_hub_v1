# Performance findings: devvlt.com (lab, Lighthouse 13.6.0, 2026-11-04)

Lab only (no CrUX/PSI key). Mobile = Lighthouse default throttling; desktop = desktop preset. Two runs in parallel, one pass each, so treat as indicative. /interview and the JS lesson page showed highly variable TTFB (0.03 to 6.5 s) across runs.

| Page | Mobile score | LCP | TBT | CLS | Desktop score | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| / | 69 | 6.2s | 120ms | 0.002 | 83 | 2.0s | 0 | 0.01 |
| /interview | 60 | 5.6s | 90ms | 0.008 | 55 | 10.6s (TTFB 6.5s) | 0 | 0.001 |
| /interview/language-specific/javascript/easy | 81 | 2.8s (TTFB 3.5s) | 110ms | 0.002 | 55 | 8.8s (TTFB 5.6s) | 0 | 0.005 |
| /blog | 76 | 5.9s | 100ms | 0.002 | 86 | 1.6s | 0 | 0.005 |
| /code-challenge | 62 | 3.6s | 470ms | 0.003 | 76 | 1.9s | 50ms | 0.011 |

Overall estimate: ~68/100 (mobile ~70, desktop ~71). CLS passes everywhere. LCP fails on mobile for 3 of 5 pages. INP not measurable in lab; TBT is the proxy (only /code-challenge mobile is elevated).
curl TTFB: / 0.29s, /interview 0.24s (warm). Lab TTFB spikes show cold/uncached renders.
HTML: cache-control private, no-cache, no-store; x-vercel-cache MISS; x-clerk-auth-status header present.

## Findings
1. HIGH - No edge cache, intermittent multi-second TTFB. clerkMiddleware (middleware.ts) runs on every page and makes all routes dynamic, so the `revalidate = 3600` exports on /interview/* pages are defeated (HTML still no-store). Fix: narrow the middleware matcher to /admin, /api, /profile, /ai, /hub, /billing and the creation routes (currently the matcher covers everything except static files and all public routes are listed only to be allowed); avoid auth()/headers()/cookies() reads in public layouts; keep ClerkProvider but see #3. Then public pages become ISR/static and TTFB drops to the tens of ms.
2. HIGH - LCP element render delay is large on mobile (home 1.5s, code-challenge 2.7s after TTFB). LCP is a text paragraph (`p.lp-enter`, animated entrance class) on home, so an entrance animation/opacity delay plus render-blocking CSS delays it. Fix: do not animate the LCP element (remove lp-enter/animate-fade-in-up from hero H1/p), inline critical CSS.
3. HIGH - Render-blocking CSS: 3 Next CSS files plus a Google Fonts stylesheet (DM Sans + IBM Plex Sans via @import url(fonts.googleapis.com) on line 2 of app/globals.css) - Lighthouse estimates 1.0-1.1s mobile savings. Fix: replace with next/font/google (already used for Geist) for DM Sans and IBM Plex Sans, remove the @import, and consolidate CSS.
4. HIGH - /code-challenge: 1.67MB JS transferred (6.1MB raw), 3.2MB total, TBT 470ms, SI 10.4s. Monaco loads from cdn.jsdelivr.net (editor.main.js ~1MB transfer, 670ms bootup) via @monaco-editor/react default loader, directly in components/CodeChallenge.tsx. Fix: `next/dynamic(() => import("./CodeEditor"), {ssr:false, loading: skeleton})` with fixed-height placeholder, load Monaco on intersection/first interaction, show a lightweight textarea/preview first, configure the loader to self-host or preconnect to cdn.jsdelivr.net; use font-display for codicon.ttf (200ms).
5. MEDIUM - Clerk JS (clerk.browser.js, ui-common, vendors: ~300KB transfer, ~190KB unused on public pages) loaded from the *.accounts.dev dev instance domain (Clerk dev keys? `x-clerk-auth-reason: dev-browser-missing`, clerk-js from accounts.dev). Verify production instance keys are used. Fix: scope ClerkProvider to routes that need auth (move to a layout for admin/profile/sign-in) or render auth UI lazily; SignedIn/SignedOut/UserButton in components/NavBar/Navbar.tsx pulls Clerk into every page.
6. MEDIUM - Baseline JS ~690-710KB transfer (2.2MB raw) on every page, 50+ requests; chunk 1517-*.js has 24KB unused and 11KB legacy JS. Fix: browserslist/modern target, audit lucide-react/radix imports (optimizePackageImports in next.config.ts), dynamic import below-fold landing sections (TechnologyExplorer, AIFeaturesShowcase, LandingFAQ).
7. MEDIUM - Google Analytics/GTM (components/Analytics.tsx, rendered in app/layout.tsx directly under <html> rather than in body) ~180KB, ~140ms bootup. Fix: use `@next/third-parties` GoogleAnalytics or strategy="lazyOnload"; move component into <body>.
8. MEDIUM - /blog LCP is a post card image (TTFB 0.7s + load delay 140ms + load 545ms + render 270ms). Fix: `priority`/fetchPriority="high" on the first card image, correct `sizes`, WebP/AVIF served through next/image (Firebase hosts allowed in next.config.ts remotePatterns).
9. LOW - Fonts: Geist/Geist Mono preloaded via next/font (good, self-hosted woff2). Additional Google Fonts stylesheet is the issue (see #3). No font-display issue other than Monaco codicon.
10. LOW - Homepage HTML 258KB (about 70KB+ gzip/brotli likely); trim inline RSC payload (faq/JSON-LD data, large lists passed to client components).
11. LOW - CLS is good (0.001-0.011) on all pages; no action.

## Priority order
1) Narrow middleware + static/ISR public pages. 2) next/font for all fonts, kill render-blocking CSS. 3) Dynamic-import Monaco. 4) Remove LCP animation, prioritize LCP images. 5) Trim Clerk/GA from public pages. 6) Split below-fold landing JS.
