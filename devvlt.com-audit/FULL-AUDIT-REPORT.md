# SEO Audit: devvlt.com

**Date:** 2026-11-04 · **Audited host:** https://www.devvlt.com · **Business type:** EdTech / developer-career SaaS (freemium: interview Q&A, code challenges, AI job prep)

**Data sources:** crawl and render (about 60 unique URLs sampled from a 150-URL sitemap), Lighthouse 13.6 lab runs, and WebSearch SERP sampling. Google Search Console, CrUX, GA4, Matomo, Moz and DataForSEO were not configured, so there is **no field data, traffic data or backlink data**. Treat the performance figures as lab indications.

## SEO health score: 47/100

| Category | Weight | Score | Weighted |
|---|---|---|---|
| Technical SEO | 22% | 58 | 12.8 |
| Content Quality | 23% | 31 | 7.1 |
| On-Page SEO | 20% | 38 | 7.6 |
| Schema / Structured Data | 10% | 52 | 5.2 |
| Performance (CWV, lab) | 10% | 68 | 6.8 |
| AI Search Readiness | 10% | 34 | 3.4 |
| Images | 5% | 85 | 4.3 |
| **Total** | | | **47** |

The site's foundation is solid: it's server-rendered, HTTPS with HSTS, has clean 404s for unknown paths, almost no CLS, and sensible image handling. Three things hold it back:

1. **Canonical and host configuration.** Every canonical, sitemap URL and schema URL uses `devvlt.com`, which redirects to `www`. Blog posts and the legal and contact pages declare the homepage as their canonical.
2. **Thin and empty pages at scale.** About 69 of the 110 templated level/category pages are empty "no questions yet" pages that are still indexable and listed in the sitemap.
3. **Content Google can't see.** Answers are collapsed or locked client-side, and they exist in the page payload and FAQ schema but not in visible HTML. The site also has no per-question URLs.

> ⚠️ **Security issues found during the audit come first.** See [findings/security.md](findings/security.md). Admin server actions have no authorization checks, and the middleware lets anyone who sends a `Googlebot` user agent skip auth on `/admin`, `/api`, `/hub` and `/profile`. Fix these before any SEO work.

---

## Executive summary

### Top 5 critical issues
1. **Security:** a user-agent bypass in `middleware.ts`, and admin server actions with no role checks. This is not SEO, but it's the most urgent item. See [security.md](findings/security.md).
2. **Blog posts, `/contact` and the legal pages declare `https://devvlt.com` (the homepage) as their canonical.** Your only long-form content is telling Google it duplicates the homepage.
3. **About 69 empty category/level pages are indexed.** They return 200 with `index, follow`, are in the sitemap, and carry empty FAQPage schema. Invalid slugs also return 200 (for example, `/interview/language-specific/zzzz` is titled "Zzzz Interview Questions").
4. **Answers are not in visible HTML.** Guests see about 5 collapsed answers per page. The rest exist only in JSON-LD and the RSC payload. That's a structured-data guideline violation, and it leaves nothing for Google or AI engines to rank or cite. It also means "locked" answers are downloadable, so the paywall can be bypassed.
5. **Host mismatch.** Canonicals, `og:url`, sitemap `<loc>`s, the robots `Sitemap:` line and schema URLs all point to non-www, and every one of them 308-redirects.

### Top 5 quick wins (each under 2 hours)
1. Set one `SITE_URL = "https://www.devvlt.com"` and use it for `metadataBase`, `app/sitemap.ts`, `app/robots.ts` and `lib/seo/metadata-generator.ts`.
2. Add `alternates.canonical` to the blog `[slug]`, contact and legal page metadata.
3. Call `notFound()` for unknown slugs and for pages with 0 questions, and filter both out of `sitemap.ts`.
4. Fix the title template. That removes "| DevVlt | DevVlt", the hard-coded "(2025)" and raw slugs like "Data%20Analytics" and "Html".
5. Rewrite robots.txt. Unblock `ChatGPT-User`, keep the training opt-outs, add `ClaudeBot`, and drop the deprecated `anthropic-ai`/`Claude-Web` lines.

---

## Technical SEO: 58/100 ([details](findings/technical.md), [sitemap](findings/sitemap.md))

**Crawlability and indexability**
- 🔴 Invalid dynamic slugs return 200 and are indexable (soft 404s). Real unknown paths correctly return 404.
- 🔴 Blog posts, `/contact`, `/terms-conditions`, `/privacy-policy` and `/disclaimer` inherit `canonical: https://devvlt.com` from `app/layout.tsx:33`.
- 🟠 Every canonical, sitemap URL and robots `Sitemap:` line uses non-www, which 308s to www.
- 🟠 12 sitemap URLs contain spaces or mixed case (`/by-profession/Data Analytics`, `data analytics/easy`). The case variants both return 200 with self-canonicals, so they're duplicates. The `sp` slug is cryptic.
- 🟡 Sitemap `lastmod` is `new Date()` on 146 entries, so it changes on every request and carries no meaning. `priority` and `changefreq` are ignored by Google.

**Security and infrastructure**
- 🟠 Clerk runs a **development** instance (`pk_test_`, `intense-imp-38.clerk.accounts.dev`) in production. Cookieless browsers get an extra 307 handshake. Googlebot gets a direct 200, so indexing isn't blocked.
- 🟠 HTML is `private, no-cache, no-store` with `x-vercel-cache: MISS`. There's no edge caching, because Clerk middleware runs on every route and so `revalidate` exports never take effect.
- 🟡 Only HSTS is set. CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` and `Permissions-Policy` are missing.

**What works:** HTTPS, with HTTP→HTTPS→www redirects. `/blog/` 308s to `/blog`. Unknown paths and `/blog/<junk>` return true 404s. Pages are server-rendered. The viewport tag is correct.

## Content quality: 31/100 ([details](findings/content.md))
- 🔴 **Empty pages:** the SXO agent counted 69 of 110 level/category URLs as empty, with 17–54 words of content and copy like "0+ carefully curated questions".
- 🔴 **Templated near-duplicates:** the intros are identical apart from the topic name. Unique content is 3–5 question titles per page.
- 🟠 **E-E-A-T is 28/100.** `/about` returns 404, every byline is "DevVlt Team" (marked up as a `Person`), and no experts or reviewers are named. Claims like "#1 Developer Interview Vault" and "expert-curated" are unsupported.
- 🟠 **The blog is thin and off-topic.** It has 2 posts, both April 2025 ChatGPT guides, with AI-template phrasing. One recommends GPT-5 in a post dated before GPT-5's release.
- 🟡 Readability: template intros have a Flesch score of 15–35. Answers are about 30 words, casual, and written in the first person.

## On-page SEO: 38/100 ([details](findings/content.md))
- 🟠 **Titles and H1s use raw slugs:** "Data%20Analytics Interview Questions", lowercase "javascript…", "Sp", "Uiux", "Html".
- 🟡 **Titles:** "- DevVlt | DevVlt" duplicates the brand. "(2025)" is hard-coded. Blog titles run 77–95 characters.
- 🟡 **Meta descriptions:** hub descriptions are 64–80 characters and generic, filter pages share the same closing line, and blog descriptions are a truncated first paragraph.
- 🟡 **Headings:** `/code-challenge` has no H1, the footer uses H2s, and questions aren't marked up as headings.
- 🟡 **Internal linking:** hubs don't link to their level sub-pages, so most category URLs can only be discovered through the sitemap.

## Schema and structured data: 52/100 ([details](findings/schema.md))
- **Present:** Organization, WebSite with SearchAction, and FAQPage on the homepage. ItemList on `/blog`. Article and BreadcrumbList on posts. FAQPage and BreadcrumbList on level pages. No deprecated types are used.
- 🟠 **FAQPage marks up answers that aren't visible** (locked or collapsed), and the empty pages carry empty FAQPage blocks. FAQ rich results are now limited to government and health sites, so the markup has no SERP upside.
- 🟠 **Several pages have no schema:** `/pricing`, `/interview`, `/code-challenge` and the category hubs.
- 🟡 **Posts:** they use `Article` instead of `BlogPosting`, the author is a "Person" named DevVlt Team, `dateModified` equals `datePublished`, and `mainEntityOfPage` is missing.
- 🟡 **Organization:** `sameAs` is an empty array and there's no `contactPoint`.
- The findings file has ready-to-use JSON-LD snippets.

## Performance: 68/100, lab only ([details](findings/performance.md))

| Page | Mobile LCP | Mobile TBT | Desktop LCP | CLS |
|---|---|---|---|---|
| `/` | 6.2s ❌ | 120ms | 2.0s | ≤0.01 ✅ |
| `/interview` | 5.6s ❌ | 90ms | 10.6s ❌ (TTFB 6.5s) | ≤0.01 ✅ |
| `/interview/.../javascript/easy` | 2.8s ⚠️ | 110ms | 8.8s ❌ | ≤0.01 ✅ |
| `/blog` | 5.9s ❌ | 100ms | 1.6s | ≤0.01 ✅ |
| `/code-challenge` | 3.6s ⚠️ | 470ms ❌ | 1.9s | ≤0.01 ✅ |

- 🟠 **No edge cache.** Uncached renders cause the TTFB swings. Narrowing the middleware matcher would make the public pages ISR-cacheable.
- 🟠 **Render-blocking CSS.** A Google Fonts `@import` in `app/globals.css:2` costs about 1s on mobile. Move it to `next/font`.
- 🟠 **Delayed hero text.** The homepage LCP element (the hero text) waits about 1.5s for its `lp-enter` entrance animation.
- 🟠 **Monaco loads eagerly on `/code-challenge`** (about 1MB). Load it with `next/dynamic` and `ssr: false`.
- 🟡 **Clerk JS** is about 300KB, about 190KB of it unused on public pages.
- 🟡 **GA/GTM** is about 180KB and loads early.
- 🟡 **The first card image on `/blog`** is the LCP element and loads late. Give it `priority`.

## Images: 85/100 ([details](findings/images.md))
- ✅ Images use `next/image` with dimensions, lazy loading and SVG icons. Decorative icons correctly use `alt=""` and blog images have descriptive alt text.
- 🟡 `/interview` has no `og:image`, and the OG image URLs use non-www.

## AI search readiness: 34/100 ([GEO](findings/geo.md), [agentic](findings/agentic.md))
- 🔴 **No citable passages.** Answers are hidden, about 30 words long, and there are no per-question URLs.
- 🟠 **robots.txt blocks `ChatGPT-User`,** the fetcher ChatGPT uses when a user clicks or shares a link, so this directly hurts ChatGPT visibility. `anthropic-ai` and `Claude-Web` are deprecated names, while ClaudeBot, the actual training crawler, is still allowed. Blocking `Google-Extended` does **not** affect Google Search or AI Overviews. Search crawlers (OAI-SearchBot, PerplexityBot, Claude-SearchBot) are allowed.
- 🟠 **Weak brand entity.** A search for "devvlt" returns a stock ticker and unrelated projects. Organization `sameAs` is empty, there's no About page, and there are no GitHub or X profiles.
- 🟡 There's no `/llms.txt`. It's optional and Google ignores it.
- **Agent UX:** the homepage scores 100/100 on the accessibility heuristic and the JavaScript page 97/100. The Lighthouse Agentic Browsing fraction wasn't measured because PSI returned a 429 without an API key.

## Search experience (SXO) ([details](findings/sxo.md))
- For 4 of the 5 target queries, devvlt serves a different page type from what ranks. Those queries reward long, openly readable Q&A articles with 36–65 answers, a named author and a current date. Devvlt pages have about 240 words and 8 question titles.
- "senior mobile developer interview questions" lands on an empty page.
- `/code-challenge` can't rank for "coding challenges online", where the results are mostly "best sites" listicles. Target narrower queries and pitch devvlt to those lists.
- **Persona scores:** Hiring manager 23, Quick-answer seeker 35, Senior dev 37, Junior job-seeker 53, Coding practicer 57.
- **Advantage:** the in-browser code runner, which none of the ranking competitors have.

## Visual and mobile ([details](findings/visual.md), [screenshots](screenshots/))
- ✅ No horizontal overflow and no interstitials. Each page has one H1, visible above the fold. The homepage CTA sits above the fold on mobile.
- 🟡 **Low contrast:** the "Back to All Javascript Questions" button is about 1.7:1. Language pages don't match the redesigned homepage styling.
- 🟡 **Small tap targets:** breadcrumbs are 18px tall, the homepage chips 40px, and the AI link 20px (target ≥44px).
- 🟡 `/interview`, `/pricing` and `/blog` have no in-page CTA above the fold.

---

## Limitations
- No Search Console data, so actual indexation and the effect of the canonical problems on rankings are unconfirmed. Connect GSC (`/seo google`) to confirm.
- No CrUX field data. INP was approximated with TBT.
- No backlink data. Moz and DataForSEO aren't configured.
- SERP analysis used WebSearch results, not live Google pages, so ads, People Also Ask and AI Overviews weren't visible.
- The empty-page count (69) comes from the SXO agent's full pass over the level pages. The content agent independently found 13 empty pages out of 23 sampled.
