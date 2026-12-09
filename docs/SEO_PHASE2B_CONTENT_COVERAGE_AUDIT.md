# SEO Phase 2B: Quick-Answer Coverage Audit

Date: 2026-12-02 · Status: **read-only audit. No code, data, access or deployment changes.**

Scope: every registered technology (`constants/languageCategories.ts`) and role (`constants/roleCategories.ts`), against the live `interview_hub` database (`interviewquestions`, `professionquestions`).

Method: one read-only Node script (`find` with projections, `countDocuments`, secondary-preferred reads). Category matching reproduces the app exactly: interview categories are case-insensitive and anchored, plus `legacyDbValues`; profession categories are exact matches. "Existing fully free" is recomputed with the app's rule, `selectGuestPublicQuestionIds`, which takes the first 8 per category in beginner-first order (level, then `_id`). Content quality was checked by reading every quick answer that could become a preview (see §5).

---

## 1. Executive summary

- **Database:** 946 documents. 686 are interview questions (390 enhanced v2, 296 legacy) and 260 are profession questions (150 v2, 110 legacy).
- **8 technologies are structurally ready:** JavaScript, TypeScript, Next.js, Node.js, Python, Java, SQL and Angular. Every question in these categories is v2 and has a complete `quickAnswer`, `detailedExplanation`, `realWorldExample`, `commonMistakes` and `followUpQuestions`.
- **3 roles are structurally ready:** Frontend, Backend and Full-Stack Developer. All 150 of their questions are v2 and complete.
- **Nothing is editorially approved in data.** All 540 quick answers have `reviewStatus: "draft"`, and no document is `approved` or `in_review`. The only approval record that exists is the Phase 2A code allowlist (8 Next.js Medium IDs).
- **Not ready, enrichment needed:** React (100 legacy questions), HTML (100), CSS (76), Git (20), SharePoint (56) and MuleSoft (53) have **zero** quick answers.
- **Not ready, no content at all:** Software Engineer, Mobile, DevOps, Cloud, Data Analyst, Data Scientist, Cybersecurity and UI/UX Designer have **0 questions**. The Data Analytics technology page also has 0. Software Engineer was named as a priority but cannot take part until questions exist.
- **Quality:** 435 candidate quick answers were read in full. They are consistently accurate, 43–84 words each, and question-specific. **Only 4 need an edit** (3 carried over from Phase 2A, 1 new), and **7 behavioral "illustrative answer" templates** should not be public previews.
- **Capacity:** the approved model (≤ 8 extra quick answers per category and level) allows **259 structural preview slots**: 192 on technology pages and 67 on role pages. **8 are approved today.**
- **Phase 2A still holds.** All 8 pilot fingerprints match the live data, React Medium yields 0, and the unit tests pass (153/153). The 18-vs-11 card difference comes from the guest render window, not from duplicates or pagination (§6.2). One gap needs fixing before Phase 2C: **the main category page does not widen the guest render window** (§6.3).
- **Search Console data is unavailable** in this environment. The prior site audit also had no GSC, rank or volume data. All SEO-value statements below are **hypotheses**, not verified traffic opportunities.

---

## 2. Technology coverage matrix (Language-Specific, `interviewquestions`)

How to read the columns:
- **Existing Fully Free** comes from the current rule. All free questions are Easy because of the beginner-first order.
- **Eligible Additional Previews** = min(8, non-free questions in that category and level with a non-empty `quickAnswer`, excluding behavioral templates). It is *structural* eligibility only. It does not mean approval.
- **Editorial Status:** "Draft, spot-reviewed" means this audit read every candidate and found it accurate apart from the listed exceptions. A human editor still has to approve each one.

| Category | Level | Total | Existing Fully Free | Enhanced V2 | Quick Answers Present | Eligible Additional Previews | Missing Quick Answers | Editorial Status |
|---|---|---|---|---|---|---|---|---|
| HTML | Easy | 25 | 8 | 0 | 0 | 0 | 25 | Legacy, not eligible |
| HTML | Medium | 58 | 0 | 0 | 0 | 0 | 58 | Legacy, not eligible |
| HTML | Hard | 17 | 0 | 0 | 0 | 0 | 17 | Legacy, not eligible |
| CSS | Easy | 18 | 8 | 0 | 0 | 0 | 18 | Legacy, not eligible |
| CSS | Medium | 40 | 0 | 0 | 0 | 0 | 40 | Legacy, not eligible |
| CSS | Hard | 18 | 0 | 0 | 0 | 0 | 18 | Legacy, not eligible |
| JavaScript | Easy | 20 | 8 | 20 | 20 | 8 (of 12) | 0 | Draft, spot-reviewed: no issues |
| JavaScript | Medium | 20 | 0 | 20 | 20 | 8 (of 20) | 0 | Draft, spot-reviewed: no issues |
| JavaScript | Hard | 10 | 0 | 10 | 10 | 8 (of 10) | 0 | Draft, spot-reviewed: no issues |
| TypeScript | Easy | 16 | 8 | 16 | 16 | 8 (of 8) | 0 | Draft, spot-reviewed: no issues |
| TypeScript | Medium | 16 | 0 | 16 | 16 | 8 (of 16) | 0 | Draft, spot-reviewed: no issues |
| TypeScript | Hard | 8 | 0 | 8 | 8 | 8 (of 8) | 0 | Draft, spot-reviewed: no issues (no spare candidates) |
| React | Easy | 23 | 8 | 0 | 0 | 0 | 23 | Legacy, not eligible |
| React | Medium | 57 | 0 | 0 | 0 | 0 | 57 | Legacy, not eligible (Phase 2A pilot scope = 0) |
| React | Hard | 20 | 0 | 0 | 0 | 0 | 20 | Legacy, not eligible |
| Next.js | Easy | 20 | 8 | 20 | 20 | 8 (of 12) | 0 | Draft, spot-reviewed: no issues |
| Next.js | Medium | 20 | 0 | 20 | 20 | **8 approved** (of 20) | 0 | **Phase 2A allowlist** (fingerprinted); 3 drafts need edits |
| Next.js | Hard | 10 | 0 | 10 | 10 | 8 (of 10) | 0 | Draft, spot-reviewed: no issues |
| Node.js | Easy | 20 | 8 | 20 | 20 | 8 (of 12) | 0 | Draft, spot-reviewed: no issues |
| Node.js | Medium | 20 | 0 | 20 | 20 | 8 (of 20) | 0 | Draft, spot-reviewed: no issues |
| Node.js | Hard | 10 | 0 | 10 | 10 | 8 (of 10) | 0 | Draft, spot-reviewed: no issues |
| Python | Easy | 20 | 8 | 20 | 20 | 8 (of 12) | 0 | Draft, spot-reviewed: no issues |
| Python | Medium | 20 | 0 | 20 | 20 | 8 (of 20) | 0 | Draft, spot-reviewed: no issues |
| Python | Hard | 10 | 0 | 10 | 10 | 8 (of 10) | 0 | Draft, spot-reviewed: no issues |
| Java | Easy | 20 | 8 | 20 | 20 | 8 (of 12) | 0 | Draft, spot-reviewed: no issues |
| Java | Medium | 20 | 0 | 20 | 20 | 8 (of 20) | 0 | Draft, spot-reviewed: version-sensitive items (§5) |
| Java | Hard | 10 | 0 | 10 | 10 | 8 (of 10) | 0 | Draft, spot-reviewed: no issues |
| SQL | Easy | 20 | 8 | 20 | 20 | 8 (of 12) | 0 | Draft, spot-reviewed: no issues |
| SQL | Medium | 20 | 0 | 20 | 20 | 8 (of 20) | 0 | Draft, spot-reviewed: no issues |
| SQL | Hard | 10 | 0 | 10 | 10 | 8 (of 10) | 0 | Draft, spot-reviewed: no issues |
| Git | Easy | 8 | 8 | 0 | 0 | 0 | 8 | Legacy; every Easy question is already free |
| Git | Medium | 9 | 0 | 0 | 0 | 0 | 9 | Legacy, not eligible |
| Git | Hard | 3 | 0 | 0 | 0 | 0 | 3 | Legacy, not eligible |
| Angular | Easy | 20 | 8 | 20 | 20 | 8 (of 12) | 0 | Draft, spot-reviewed: no issues |
| Angular | Medium | 20 | 0 | 20 | 20 | 8 (of 20) | 0 | Draft, spot-reviewed: no issues |
| Angular | Hard | 10 | 0 | 10 | 10 | 8 (of 10) | 0 | Draft, 1 edit needed (`…4048`, §5) |
| Data Analytics | — | 0 | 0 | 0 | 0 | 0 | 0 | No content (hidden from grids; route live) |

**Technology totals:** 686 questions. 72 fully free (9 non-empty categories × 8). 390 v2. 390 quick answers. 296 missing. **192 structural preview slots, 8 approved.**

## 3. Role coverage matrix (Role-Based, `professionquestions`)

| Category | Level | Total | Existing Fully Free | Enhanced V2 | Quick Answers Present | Eligible Additional Previews | Missing Quick Answers | Editorial Status |
|---|---|---|---|---|---|---|---|---|
| Frontend Developer | Junior | 15 | 8 | 15 | 15 | 7 (of 7) | 0 | Draft, spot-reviewed: no issues |
| Frontend Developer | Mid | 20 | 0 | 20 | 20 | 8 (of 20) | 0 | Draft, spot-reviewed: no issues |
| Frontend Developer | Senior | 15 | 0 | 15 | 15 | 8 (of 14) | 0 | Draft; exclude template `…c178` |
| Backend Developer | Junior | 15 | 8 | 15 | 15 | 6 (of 6) | 0 | Draft; exclude template `…4092` |
| Backend Developer | Mid | 20 | 0 | 20 | 20 | 8 (of 19) | 0 | Draft; exclude template `…40a6` |
| Backend Developer | Senior | 15 | 0 | 15 | 15 | 8 (of 14) | 0 | Draft; exclude template `…40b5` |
| Full-Stack Developer | Junior | 15 | 8 | 15 | 15 | 6 (of 6) | 0 | Draft; exclude template `…b991` |
| Full-Stack Developer | Mid | 20 | 0 | 20 | 20 | 8 (of 19) | 0 | Draft; exclude template `…b9a4` |
| Full-Stack Developer | Senior | 15 | 0 | 15 | 15 | 8 (of 14) | 0 | Draft; exclude template `…b9b4` |
| SharePoint Developer | Junior | 12 | 8 | 0 | 0 | 0 | 12 | Legacy, not eligible |
| SharePoint Developer | Mid | 29 | 0 | 0 | 0 | 0 | 29 | Legacy, not eligible |
| SharePoint Developer | Senior | 15 | 0 | 0 | 0 | 0 | 15 | Legacy, not eligible |
| MuleSoft Developer | Junior | 14 | 8 | 0 | 0 | 0 | 14 | Legacy, not eligible |
| MuleSoft Developer | Mid | 29 | 0 | 0 | 0 | 0 | 29 | Legacy, not eligible |
| MuleSoft Developer | Senior | 10 | 0 | 0 | 0 | 0 | 10 | Legacy, not eligible |
| Software Engineer | — | 0 | 0 | 0 | 0 | 0 | 0 | No content |
| Mobile Developer | — | 0 | 0 | 0 | 0 | 0 | 0 | No content |
| DevOps Engineer | — | 0 | 0 | 0 | 0 | 0 | 0 | No content |
| Cloud Engineer | — | 0 | 0 | 0 | 0 | 0 | 0 | No content |
| Data Analyst | — | 0 | 0 | 0 | 0 | 0 | 0 | No content |
| Data Scientist | — | 0 | 0 | 0 | 0 | 0 | 0 | No content |
| Cybersecurity Specialist | — | 0 | 0 | 0 | 0 | 0 | 0 | No content |
| UI/UX Designer | — | 0 | 0 | 0 | 0 | 0 | 0 | No content |

**Role totals:** 260 questions, of which 259 are matched to a role and 1 is an orphan (below). 40 fully free. 150 v2. 150 quick answers. 110 missing. **67 structural preview slots, 0 approved.** Role pages do not yet receive previews at all (§6.3).

### Data-consistency findings (report only, nothing changed)

| Finding | Detail | Impact |
|---|---|---|
| Orphan profession document | `67ec35b267719853c333a6f9` ("What is MuleSoft, and how does it support enterprise integration?", junior) has **no `category` field** | Invisible on every page. Probably meant to be `mulesoft`. Data fix for a later milestone |
| Registry vs stored casing | Registry `Javascript` ↔ stored `JavaScript`; `TypeScript` ↔ `typescript`; `React` ↔ `react` | Works because matching is case-insensitive. Nothing to do until a normalization migration |
| Legacy spelling resolved | `Next` and `Node` legacy values: 0 documents. All are stored as `Next.js` / `Node.js` | `legacyDbValues` still needed for Node (canonical is `Node`) |
| Type taxonomy is uninformative | SQL 50/50 and Angular 50/50 are `Conceptual`; Next.js Easy 20/20 `Conceptual`; all frontend `Technical` | Type filter pages add little and should not get their own preview sets (they don't) |
| Type case variants | TypeScript uses lowercase types (`conceptual`, `scenario`), other v2 sets use capitalized types; legacy sets mix both | Already normalized by `taxonomyKey` |
| Duplicate questions | **None within any category.** One title appears in two categories, "What is a closure, and when is it useful?" (JavaScript Medium and Python Medium), with different, language-specific answers | Not a defect |
| Level values | Clean: exactly `easy/medium/hard` and `junior/mid/senior` | — |
| Data Analytics | Registered as a technology *and* as a role. 0 documents under either | Thin-content risk if the routes stay indexable (check `lib/seo/indexability.ts` handling) |

## 4. Enhanced vs legacy coverage

| Collection | Total | V2 (complete) | Legacy | Quick answers | `reviewStatus` |
|---|---|---|---|---|---|
| `interviewquestions` | 686 | 390 (100% of v2 complete) | 296 | 390 | 390 `draft`, 296 none |
| `professionquestions` | 260 | 150 (100% of v2 complete) | 110 | 150 | 150 `draft`, 110 none |

- Coverage is **all-or-nothing per category**. No category mixes v2 and legacy, so "enrich a few questions" does not apply anywhere: a category is either ready or entirely legacy.
- "Complete" means `quickAnswer` + `detailedExplanation` + `realWorldExample` + non-empty `commonMistakes` + non-empty `followUpQuestions`. Code examples exist on every v2 technology question. On role questions they are partial and appropriate (for example, Frontend Senior has 0 of 15, which suits architecture questions).
- All 540 v2 documents carry `tags` (for example `["typescript","narrowing","type-predicate"]`), and 528 carry `references`. The 12 without references are behavioral questions.
- Legacy sets (React, HTML, CSS, Git, SharePoint, MuleSoft) have only `answer` and mostly `codeExample`. Per the Phase 2A rule, **legacy `answer` text is never shown as a quick answer.**

## 5. Quick-answer quality findings

**Reviewed:** all 452 non-free quick answers, which are the candidates that could become previews. 435 were read in full in this audit. The other 17, Next.js Medium, rely on the Phase 2A review, and the 3 flagged ones were re-read. The 96 free quick answers are already public and were only checked automatically.

**Automated checks (all 540):**
- Length is 43–84 words. Medians run from 50 words (SQL) to 71 (Backend). No answer is too short or too long for a preview, and none contains code fences.
- Readability is consistent: a first-person interview voice ("I use…", "I would…") in 480 of 540, which suits "how to answer in an interview" content.
- No two quick answers are identical. 47 have low word overlap with their question. Each of those was read, and all are on-topic: they are scenario answers that use different vocabulary from the question, for example the SSRF and backpressure questions.

**Accuracy and relevance:** the content is high quality across the board. Spot checks covered known pitfalls, and every one was handled correctly:
- `fetch` does not reject on 4xx/5xx
- default parameters apply on `undefined`, not `null`
- `Promise.any` rejects with `AggregateError`
- `typeof null` returns `"object"`
- Python mutable default arguments
- GIL vs free-threaded builds
- `EXPLAIN ANALYZE` executes the statement
- `COUNT(*)` vs `COUNT(col)`
- the LEFT JOIN `ON` vs `WHERE` filter difference
- `error.tsx` must be a Client Component
- `NEXT_PUBLIC_` exposure
- Java pass-by-value
- `volatile` does not make `count++` atomic
- `exec` vs `spawn` and shell injection

Security answers consistently put enforcement at the server boundary.

**Items needing editorial action before they could be previewed:**

| ID (suffix) | Category · Level | Issue | Action |
|---|---|---|---|
| `…94ea` | Next.js · Medium | Unclear sentence: "I do not use it as a database access-control mechanism" (from Phase 2A) | Edit |
| `…94ee` | Next.js · Medium | `proxy.ts` "replaces middleware.ts for the Node.js runtime" is imprecise (from Phase 2A) | Edit |
| `…94e5` | Next.js · Medium | `use cache` / Cache Components is Next.js 16-specific (from Phase 2A). The site itself runs 15.1, but the answer describes current Next.js correctly | Re-check wording; hold |
| `…4048` | Angular · Hard | "Zoneless is the default in Angular v21 and later" should say it is the default *for new applications*. Existing apps keep Zone.js until they migrate | Edit |

**Exclude from previews by rule.** These are behavioral "illustrative answer" templates. They say so explicitly ("An illustrative answer I would adapt…", "This is an illustrative framework, not a personal experience claim"). That framing makes sense behind sign-in but reads poorly as a public answer, and these answers add little search value:
- Frontend `…c178`
- Backend `…4092`, `…40a6`, `…40b5`
- Full-Stack `…b991`, `…b9a4`, `…b9b4`

Frontend `…c177` is behavioral too, but it is a concrete method answer with no template framing. It is acceptable, though low priority.

**Version-sensitive answers.** They are accurate today but should be re-checked at each major release:
- Next.js 16 items (above)
- Angular signals, `@if` / `@for`, zoneless
- Java virtual threads, records, sealed types, pattern matching
- Python free-threaded CPython
- Node.js permission model (`…94ca`) and the built-in test runner

**Redundancy within category and level.** Topic clusters repeat, so each category and level needs a diversity rule, not just "first 8":
- Backend Mid has three idempotency/webhook answers (`…409d`, `…40a4`, `…409e`)
- Backend Senior has payment, outbox, saga and message platform, which overlap heavily
- Full-Stack repeats Backend themes: payment idempotency, zero-downtime migration, modular monolith
- Node.js Medium has several overlapping security scenarios
- Next.js Medium has a security cluster (`…94e2`, `…94e3`, `…94ed`, `…94ef`, `…94f0`), as Phase 2A noted

Across categories, idempotency and expand-contract migrations appear in Java, SQL, Node.js, Python, Backend and Full-Stack. The answers differ and are framed per stack, which is acceptable, but cross-linking is better than previewing the same idea on every page.

**Coverage of interview topics:** good. Each ready category spans fundamentals, async/concurrency, security, performance, testing and debugging. TypeScript Hard (8 questions) and Frontend Junior (7 candidates) have **no spare candidates**: if one fails review, that scope gets fewer than 8.

## 6. Phase 2A verification

### 6.1 Checks

| Check | Result | Evidence |
|---|---|---|
| Next.js Medium has 8 selected previews | ✅ | All 8 allowlisted IDs exist in Next.js · medium, none is fully free, and **all 8 SHA-256 fingerprints match the live `quickAnswer`** (recomputed in this audit) |
| React Medium has no eligible previews | ✅ | 0 of 100 React documents have `quickAnswer`. Scope `approved: []` |
| Existing fully free answers remain | ✅ | The free set is still the first 8 Easy questions per category. Unit tests assert free questions pass through unchanged and are never downgraded |
| No protected content in guest HTML / RSC / JSON-LD | ✅ unit · ⚠️ live not re-run | `npm run test:unit`: **153/153 pass**, including sentinel-leak, allow-list-key and FAQ-exclusion tests. The black-box `phase0-security-check.mjs` was **not re-run**: the only server running (`:3000`) did not respond within 110 s, and the script expects a production build. Last live result (Phase 2A, same day, same code): 225 passed, 0 failed |
| Preview selection stable across routes | ✅ | One canonical `Map` per category from `getCachedGuestQuickAnswerPreviews`, used by the main page and the filter pages. Order is allowlist order, independent of likes and DB order |
| Pilot rollback functional | ✅ unit | Rollback tests (code flag + `QUICK_ANSWER_PREVIEW_PILOT=off`) pass. No DB dependency |

### 6.2 Reconciling 18 vs 11 visible cards

This is **not** caused by duplicates or by pagination of the database query.

- Next.js Medium has **20 unique documents**: 20 distinct `_id`s and no duplicate titles. None is fully free, because all 8 free Next.js questions are Easy.
- The level page sorts within the level by `likes` and then `_id`. Every Next.js Medium question has `likes: 0`, so the order is pure `_id`. The 8 allowlisted questions sit at positions 0, 2, 4, 6, 7, 8, 11 and **17**.
- `GUEST_INITIAL_VISIBLE_COUNT` = 8 free + 3 locked = **11**. That was the guest's first-load window before the pilot.
- `getGuestInitialVisibleCount` widens the window to the last preview's index + 1 = **18**, so every preview is server-rendered. That gives 8 preview cards + 10 locked cards. The remaining 2 locked questions appear after "Load more".

So 11 is the old client window and 18 is the pilot window. It is a display decision, and the data was never duplicated.

### 6.3 Gaps to fix in Phase 2C (none is a leak)

1. **The main category page does not widen the guest window.** `app/(root)/interview/language-specific/[category]/page.tsx` passes `previews` into redaction but does not pass `guestInitialVisibleCount`. On `/interview/language-specific/next`, the Medium previews start after the 20 Easy questions, so they are in the RSC payload (approved text only) but **not in the first-load HTML**. Guests see them only after "Load more". This is safe, but it is inconsistent with the level page. Phase 2C must decide whether the main page renders previews in HTML (24 previews could make a very long first load) or treats the **level page as the canonical home** for previews. The second option is recommended (§7.4).
2. **Role routes are not wired.** `by-profession/[role]` and `[role]/[filter]` call `redactQuestionsForViewer` without `previews`. The fetcher and selector already accept `model: "profession"`, so the wiring is small.
3. **The approval record lives only in code.** Approval exists only as the code allowlist, and `reviewStatus` in MongoDB is still `draft` for the approved 8 as well.

## 7. Missing-content priorities

Ranked using the five requested criteria. The **SEO value column is a hypothesis**: there is no Search Console, volume or rank data. It reflects general demand for these interview topics, not measured DevVlt traffic.

| Rank | Category | Missing quick answers | Content quality | Effort to make safe | SEO value (hypothesis) | Recommendation |
|---|---|---|---|---|---|---|
| 1 | **React** | 100 (all) | Legacy `answer` + code; not reviewed in 2B | High: write and review 100 new quick answers, or upgrade to v2 | Very high (core frontend topic) | Top enrichment target. Start with Medium (57), then Easy non-free (15) and Hard (20) |
| 2 | **Software Engineer** (role) | n/a (0 questions) | — | Highest: new content | High (broad role query) | New question set first. Out of scope for "enhancement" |
| 3 | HTML | 100 | Legacy | High | Medium | Enrich after React |
| 4 | CSS | 76 | Legacy | High | Medium | Enrich after React |
| 5 | Git | 20 | Legacy | Low (12 non-free questions) | Low–medium | Cheap quick win: Easy is already 100% free |
| 6 | DevOps / Cloud / Data Scientist / Data Analyst / Cybersecurity / Mobile / UI/UX | 0 questions | — | New content | Mixed | Content roadmap item, not Phase 2C |
| 7 | SharePoint / MuleSoft | 109 | Legacy | Medium | Low (niche) | Low priority. Fix the orphan document first |

The **ready** categories need no content work, only editorial approval: JavaScript, TypeScript, Python, Next.js, Node.js, Java, SQL, Angular, Backend, Full-Stack and Frontend. Of the requested priority list, **JavaScript, TypeScript, Python, Next.js, Backend and Full-Stack are ready now. React and Software Engineer are not**, and the data does not support prioritizing them for Phase 2C previews.

## 8. Recommended rollout order

Each wave is gated on editor sign-off and a measurement window. The waves below are a proposal, not decisions.

| Wave | Scopes | Previews (max) | Rationale |
|---|---|---|---|
| **2C-1** | JavaScript, TypeScript, Python, Node.js: **Medium only**. Next.js Medium: keep the current 8 | 4 × 8 + 8 = 40 | Highest-demand ready stacks. Medium has the most choice (16–20 candidates) for topic diversity. One level per category keeps the comparison against non-preview levels clean |
| **2C-2** | Backend and Full-Stack: **Mid only** (technical questions only) | 16 | First role pages. Needs route wiring (§6.3.2) |
| **2C-3** | The same categories at Hard/Senior, then Easy/Junior. Next.js Easy and Hard | up to ~110 | Easy/Junior already have 8 free questions, so the marginal value of more previews there is lower. Hard/Senior first |
| **2C-4** | Frontend, Java, SQL, Angular (all levels) | up to 93 | Ready but lower priority. Fix Angular `…4048` first |
| Later | React, HTML, CSS, Git (after enrichment); new role sets | — | Content milestones, then the same review process |

Before moving to the next wave, compare GSC impressions and CTR for preview level pages against non-preview level pages in the same category, plus sign-up conversions from the preview note's links. This is Phase 2A recommendation 4.

## 9. Security and SEO considerations

**Security (preserve exactly):**
- Redaction stays server-side and allow-list based (`toQuickAnswerPreview` rebuilds the object, it never deletes keys). Previews stay `isLocked: true`.
- The preview text comes only from the fingerprint-verified map. An edited or emptied `quickAnswer`, or a level or category move, silently drops the question back to locked.
- Access depends only on sign-in state and question ID. Nothing reads the user agent, `headers()` or Googlebot. Crawlers and guests get identical payloads.
- Legacy `answer`, `detailedExplanation`, code, mistakes, follow-ups, references, `tags`, `contentVersion` and `reviewStatus` never reach guests.
- Pages are dynamic (`private, no-store`). If ISR or edge caching arrives later, only the guest variant may be cached, and rollback must purge pilot paths.
- Run `phase0-security-check.mjs` against a production build with `USER_COOKIE` and `ADMIN_COOKIE` before each wave. The authenticated checks were still skipped in Phase 2A.

**SEO:**
- Keep previews **out of `FAQPage`** (Phase 2A decision). FAQ markup should continue to come only from fully free answers in the render window. Adding QAPage or FAQ markup for gated-adjacent content is a separate decision.
- The level page should be the canonical, server-rendered home for its 8 previews. Metadata descriptions already state the preview count accurately.
- The guest window grows with previews (up to 8 + ~10 locked cards on a level page). Keep this bounded and check Core Web Vitals on mobile per wave.
- Thin pages: 0-question routes (8 roles, Data Analytics) and all-locked legacy level pages gain nothing from Phase 2C. Confirm their indexability handling separately.
- Avoid presenting the same idea (idempotency, expand-contract migration) as a public preview on many pages. Prefer stack-specific topics per page.

## 10. Proposed Phase 2C implementation milestones

**M1: Approval workflow (no access change).**
- Generate a candidate sheet per scope. Rules for stable selection of eight:
  1. Pool = non-free, v2, non-empty `quickAnswer`, same category and level, not a behavioral template, not flagged in §5.
  2. Rank by **topic diversity first**: at most one question per primary tag cluster.
  3. Then **type diversity**: mix conceptual, scenario, comparison and debugging.
  4. Then `_id` ascending as the deterministic tie-break.
- An editor approves IDs, and each approval is recorded in `QUICK_ANSWER_PREVIEW_PILOT` as `{ id, quickAnswerSha256, topic }`, as today.
- Keep the code allowlist as the source of truth for 2C. Moving the gate into data (`reviewStatus: "approved"` + stored fingerprint) needs DB writes and an admin review UI, so it belongs to a later milestone.

**M2: Consistent routes.**
- Wire `previews` into `by-profession/[role]` and `[role]/[filter]`.
- Decide the main-category-page behaviour (§6.3.1). The recommendation: keep its default window and treat level pages as the canonical preview HTML. The alternative is to pass `getGuestInitialVisibleCount` with a cap.
- Keep **one canonical set per category**, shared by the main, level and type routes. Type pages never get their own eight.

**M3: Tests**, extending `scripts/tests/quick-answer-preview.test.mjs`:
- Per-scope cap of 8 across 3 levels (≤ 24 per category).
- The profession model is honoured, and role pages redact with previews.
- Main, level and type pages produce the identical `Map` for a category.
- Behavioral and template IDs are rejected if allowlisted by mistake (optional guard: reject `quickAnswer` containing "illustrative").
- Fixture snapshots for each new scope, with `SECRET-*` sentinels on every protected field.
- JSON-LD never contains preview text.
- Disabling the env kill switch (`QUICK_ANSWER_PREVIEW_PILOT=off`) zeroes every scope.
- Extend `phase0-security-check.mjs` section 5c and `phase1-seo-check.mjs` with every new scope path (expected preview count, no protected keys in RSC, Googlebot parity).

**M4: Reversible rollout.**
- Ship one wave per deploy.
- Rollback at three levels: remove a single entry (one question), empty one scope's `approved` (one page), or the global env switch or code flag (everything). None of these touches MongoDB.
- Measure each wave for 2–4 weeks before the next.

**M5: Content milestones** (separate from 2C):
- React v2 quick answers, Medium first.
- Git v2.
- Fix the 4 flagged drafts.
- Assign the orphan MuleSoft document to a category.
- Software Engineer question set.

---

### Appendix: what this audit did and did not do

- **Did:**
  - Read-only MongoDB queries
  - Read source files
  - Ran `npm run test:unit` (153/153 pass)
  - Recomputed the pilot fingerprints
  - Attempted one guest `GET` against the local dev server (timed out)
- **Did not:**
  - Write to MongoDB, or run migrations or question generation
  - Change guest access, Clerk or Stripe
  - Change code (the only file added is this report)
  - Commit or deploy
- **Not verified:**
  - The live HTML/RSC/JSON-LD black-box run for this milestone (see §6.1)
  - Search Console demand
  - Signed-in live behaviour
