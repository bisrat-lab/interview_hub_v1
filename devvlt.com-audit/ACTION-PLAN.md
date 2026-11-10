# Action plan: devvlt.com

The current SEO health score is **47/100**. Work through the sections in order. File paths are relative to the repo root.

## 🔴 Critical: do this first (Day 1)

| # | Action | Where | Effort |
|---|---|---|---|
| C1 | **Security:** remove the `isSearchBot` early return. It lets any `Googlebot` user agent skip auth on `/admin`, `/api`, `/hub` and `/profile`. | `middleware.ts:50-53` | 5 min |
| C2 | **Security:** add a `requireAdmin()` role check inside each admin server action (`createInterview`, `createProfessionInterview`, `deleteUserPost`, `updateStatus`). Also add a server-side role check in the admin layout. | `lib/admin/actions/*.ts`, `app/admin/layout.tsx` | 30 min |
| C3 | **Security:** add an ownership check (`report.userId === userMongoId`) to `getReportBySessionId` and `generateFinalReport`. | `lib/ai/reportGenerator.ts` | 20 min |
| C4 | Give each blog post, `/contact` and the legal pages its own canonical (`alternates.canonical`). Today they point at the homepage. | `app/(root)/blog/[slug]/page.tsx`, contact and legal pages, `app/layout.tsx:33` | 30 min |
| C5 | Call `notFound()` for unknown category/level slugs. Set `dynamicParams = false` where the params are known. | interview `[filter]`, `difficulty`, `type` pages | 1 hr |
| C6 | Return `notFound()` or `noindex` for pages with 0 questions, about 69 of them. Leave them out of the sitemap and hide filter links to them. | interview pages, `app/sitemap.ts` | 2 hr |

## 🟠 High: Week 1

| # | Action | Where | Effort |
|---|---|---|---|
| H1 | Define a single `SITE_URL = "https://www.devvlt.com"` and use it for `metadataBase`, canonicals, OG, sitemap, robots and schema. Then resubmit the sitemap in GSC. | `app/layout.tsx:21`, `app/sitemap.ts`, `app/robots.ts`, `lib/seo/metadata-generator.ts`, `lib/seo/structured-data.ts` | 1 hr |
| H2 | Switch Clerk to a **production** instance (`pk_live_`/`sk_live_`, custom domain). | Clerk dashboard, Vercel env | 1–2 hr |
| H3 | Show answers in server-rendered HTML for the free tier. Don't send locked answers to guests at all, so filter them on the server. The FAQ schema should only include answers that are visible. | `components/BaseInterviewList.tsx`, interview page data loaders, `lib/seo/structured-data.ts` | 1 day |
| H4 | Use slugs like `data-analytics` (lowercase, hyphens), map slugs to display names (`Html`→`HTML`, `sp`→?, `uiux`→`UI/UX`), and 308 the old URLs. | `constants/index.ts`, `app/sitemap.ts`, `next.config.ts` redirects | 3 hr |
| H5 | Fix the title template: `title.template: "%s \| DevVlt"`, remove the extra brand from page titles, and compute the year automatically or drop it. | `app/layout.tsx`, `lib/seo/metadata-generator.ts` | 1 hr |
| H6 | Rewrite robots.txt: allow `ChatGPT-User`, block the training crawlers (`GPTBot`, `CCBot`, `ClaudeBot`, `Applebot-Extended`, …) if you want to opt out, and remove the deprecated lines. See [geo.md](findings/geo.md) for a full version. | `app/robots.ts` | 15 min |
| H7 | Narrow the middleware matcher to auth routes only, so public pages can be ISR/edge-cached. | `middleware.ts` config | 1 hr, test carefully |
| H8 | Move the Google Fonts `@import` to `next/font/google`, and remove the entrance animation from the hero LCP text. | `app/globals.css:2`, `components/landing/*` | 1 hr |

## 🟡 Medium: Weeks 2–4

- **M1** Give each question its own page (`/interview/<topic>/<slug>`) with a 130–170 word answer, a code example, a canonical, a sitemap entry and QAPage or LearningResource schema. *This has the biggest long-term upside for both Google and AI search.*
- **M2** Rebuild the category template. It needs:
  - a topic-specific intro of about 150 words
  - a table of contents and sections per difficulty
  - 20+ visible answers
  - an author and an "updated" date
  - links down to the level sub-pages
- **M3** Add an `/about` page with founders, named author bylines with profile pages, and an Organization schema with `sameAs` (LinkedIn, GitHub, X) and `contactPoint`.
- **M4** Add schema:
  - SoftwareApplication with Offers on `/pricing` (confirm the tiers first)
  - CollectionPage, ItemList and BreadcrumbList on the hubs
  - BlogPosting with a real `dateModified` on posts
  - WebApplication on `/code-challenge`
- **M5** Load Monaco with `next/dynamic({ ssr: false })` behind a skeleton, and use `@next/third-parties` or `lazyOnload` for GA. `/code-challenge` also needs an H1 and per-challenge URLs.
- **M6** Add security headers in `next.config.ts` (`headers()`).
- **M7** Sitemap: use real `lastmod` values from the data, and remove `priority` and `changefreq`.
- **M8** Accessibility and visual fixes: contrast on the "Back to…" button (about 1.7:1), tap targets of at least 44px (breadcrumbs, chips), an `og:image` on `/interview`, and `priority` on the first `/blog` card image.

## 🟢 Low and ongoing (Month 2+)

- **Blog strategy:** write on-topic interview-prep content, such as topic guides and "how to answer X". Update or retire the 2025 ChatGPT posts, and fix the GPT-5 anachronism.
- **Brand:** aim to be included in "best coding challenge sites" and "interview prep platforms" lists, and create GitHub, Product Hunt and Reddit profiles. On the homepage, write "DevVlt (Dev Vault)" once to separate the brand from the DVLT ticker.
- Optional: an `/llms.txt` file and a `Content-Signal` line in robots.txt.
- Measurement:
  - connect Search Console and a PageSpeed API key (`/seo google`)
  - take a drift baseline (`/seo drift baseline https://www.devvlt.com`) once the Critical and High fixes ship
  - re-audit in 4–6 weeks
