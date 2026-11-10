# Sitemap findings: devvlt.com
Generator: /Users/bisratkassa/Desktop/Project/interview_hub_v1/app/sitemap.ts (Next.js MetadataRoute, revalidate 3600). Robots: app/robots.ts.

## Critical / High
1. Host mismatch (High). All 150 <loc> use https://devvlt.com, which 308s to www. Sitemap URL itself (https://devvlt.com/sitemap.xml) also 308s; robots.txt Sitemap: line is non-www. Page canonicals are ALSO non-www (metadataBase + layout canonical = https://devvlt.com), so canonical points at a URL that redirects to the page. Fix: pick one host (www is what serves 200) and set it in all of: baseUrl in app/sitemap.ts L7, sitemap in app/robots.ts, metadataBase/canonical in app/layout.tsx L21/L33 and per-page canonicals. Or reverse the Vercel redirect so apex is primary.
2. Unencoded spaces / mixed case in 12 URLs (High). Slugs come from raw `category` values ('Data Analytics') in constants/index.ts: e.g. /interview/by-profession/Data Analytics, /interview/language-specific/data analytics/easy. Spaces are invalid in sitemap <loc>. Fix in app/sitemap.ts: slugify with a helper (lowercase, spaces to hyphens) or encodeURIComponent, and make route pages resolve the same slug; `professionPages` and the by-profession loops don't lowercase, while language ones do. Also "sp" category (cryptic slug, constants L120) is exposed.
3. Non-canonical pages in sitemap (High). /contact, /terms-conditions, /privacy-policy, /disclaimer return canonical https://devvlt.com (homepage) because they inherit the layout canonical. Google may treat them as duplicates of home. Fix: add `alternates: { canonical }` metadata in each page, or remove the layout-level canonical; drop low-value legal pages from sitemap if desired.
4. Individual question pages absent. There is no route for individual questions (no [id] route), so nothing is missing from sitemap; all content lives on 150 listing pages. Note as a growth/indexing limitation, not a defect.

## Medium
5. lastmod is build/request time (Medium). 146 static entries use `new Date()` (all within 2026-11-04T16:44:24.194-.196Z, 3 distinct ms values, effectively identical). Google will learn to ignore lastmod. Blog entries correctly use post.updatedAt (fallback new Date() if missing). Fix: use real dates: max(updatedAt) of the questions in each category/filter (query InterviewQuestion/professionQuestion), a constant for legal pages, latest post date for /blog. Omit lastmod when unknown rather than faking it. Also valid W3C format (full ISO) is fine.
6. Thin/duplicate filter pages (Medium). 65 by-profession filter pages and ~45 language filter pages (/[category]/[level|type]) are in sitemap. Sampled by-profession/*/* and language-specific/*/behavioral pages all return an identical ~62.9 KB shell size (devops/junior 62961, backend/mid 62958, uiux/junior 62853, html/behavioral 62926, next/behavioral 62926), which indicates the same empty-state template with zero questions. Page sizes identical across different categories = likely thin. language-specific/javascript/medium was only 4.7 KB when fetched in the loop (title says "53+ Medium ... Questions"), suggesting an error/partial render at fetch time; recheck. Also generateMetadata L61 only noindexes invalid filters, so empty pages are indexable ("index, follow") with claims like "53+ questions". Fix: in app/sitemap.ts only emit filter pages where questionCount >= ~5 (query counts, as getQuestionCount does in the page), and set robots noindex in generateMetadata when count is below threshold. Language-specific/difficulty hubs duplicate each other (/difficulty/*, /type/* hubs vs per-category filters).
7. Deprecated tags (Info/Low). priority and changefreq present on all 150 entries (Google ignores). Priorities are inflated (0.85-0.9 on nearly all). Remove from every object in app/sitemap.ts.
8. Titles say "(2025)" while date is Nov 2026 (Low, content freshness; from generateInterviewMetadata).

## Passed
- XML valid, correct namespace, 150 URLs (<50k, size far <50MB), no sitemap index needed.
- Sampled ~38 URLs via www: all 200 (one with a raw space errored in curl; encoded form returned 200). No sampled URL was noindexed.
- No auth-only or disallowed (/ai, /hub, /admin) URLs in sitemap. robots.txt allows all listed paths.
- Both blog posts (also the only two linked from /blog) are in the sitemap; /interview/language-specific and /interview/by-profession hubs are in sitemap.

## Quality gate
Location pages: none. Programmatic pages: 110 category x filter combinations are templated, so the "60% unique content" principle applies; see item 6. 50+ templated pages mean requiring justification that each has unique question content.

## Missing / extra
- Missing from sitemap: none found among linked public pages (/pricing, /code-challenge included). /interview/by-profession/new exists as a route but is not listed (correct if auth-gated).
- Extra: none returning 404/redirect (other than the host 308 on all of them).

## Suggested app/sitemap.ts changes (exact)
- L7: `const baseUrl = "https://www.devvlt.com";` (and align robots.ts + layout canonicals).
- Replace `item.category` in professionPages/professionLevelPages/professionTypePages with a slug helper; same for language loops.
- Delete `changeFrequency` and `priority` lines everywhere.
- Replace `lastModified: new Date()` with data-derived dates.
- Filter out filter pages with no/few questions.

## Addendum
- Blog post /blog/the-ultimate-guide-to-using-chatgpt-like-a-pro-in-2025 returns 200 but its canonical is https://devvlt.com (homepage), i.e. non-canonical. Fix generateMetadata in app/(root)/blog/[slug]/page.tsx to set alternates.canonical to the post URL (High, same class as item 3). The other post was not checked; verify.
- /interview/by-profession/Data%20Analytics and /data%20analytics both return 200 with self-referencing canonicals (case-variant duplicates). Normalize to a lowercase hyphen slug and 308 the old forms.
