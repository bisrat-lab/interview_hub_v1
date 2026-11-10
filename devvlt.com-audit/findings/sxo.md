# SXO Findings: devvlt.com

Analysis date: 2026-11-04. Pages were rendered with `render_page.py --mode always` (host: www.devvlt.com) and SERPs came from WebSearch. The SXO Gap Score is separate from the SEO Health Score.

## Executive summary

In 4 of the 5 target queries, devvlt's page type does not match what ranks. The SERPs reward **long-form, open, single-URL Q&A articles** with 30-65 visible answers, author bylines and a dated title. Glassdoor UGC also ranks for role and seniority queries. DevVlt serves an **app-style, gated question list** instead:
- about 8 question titles per hub
- 5 answers collapsed behind "Show Answer"
- everything else locked behind sign-up
- about 240-365 visible words
- no author and no dates

The template also produces empty pages at scale. **69 of 110 level/category URLs in the sitemap render "Oops, no questions here... yet!"** but return 200, are indexable and are listed in the sitemap. "devvlt" also returns no devvlt.com result at all.

## Findings by severity

### CRITICAL
1. **Empty pages are indexed at scale (soft-404s).** 69 of 110 level/category sitemap URLs render 0 questions. Examples:
   - every mobile, backend, fullstack, cloud, devops, cybersecurity, datascience, uiux and software level page
   - every `next/*` page
   - every `data analytics/*` page
   - most `*/behavioral` pages

   They return 200, use `index, follow`, carry an empty `FAQPage` JSON-LD (`mainEntity: []`), and have titles promising "Top Senior Mobile Interview Questions & Answers". The intro text says "0+ carefully curated interview questions". These pages cause pogo-sticking and damage sitewide quality signals.
   **Fix:** when the question count is 0, return `notFound()` or `noindex`, drop the URL from `sitemap.ts`, and hide the empty level filter links. Only re-add a page once it has 10 or more questions.
2. **Brand query "devvlt" has no devvlt.com result.** The SERP belongs to the DVLT ticker (Datavault AI), Devvolt on GitHub and Devolt. A search for "DevVlt developer interview vault" also returned nothing.
   **Fix:**
   - Verify the www property in GSC and submit the sitemap with www URLs.
   - Add `sameAs` to the Organization schema (GitHub, LinkedIn, X, Product Hunt).
   - Create those profiles so the entity can be disambiguated.
   - Use "DevVlt (Dev Vault)" in the homepage title or H1 once.
3. **Senior mobile developer interview questions → `/interview/by-profession/mobile/senior` is empty.** The SERP is about 95% Glassdoor candidate-reported question pages plus one hiring guide (Yardstick). The DevVlt page offers no content at all.

### HIGH
4. **Format mismatch for "javascript interview questions" and "frontend developer interview questions".** About 80% of the top 10 are Blog Post / listicle pages ("48 JavaScript interview questions (With sample answers)", "Top 65 JavaScript Interview Questions (2026)", "Top 40 Front End Developer Interview Questions [2026]"). Most of the rest are question banks (GreatFrontend, Hyring) and GitHub lists. Hyring's frontend page, for comparison, has 50 open answers, about 5,000 words, Fundamentals/Practical/Advanced H2s, an author and fact-checker, a 2026 update date, a TOC, a quiz and video.
   DevVlt hub pages are app listings:
   - **JS hub:** 8 titles, lowercase H1 "javascript Interview Questions", no intro, no schema, about 240 words, meta description "Master Javascript interview questions with DevVlt's coding prep tools."
   - **Frontend hub:** same pattern, about 266 words.
5. **Answers are not visible.** Only the first 5 answers are available without sign-in, and even those are collapsed behind "Show Answer". The answer text exists only in the JSON-LD/RSC payload, not in the visible DOM. Competitors show every answer openly.
   **Fix:**
   - Render the first 15-25 answers in the server HTML, using `<details open>` or plain visible text.
   - Gate the depth layer instead: code playgrounds, follow-ups, AI feedback, progress tracking.
6. **The FAQPage schema doesn't match the visible content.** `/javascript/easy` and `/frontend/senior` list 10 Q&As in `FAQPage`. Only 5 answers can be viewed, and questions 6-10 are "Question Locked" in the UI. That breaks Google's rule that structured data must match visible content. FAQ rich results are also limited to gov/health sites, so the markup brings no benefit.
   **Fix:** replace it with `ItemList`/`QAPage` covering only the visible questions, or mark up only what is shown.
7. **Canonical/host conflict.** Every canonical and every sitemap URL is non-www (`https://devvlt.com/...`), but non-www returns a 308 to www. Google gets mixed signals, which may be part of why the brand is missing from search.
   **Fix:** set `metadataBase` and the sitemap to `https://www.devvlt.com`.
8. **"coding challenges online" → `/code-challenge` has a page-type mismatch.** That SERP is about 60% comparison listicles ("10 Best Coding Challenge Websites", "Top 15 Websites for Coding Competitions") and about 30% explainers (DesignGurus, CoderPad). A tool page can't rank for "list of platforms" intent.
   **Fix:** get DevVlt listed in those listicles (outreach), and point `/code-challenge` at narrower tool-intent queries such as "javascript coding challenges with solutions" and "practice coding problems in browser free".
   **Page defects:**
   - no H1 (the first heading is the h3 "Unlock All 50 Coding Challenges")
   - no schema
   - 44 of 50 challenges are marked "Premium"
   - duplicated brand in the title "| DevVlt | DevVlt"
   - no crawlable per-challenge URLs

### MEDIUM
9. **No per-question URLs.** The question cards don't link anywhere. Long-tail queries such as "what is tree shaking interview question" or "difference between setTimeout and setInterval" have nothing to land on.
   **Fix:** add `/interview/.../q/[slug]` pages with an open answer, a code example and related questions.
10. **Stale or duplicated titles.** Level pages say "(2025)" in November 2026. The hub titles end in "- DevVlt | DevVlt" because the layout template adds the brand a second time. The `htmldate` publication dates are 2025-02/03 on the hubs, and no visible dates appear anywhere.
11. **No E-E-A-T signals on question pages.** There is no author or reviewer, no "last updated" date and no sourcing. View counts are the only trust signal. See `/seo content`.
12. **Advertised counts don't match what's shown.** "32+ questions" appear on `/javascript/easy`, but 8 show on load ("Load More"). The intro text uses "0+" when the count is 0.

### ALIGNED / positives
- The homepage has `Organization`, `WebSite` + `SearchAction` and `FAQPage` schema. Its title and H1 are clear and free-first.
- The level and seniority segmentation (easy/medium/hard, junior/mid/senior) matches the "beginner vs experienced" framing the SERP rewards.
- Level pages have breadcrumbs plus `BreadcrumbList`.
- The in-browser code runner is a real differentiator. None of the top results for the interview-question queries offer it.

## Per-query SERP vs page

| Query | SERP dominant type (confidence) | DevVlt page | Mismatch | SXO Gap Score |
|---|---|---|---|---|
| javascript interview questions | Blog listicle with open answers (~80%); question bank (~10%); GitHub (~10%) | `/interview/language-specific/javascript`: gated app list, 8 titles, 5 collapsed answers | HIGH | 24/100 |
| frontend developer interview questions | Blog listicle (~80%); Glassdoor UGC (~10%); GitHub (~10%) | `/interview/by-profession/frontend` (`/senior` is a little better: 12 Qs, intro, breadcrumbs) | HIGH | 25/100 |
| coding challenges online | Comparison listicle "best sites" (~60%); explainer (~30%) | `/code-challenge`: tool page, no H1, 6/50 free | CRITICAL | 22/100 |
| senior mobile developer interview questions | Glassdoor UGC (~95%); hiring guide (Yardstick) | `/interview/by-profession/mobile/senior`: **0 questions** | CRITICAL | 5/100 |
| devvlt (brand) | Finance (DVLT ticker), Devvolt GitHub; no devvlt.com | Homepage (the strongest page, but not surfaced) | CRITICAL (visibility) | n/a |

SXO Gap Score breakdown for the JS hub (Page Type / Depth / UX / Schema / Media / Authority / Freshness):
- 5/15: wrong format
- 2/15: about 240 words, 5 answers
- 8/15: clean filters, but answers are collapsed and the H1 is lowercase
- 1/15: no schema on the hub
- 2/15: no code blocks or visuals visible
- 3/15: no author
- 3/10: no dates

Total: 24.

The frontend hub scores about the same (25). Code-challenge: 4/6/9/0/0/2/1 = 22. Senior mobile: 0/0/3/1/0/1/0 = 5.

## User stories (signal-cited)

1. **Junior job-seeker (awareness):** As a junior developer, I want to read many JS questions with model answers on one page, because I have an interview this week, but I'm blocked by DevVlt showing only 5 collapsed answers before a sign-up wall.
   *Signal:* the top results promise "48 ... (With sample answers)" and "Top 55 ... (With Free PDF)".
2. **Experienced dev (consideration):** As a mid/senior engineer, I want questions segmented by level, because beginner lists waste my time, but I'm blocked by empty senior pages (mobile, backend, fullstack).
   *Signal:* the titles "for Beginners and Experienced" (PW Skills) and Procoders' beginner/advanced levels.
3. **Senior mobile engineer (consideration):** As a senior iOS/Android dev, I want real reported questions on architecture, SOLID, concurrency, Swift struct vs class and Compose, because I want to know what companies actually ask, but I'm blocked by DevVlt having 0 mobile questions.
   *Signal:* Glassdoor pages hold about 95% of that SERP, and their snippets cite exactly those topics.
4. **Hiring manager (decision):** As a hiring manager, I want questions plus "what a good answer looks like" for interviewing candidates, because I need to evaluate candidates consistently, but I'm blocked by DevVlt being written only for candidates.
   *Signal:* Yardstick, Revelo ("What to Ask and Expect") and Adaface rank for the role queries.
5. **Platform shopper (consideration):** As a learner comparing practice sites, I want a list of the best coding-challenge platforms, because I don't know which one to commit to, but DevVlt has no presence in those lists.
   *Signal:* "10 Best Coding Challenge Websites" and "Top 15 Websites for Coding Competitions" dominate "coding challenges online".

## Persona scores (sorted weakest first; Relevance / Clarity / Trust / Action, 25 each)

| Persona | R | C | T | A | Total | Top improvements |
|---|---|---|---|---|---|---|
| Hiring manager (Yardstick/Revelo/Adaface signal) | 5 | 8 | 6 | 4 | **23** | Add a "What interviewers look for / red flags" block per question. Add a "For interviewers" printable set and a CTA such as "Use this question set in your interview loop". |
| Quick-answer seeker (AI Overview / snippet intent) | 14 | 7 | 6 | 8 | **35** | Put a visible 40-60 word answer under each question as H3 + paragraph. Add a TOC with jump links. Give each question a canonical URL. |
| Senior developer (incl. mobile) | 10 | 11 | 6 | 10 | **37** | Populate the senior pages (mobile, backend, fullstack) with 20+ questions covering architecture, system design, concurrency and leadership. Hide empty levels. Add author credentials (e.g. "Reviewed by a Staff iOS Engineer"). |
| Junior job-seeker | 17 | 13 | 8 | 15 | **53** | Show 20+ answers openly, with code blocks. Add a 150-word intro and an H2 per level. Add "Last updated Nov 2026" and fix the "(2025)" titles. Keep the "No credit card" CTA, but place it after the free value. |
| Coding practicer (`/code-challenge`) | 18 | 14 | 9 | 16 | **57** | Add the H1 "Free JavaScript & Python Coding Challenges (Run in Browser)". Give each challenge its own crawlable URL with problem, examples and hints. Free up 15-20 challenges. Add `SoftwareApplication`/`LearningResource` schema. |

## Prioritized fixes
1. Make empty question pages (count 0) return 404 or `noindex` and remove them from the sitemap (69 URLs). Fix the empty `FAQPage` output and the "0+" copy. (CRITICAL)
2. Switch canonicals, `metadataBase` and the sitemap to `https://www.devvlt.com`. Resubmit in GSC and request indexing of the homepage and hubs. (CRITICAL/HIGH)
3. Rebuild the hub template as a hybrid that fits the SERP:
   - H1 "JavaScript Interview Questions and Answers (2026)"
   - 150-word intro with a TOC
   - H2 Easy / Medium / Hard
   - 20+ open answers with code
   - a "Practice this in the code editor" CTA after each section
   - gated extras (AI mock interview, progress tracking)
   - author and updated date
   - `ItemList` + `BreadcrumbList` schema (HIGH)
4. Make the FAQ/QA schema match visible content only. (HIGH)
5. Add per-question URLs (`/interview/.../q/[slug]`) for long-tail coverage. (MEDIUM)
6. Fix the titles: remove the "| DevVlt | DevVlt" duplication, use a dynamic current year, lead with "Questions and Answers". (MEDIUM)
7. For "coding challenges online": do outreach to the "best coding challenge websites" listicles, and add an H1 and per-challenge URLs to `/code-challenge`. (HIGH)
8. Brand entity: add `sameAs` profiles, write "DevVlt (Dev Vault)" disambiguation copy, and create GitHub/LinkedIn/Product Hunt listings. (CRITICAL for the brand query)

Cross-skill: `/seo content` (E-E-A-T, thin content), `/seo schema` (ItemList/QAPage/LearningResource), `/seo page` (template audit of the hub and level pages). No local intent was found, so `/seo local` is not needed.

## Structured findings (audit-data.json, category "Search Experience")
```json
[
 {"id":"sxo-empty-pages","severity":"critical","title":"69/110 level/category URLs render 0 questions but are indexable and in sitemap","evidence":"render of /interview/by-profession/mobile/senior: 'Oops, no questions here... yet!', FAQPage mainEntity []","fix":"notFound()/noindex when count==0; exclude from sitemap"},
 {"id":"sxo-brand-invisible","severity":"critical","title":"Brand query 'devvlt' returns no devvlt.com result","evidence":"SERP: DVLT ticker, Devvolt GitHub, Devolt","fix":"GSC www property, sameAs, entity profiles"},
 {"id":"sxo-pagetype-mismatch-qa","severity":"high","title":"Gated app-list vs SERP long-form open-answer listicles","evidence":"JS hub ~240 words, 5 collapsed answers; competitors 36-65 open answers, ~5000 words","fix":"Hybrid template with 20+ visible answers, intro, TOC, author/date"},
 {"id":"sxo-answers-hidden","severity":"high","title":"Answers collapsed behind 'Show Answer' and sign-up gate","evidence":"answer text absent from visible DOM; only in JSON-LD/RSC","fix":"server-render visible answers"},
 {"id":"sxo-schema-mismatch","severity":"high","title":"FAQPage lists 10 Q&As while only 5 viewable","evidence":"/javascript/easy, /frontend/senior","fix":"ItemList/QAPage for visible content only"},
 {"id":"sxo-canonical-host","severity":"high","title":"Canonicals/sitemap non-www; non-www 308 -> www","fix":"metadataBase + sitemap to https://www.devvlt.com"},
 {"id":"sxo-code-challenge-mismatch","severity":"high","title":"'coding challenges online' SERP is comparison listicles; /code-challenge lacks H1/schema, 44/50 Premium","fix":"outreach + retarget long-tail tool queries; H1; per-challenge URLs"},
 {"id":"sxo-no-question-urls","severity":"medium","title":"No per-question URLs for long-tail"},
 {"id":"sxo-stale-titles","severity":"medium","title":"'(2025)' in titles in Nov 2026; '| DevVlt | DevVlt' duplication"},
 {"id":"sxo-eeat","severity":"medium","title":"No author/reviewer/updated date on question pages"}
]
```

## Limitations
- The SERP data comes from the WebSearch tool, not a live, localized Google SERP. Ads, PAA, AI Overview, featured snippets and related searches were not shown, so user stories are built from ranking titles and snippets only.
- Search volume, rankings, CTR and GSC data were not available.
- Competitor depth was verified on one page by direct fetch (Hyring frontend). Other competitors were judged from titles and snippets.
- Signed-in behavior and the full Premium content were not assessed.
- Core Web Vitals and mobile rendering were not measured.
- The empty-page detection is a string match for "no questions here" on raw HTML (`--mode never`) across the 110 level/category sitemap URLs. The top-level category hubs were not all checked.
