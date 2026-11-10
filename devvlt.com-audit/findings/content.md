# Content Quality and On-Page SEO Findings: www.devvlt.com

Audit date: 2026-11-04. Method: 20 pages fetched with render_page.py (mode auto; every page was served as raw SSR HTML, none were SPA shells). Another 9 category URLs were spot-checked with a Googlebot UA at about 1 request per second. Site-wide metadata was run through metadata_template.py (27 title/description pairs). E-E-A-T and readability were scored on `extracted_text`.

## Scores

| Score | Value |
|---|---|
| Content Quality | 31 / 100 |
| On-Page SEO | 38 / 100 |
| AI Citation Readiness | 25 / 100 |

### E-E-A-T breakdown (internal model, not Google weights)

| Factor | Weight | Score | Evidence |
|---|---|---|---|
| Experience | 20% | 30 | Answers use first-person phrasing ("I use it for creative formatting") but have no named practitioner. The blog's first-person anecdotes are unattributed. There are no case studies or interview reports. |
| Expertise | 25% | 25 | Every author is "DevVlt Team" (Article schema even types it as a `Person`). No credentials or reviewer are shown. Answers are about 30 words each (JS hard FAQ: 29-37 words). Blog has a factual-timeline problem (see C7). |
| Authoritativeness | 25% | 15 | /about returns 404. No team, founder or company identity. No external citations or references. Superlatives are unsupported ("#1 Developer Interview Vault", "real questions asked at top tech companies"). |
| Trustworthiness | 30% | 40 | Contact page lists email and Telegram. Legal pages exist and pricing is clear. Negatives: no physical or company identity, and production runs on a Clerk development instance (see T1). |
| Weighted | | 28 | |

## Sample

Sampled pages: home, /interview, /blog, 2 blog posts, /pricing, /contact, /code-challenge, difficulty/easy, type/technical, and 23 category URLs. The category URLs were js, js/easy, js/hard, html/easy, react/technical, node, next/medium, git/technical, data analytics/easy, frontend, frontend/senior, sp/senior, mulesoft/technical, devops, backend, cloud, fullstack/mid, mobile/senior, software/technical, uiux/technical, cybersecurity/junior, datascience/junior, and Data Analytics.

## Findings

### CRITICAL

**C1. Most category URLs in the sitemap are empty soft-404s.**
- Evidence: 13 of the 23 category URLs sampled render "Oops, no questions here... yet!" with 17-54 words. The empty ones were devops, backend, cloud, Data Analytics, fullstack/mid, mobile/senior, software/technical, uiux/technical, cybersecurity/junior, datascience/junior, git/technical, next/medium, and data analytics/easy. All return HTTP 200 with `index, follow`.
- The homepage FAQ confirms that only 4 roles have content (Frontend, Sharepoint, Mulesoft, Data Scientist). Even those have empty level or type sub-pages.
- Empty pages still print "with 0+ carefully curated interview questions" (fullstack/mid) and output `{"@type":"FAQPage","mainEntity":[]}`.
- A rough extrapolation is that 60-80 of the 134 category URLs are empty.
- Fix: return 404, or `noindex`, for any category or filter that has 0 questions, and drop those URLs from the sitemap. Generate sitemap entries from a DB count query (`count > 0`, ideally 10 or more). Do not emit FAQPage JSON-LD when there are no questions.

**C2. Blog posts and /contact canonicalise to the homepage.**
- Evidence: `<link rel="canonical" href="https://devvlt.com">` appears on both blog posts and on /contact. This tells Google to fold the only long-form content into the homepage.
- Fix: use a self-referencing canonical per page (for example `https://www.devvlt.com/blog/<slug>`). Check `generateMetadata` / `alternates.canonical` in the blog `[slug]` route and in the contact page.

**C3. The 134 category pages are one template; the only unique content is question titles.**
- Evidence: the editorial copy is token-swapped boilerplate ("Master your {X} interview with our collection of {N}+ {level} difficulty interview questions... Why Practice {Level} {X} Questions? ... form the foundation of technical interviews"). Two empty pages are 100% identical after token swap (5-word shingle Jaccard devops vs Data Analytics = 1.0). js/hard vs html/easy = 0.54. Populated pages show only 3-5 question titles plus view counts and "Question Locked" stubs.
- Answers are not visible to crawlers. In the FAQ JSON-LD on js/hard, 0 of 10 answers appear anywhere in the visible HTML.
- Fix: put at least 5 full, visible answers per page (150-300 words each, with code). Add unique, topic-specific intro copy per topic×level (common pitfalls, which concepts this level tests, sample answer structure). Consider indexable per-question URLs (`/interview/javascript/what-is-currying`) as the main SEO asset, and keep the 54 filter permutations `noindex`.

### HIGH

**H1. FAQPage structured data does not match visible content.**
- Evidence: the FAQPage `acceptedAnswer` text is in JSON-LD only and the on-page answers are locked. Since 2023 FAQ rich results are limited to authoritative government and health sites anyway.
- Fix: remove FAQPage from category pages, or show those exact answers visibly. A `Quiz` or `ItemList` of questions is a better fit.

**H2. Canonicals point to redirecting non-www URLs.**
- Evidence: every canonical, breadcrumb `item` and Organization logo uses `https://devvlt.com/...`, but devvlt.com 308-redirects to www.devvlt.com. The sitemap is also non-www.
- Fix: choose www (the live host). Set `metadataBase` to `https://www.devvlt.com` and regenerate the sitemap, canonicals and JSON-LD URLs.

**H3. No E-E-A-T identity: no About page and no real authors.**
- Evidence: /about returns 404. `meta author` is "DevVlt Team" on every page, including legal. Article schema has `author: {"@type":"Person","name":"DevVlt Team"}`.
- Fix: publish an /about page (who runs DevVlt, background, how questions are sourced and reviewed). Add named author and reviewer bylines with bios and LinkedIn/GitHub `sameAs`. Add "Reviewed by X, updated <date>" on question sets.

**H4. URL-encoded and slug-cased names leak into titles and H1s.**
- Evidence:
  - Title "Data%20Analytics Interview Questions - DevVlt | DevVlt"
  - H1 "Data%20Analytics Interview Questions"
  - H1 "javascript Interview Questions" / "node Interview Questions" / "frontend Interview Questions" (lowercase)
  - "Senior Sp Developer", "Uiux", "Datascience", "Html", "Next", "Node"
  - The sitemap contains URLs with literal spaces, and two case variants of the same topic (`/language-specific/data analytics` and `/by-profession/Data Analytics`).
- Fix: map slugs to display names in `constants/index.ts` (sp → SharePoint, uiux → UI/UX, next → Next.js, html → HTML5). Use kebab-case slugs (`data-analytics`) and 301 the old ones.

**H5. The blog is thin, off-topic, stale and probably AI-generated.**
- Evidence: there are only 2 posts, both April 2025, both "Ultimate Guide to Using ChatGPT..." (1,034 and 1,613 words; the first is below the 1,500 floor). Neither is about interview prep, the site's core topic.
- The posts show generic AI-template markers: an unattributed "When I first started..." opener, "Share your experiences in the comments below" with no comments system, and "in 2025" in the H1.
- The resume post, dated 2025-04-05, says "If you have access to GPT-5, even better". GPT-5 was not released until August 2025, so this is a factual or timeline inaccuracy.
- Fix: either `noindex` or refresh and attribute these posts, then build a topical cluster tied to the question bank. Examples: "How to answer React state-management questions", "Senior SharePoint interview walkthrough", and salary or process guides per role. Each should be 1,500+ words, written by a named author, with original examples and links to the matching question pages.

### MEDIUM

**M1. Title tag problems.**
- Doubled brand: "| DevVlt | DevVlt" on /code-challenge, /interview, and all topic and profession hubs. Blog titles have "| DevVlt Blog | DevVlt" (77-95 chars, truncated).
- "(2025)" is hard-coded in every category title, which is stale in Nov 2026.
- Fix: set the title template once in the root layout (`%s | DevVlt`) and stop appending the brand in page metadata. Drop the year, or generate it from the last content update. Keep titles at or under 60 characters.

**M2. Meta descriptions are boilerplate.**
- Hub pages (64-80 chars) are too short and generic: "Master Javascript interview questions with DevVlt's coding prep tools."
- Filter pages share one sentence frame with the same closing CTA: "...Get detailed answers, code examples, and expert explanations. Ace your next tech interview!" metadata_template.py scored site_risk low (0 templated), but this repeated closer is a manual-review flag across all 134 pages.
- Blog descriptions are a truncated first paragraph ending in "...".
- Fix: write hub descriptions of 140-155 characters naming 2-3 real questions covered. Drop the stock CTA closer. Write blog descriptions by hand.

**M3. Heading hierarchy.**
- /code-challenge has no H1 (its first heading is the H3 "Unlock All 50 Coding Challenges").
- The blog post has an empty `<h3>`. The footer uses H2s ("Free Practice", "AI Tools", "Resources", "Company") on every page, which dilutes the outline.
- On /interview/by-profession/frontend, "Unlock All Interview Questions" is an H2 placed after the footer H2s.
- Fix: add an H1 to /code-challenge. Change footer headings to `<p>` or `<h3 aria-level>` styled text. Remove the empty heading.

**M4. Weak internal linking between categories.**
- Evidence: /interview/language-specific/javascript does not link to its /easy, /medium, /hard or /technical children. Child pages link only up (breadcrumb to parent). There are no sibling or related-topic links and no question-detail links.
- Most of the 134 URLs are reachable only through the sitemap.
- Fix: add a level/type filter nav as real `<a href>` links on each hub, a "Related topics" block, and contextual links from blog posts to question sets.

**M5. Unsupported claims and superlatives.**
- Examples: "#1 Developer Interview Vault" (contact title), "top resource for developer success", "real questions asked at top tech companies", "expert-curated", "expert explanations" (no experts named).
- Fix: remove these, or back them up (name sources and reviewers).

**M6. Unreliable date signals.**
- Many pages report a publication date of 2026-01-01, which looks like a default, while hubs show 2025-02/03.
- Fix: output real `dateModified` from the DB's last question update and show "Last updated" on category pages.

### LOW

**L1. Readability.**
- Flesch Reading Ease of templated intros is 15-35 (difficult), caused by long marketing sentences. This is acceptable for developers but can be tightened.
- Answers in the JSON-LD are very casual ("It's cool for custom string handling") and too short to be authoritative.

**L2. brand_suffix_in_description (secondary).** "DevVlt" appears inside descriptions on /blog, /code-challenge and /contact.

**L3. "Question Locked" stubs in the HTML.** Gated items show titles only. That is fine for UX, but make sure at least the 5 promised free answers are server-rendered.

### Trust note (handoff to technical)

**T1. Clerk development instance in production.**
- Browser UAs are 307-redirected through `intense-imp-38.clerk.accounts.dev/v1/client/handshake` (`x-clerk-auth-reason: dev-browser-missing`). Googlebot UA gets a direct 200, so indexing is not blocked.
- Dev instances have usage limits and are not meant for production, and the off-domain redirect hop hurts the first visit.
- Fix: switch to Clerk production keys on the devvlt.com domain.

## AI citation readiness (25/100)

Positives:
- SSR HTML.
- Clear FAQ on the homepage with factual product answers.
- Pricing facts are quotable.

Negatives:
- Answers are hidden from crawlers, and there are no per-question URLs.
- No named authors, sources or dates.
- Boilerplate intros offer nothing quotable.

Fix:
- Visible Q&A blocks: question H2/H3, then a 40-60 word direct answer, then detail and code.
- Stable per-question URLs.
- Named author and updated date on each page.

## Priority fix order

1. C2 (canonicals on blog and contact) and H2 (www canonicals and sitemap). These are code-level and quick.
2. C1: noindex or 404 empty categories and prune the sitemap.
3. H1 and H4: FAQ schema, display names, slugs.
4. M1-M3: titles, descriptions, headings.
5. C3 and H3: visible answers, unique copy, About page and bylines.
6. H5: blog strategy.

## Structured findings (audit-data.json, category "Content Quality")

```json
{
  "category": "Content Quality",
  "scores": {"content_quality": 31, "on_page_seo": 38, "ai_citation_readiness": 25,
             "eeat": {"experience": 30, "expertise": 25, "authoritativeness": 15, "trustworthiness": 40, "weighted": 28}},
  "metadata_template": {"site_risk": "low", "templated_ratio": 0.0, "shared_cta_phrases": {}, "pages_checked": 27},
  "findings": [
    {"id": "C1", "severity": "critical", "title": "Empty category pages indexed and in sitemap", "evidence": "13/23 sampled category URLs show 'Oops, no questions here... yet!' (17-54 words), 200 + index,follow; empty FAQPage JSON-LD; '0+ carefully curated'", "fix": "404/noindex zero-question pages; build sitemap from count>0"},
    {"id": "C2", "severity": "critical", "title": "Blog posts and /contact canonical to homepage", "evidence": "rel=canonical https://devvlt.com on both blog posts and /contact", "fix": "Self-referencing canonicals"},
    {"id": "C3", "severity": "critical", "title": "Templated category pages, answers not visible", "evidence": "Token-swapped intros (Jaccard up to 1.0); 0/10 FAQ answers visible on js/hard", "fix": "Visible answers, unique copy per topic, per-question URLs, noindex filter permutations"},
    {"id": "H1", "severity": "high", "title": "FAQPage schema content not visible", "evidence": "acceptedAnswer only in JSON-LD", "fix": "Remove or make visible"},
    {"id": "H2", "severity": "high", "title": "Canonicals/sitemap use redirecting non-www host", "evidence": "devvlt.com 308 -> www", "fix": "metadataBase https://www.devvlt.com"},
    {"id": "H3", "severity": "high", "title": "No About page or named authors", "evidence": "/about 404; author 'DevVlt Team' typed as Person", "fix": "About page, bylines, reviewer, sameAs"},
    {"id": "H4", "severity": "high", "title": "Encoded/slug-cased names in titles and H1s; spaces in URLs", "evidence": "'Data%20Analytics' title/H1; 'javascript Interview Questions'; 'Sp', 'Uiux'", "fix": "Display-name map, kebab-case slugs, 301s"},
    {"id": "H5", "severity": "high", "title": "Blog thin, off-topic, stale, AI-template markers", "evidence": "2 ChatGPT posts Apr 2025; GPT-5 referenced before release; 'comments below' with no comments", "fix": "Refresh or noindex; interview-prep topical cluster with named authors"},
    {"id": "M1", "severity": "medium", "title": "Doubled brand and stale year in titles", "evidence": "'| DevVlt | DevVlt'; '(2025)'; blog titles 77-95 chars", "fix": "Single title template, drop year, <=60 chars"},
    {"id": "M2", "severity": "medium", "title": "Boilerplate/short meta descriptions", "evidence": "Hub descriptions 64-80 chars; shared 'Ace your next tech interview!' closer", "fix": "Hand-written 140-155 char descriptions"},
    {"id": "M3", "severity": "medium", "title": "Heading hierarchy issues", "evidence": "/code-challenge no H1; footer H2s; empty h3 on blog", "fix": "Add H1, demote footer headings"},
    {"id": "M4", "severity": "medium", "title": "Weak internal linking among categories", "evidence": "Hubs do not link to level/type children; no related links", "fix": "Filter nav links, related topics, blog contextual links"},
    {"id": "M5", "severity": "medium", "title": "Unsupported superlatives", "evidence": "'#1 Developer Interview Vault', 'real questions asked at top tech companies'", "fix": "Remove or substantiate"},
    {"id": "M6", "severity": "medium", "title": "Placeholder dates", "evidence": "publication_date 2026-01-01 on many pages", "fix": "Real dateModified + visible Last updated"},
    {"id": "T1", "severity": "high", "title": "Clerk development instance in production", "evidence": "307 via intense-imp-38.clerk.accounts.dev; x-clerk-auth-reason dev-browser-missing", "fix": "Clerk production keys"}
  ]
}
```
