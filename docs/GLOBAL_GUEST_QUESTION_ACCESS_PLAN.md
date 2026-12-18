# Global Guest Question Layout and Access Policy

Date: 2026-12-14 · Status: **implemented and validated locally. Not committed, not deployed. Strict policy NOT active** · MongoDB: **read-only, no writes**

## Summary

This change has two independent parts.

1. **Compact guest layout on every level page.** It is the TypeScript Medium pilot design, extended to:
   - every registered Language-Specific category at Easy, Medium and Hard;
   - every Role-Based category at Junior, Mid and Senior.

   Guests see the answers they can read first, then one registration CTA, then the locked questions as a compact title list. There are no blurred cards. This part is presentation only and is on by default. It has env kill switches.

2. **Strict guest access policy.** It sits behind the server-side flag `GUEST_ACCESS_POLICY`. The code default is `preview`, which is the current production behaviour.
   - Setting `GUEST_ACCESS_POLICY=strict` turns off the 39 public Medium quick answers.
   - It also limits the fully-free set to Easy/Junior.
   - The approval allowlists in `lib/access/quickAnswerPreview.ts` are untouched, so switching back restores the exact previews.
   - **Activating strict needs owner approval** (§7).

**Key finding.** In every populated category, all 8 existing fully-free questions are already Easy (Junior for roles). This was checked against live data, read-only.

So strict changes exactly one thing: the 39 Medium quick answers on 5 Medium pages. Easy, Hard, every role page and every signed-in view are byte-identical between the two policies. Unit tests and the live matrix both verify this.

---

## 1. Access: existing vs proposed

**Guests and Googlebot** (always the same rules):

| Page | Existing (`preview`, default) | Proposed (`strict`) |
|---|---|---|
| Easy | 8 fully-free questions with every section; other Easy questions show titles only | **Unchanged**: the same 8 IDs, same objects |
| Medium: JavaScript, TypeScript, Next.js, Node.js | 8 quick-answer previews each; the rest titles only | Titles only |
| Medium: Python | 7 quick-answer previews (logging is still pending); the rest titles only | Titles only |
| Medium: HTML, CSS, React, Java, SQL, Git, Angular | Titles only (no approved previews) | Unchanged |
| Hard (all categories) | Titles only | Unchanged |
| Role Junior | 8 fully-free questions; the rest titles only | Unchanged |
| Role Mid / Senior | Titles only | Unchanged |
| Category hubs and type pages | Same free set. Hubs and type pages of the 5 preview categories also carry those previews | Same free set, no previews |

**Signed-in users:** full access everywhere, unchanged under both policies. That includes likes, filters, sort, pagination and search.

**Entry-level guard (strict only).** Under strict, the existing free selection (first 8 in beginner-first order) is also filtered to Easy/Junior.
- Today this is a no-op. The smallest case is Git, with exactly 8 Easy questions.
- If a category ever has fewer than 8 Easy questions, strict will free fewer questions rather than a Medium one.
- The guard can only remove IDs from the existing set. It never adds a different question.

### Live counts (guest, `preview` policy, 2026-12-14)

| Category | Easy (free/total) | Medium (previews/total) | Hard |
|---|---|---|---|
| HTML | 8/25 | 0/58 | 17 locked |
| CSS | 8/18 | 0/40 | 18 locked |
| JavaScript | 8/20 | **8**/20 | 10 locked |
| TypeScript | 8/16 | **8**/16 | 8 locked |
| React | 8/23 | 0/57 | 20 locked |
| Next.js | 8/20 | **8**/20 | 10 locked |
| Node.js | 8/20 | **8**/20 | 10 locked |
| Python | 8/20 | **7**/20 | 10 locked |
| Java, SQL, Angular | 8/20 | 0/20 | 10 locked |
| Git | 8/8 | 0/9 | 3 (noindex, thin) |
| Data Analytics | 0 questions (noindex) | | |

Roles with content:

| Role | Junior | Mid | Senior |
|---|---|---|---|
| Frontend, Backend, Fullstack | 8/15 | 20 locked | 15 locked |
| SP | 8/12 | 29 locked | 15 locked |
| MuleSoft | 8/14 | 29 locked | 10 locked |

The other 8 roles have no questions; their pages are noindex.

---

## 2. Reusable architecture

There is one shared listing (`BaseInterviewList`, grouped branch) used by both page families. There is no category-specific code.

| File | Change |
|---|---|
| `lib/access/guestAccessPolicy.ts` | **New**, dependency-free. `getGuestAccessPolicy(env)` returns `"preview"` (default) or `"strict"`. Only those exact values are recognised; typos fall back to the default. |
| `lib/access/quickAnswerPreview.ts` | `isQuickAnswerPreviewPilotEnabled` returns false under strict. It is the single choke point for every preview path: the candidate-ID read, the selection, level pages, hubs, type pages, metadata and hub badges. Allowlists are not modified. |
| `lib/data/questionQuery.ts` | `selectGuestPublicQuestionIds(..., { entryLevelOnly })`, the guard described in §1. |
| `lib/data/cachedFetchers.ts` | Passes `entryLevelOnly: isStrictGuestAccessPolicy()`. |
| `lib/access/guestQuestionLayout.ts` | The TypeScript-only allowlist is replaced by a rule: every level filter of either model. Kill switches `GUEST_GROUPED_LAYOUT=off` and `GUEST_GROUPED_LAYOUT_DISABLED_PAGES` (wildcards allowed). |
| `components/BaseInterviewList.tsx` | Grouped branch: when nothing is readable (all Hard pages; Medium pages under strict), the headings read "TypeScript Medium interview questions" instead of "More …". Icons follow the accent. |
| `components/question/GuestRegistrationCTA.tsx` | `hasReadable` gives "Unlock all N answers" instead of "Unlock the remaining N". `accent` gives the secondary blue on role pages. |
| `components/RoleInterviewList.tsx` | Passes `guestLayout` and `guestTopicLabel` through. |
| `app/(root)/interview/by-profession/[role]/[filter]/page.tsx` | Decides `groupedGuestLayout` from `!userId` and the route, as the language page already did. |
| `app/(root)/interview/language-specific/[category]/[filter]/page.tsx` | Comment only. It already used the gate. |
| `scripts/tests/global-guest-access.test.mjs` | **New.** 36 unit tests. |
| `scripts/tests/guest-grouped-layout.test.mjs` | Gate test updated from the pilot allowlist to the global rule. |
| `scripts/security/guest-access-matrix-check.mjs` | **New.** Live HTTP matrix across all 78 level pages, both user agents. |

**Unchanged:** `redaction.ts` (the field allowlist for locked objects), `LockedQuestionList`, `QuestionCard`, metadata and structured-data generators, sitemap, robots, middleware, MongoDB.

**Why access cannot leak through the layout.** Redaction still runs on the server in `redactQuestionsForViewer`, before props cross into the client.
- Grouping is a stable partition of references to already-redacted objects. Locked objects carry only `_id`, `question`, `category`, `level`, `type`, `likes` and an empty `answer`.
- Titles and IDs are the stored ones. Q-numbers are positions in the server-sorted list, as in the pilot.
- Layout and policy depend only on sign-in state, route and server env, never on the user agent.

**Display order on a level page:** readable questions (with all sections, as before), then the CTA, then locked titles 10 at a time with "Show more questions". This is a client-side slice of data already on the page. Search and type filters apply before grouping.

**Not grouped:** category hubs and `technical`/`behavioral` type pages keep the existing card layout. That follows the pilot decision and is listed as review point 3.

---

## 3. SEO impact of the strict policy

### Affected URLs (only these change)

| URL | Change under strict |
|---|---|
| `/interview/language-specific/javascript/medium` | 8 quick answers removed from the HTML |
| `/interview/language-specific/typescript/medium` | 8 quick answers removed from the HTML |
| `/interview/language-specific/next/medium` | 8 quick answers removed from the HTML |
| `/interview/language-specific/node/medium` | 8 quick answers removed from the HTML |
| `/interview/language-specific/python/medium` | 7 quick answers removed from the HTML |
| `/interview/language-specific/{javascript,typescript,next,node,python}` (hubs) | "N free quick answers" badge on the Medium level link disappears. Preview objects leave the RSC payload. |
| `/interview/language-specific/{same 5}/technical` and `/behavioral` | Preview objects whose type matches leave the RSC payload. |

On each of the 5 Medium pages, strict also changes:
- **Meta description:** from "Read N quick answers free; full explanations…" to the generic "Get detailed answers, code examples, and expert explanations."
- **Intro note:** the "N quick interview answers are free…" note is removed.

**Not changed:** titles, H1, canonicals, `robots` (still `index, follow`, because indexability is based on question count), sitemap entries, BreadcrumbList.

FAQPage is also unchanged: previews were never put in FAQ markup, and the Easy FAQ comes from the same 8 free questions.

### Expected effect

- **Content.** Each of the 5 Medium pages loses its only answer text, 7–8 short answers. Guest HTML size: TypeScript Medium 136,635 → 83,936 bytes, JavaScript 140,067 → 84,505, Next.js 139,457 → 84,224, Node.js 140,448 → 84,269, Python 132,619 → 84,281. What remains is the H1, the intro and "Why practice" paragraphs, and 16–20 real question titles.
- **Ranking risk.** These 5 pages were made answer-bearing in SEO Phase 2A/2C-1, which went live on 2026-12-07, one week before this report. There is not yet enough Search Console data to measure their benefit.
  - Expect queries answered by the quick answers ("what is structural typing", "event loop") to stop matching these pages.
  - Those pages then match the remaining title-list profile, which is the same profile 30 other level pages already have today.
- **Thin and soft-404 risk.** Moderate, not high. The pages keep 16–20 unique, on-topic question titles plus a clear access explanation. Medium pages of 7 other technologies already look like this.

### Indexing recommendation (per page, not blanket)

- **Keep `index, follow` on all 5 pages.**
  - Each has ≥ 16 unique titles, a self-canonical URL and a unique H1/title. It is a genuine "list of interview questions" page that satisfies the query intent ("TypeScript medium interview questions").
  - Noindexing them would also drop them from the sitemap and orphan the hub links.
- **Do not noindex Hard pages or the other Medium pages.** They are unchanged by this work. Their status is still decided by the existing count gate (≥ 5 questions). Git Hard (3 questions), and empty categories and roles, are already `noindex` and out of the sitemap. The live matrix verified sitemap = robots for all 78 level pages.
- **Watch these after any activation.** In Search Console, track impressions and clicks for the 5 URLs, comparing the 28 days before and after. Escalate if:
  - Search Console reports them as "Crawled – currently not indexed" or "Soft 404";
  - clicks drop more than about 50% with no recovery after 4 weeks.

  The remedy is rollback (§6). Do not add filler content.
- **Paywalled-content markup.** None is needed, because no answer content is hidden with CSS. Locked answers are not sent at all, so guests and Googlebot get the same thing.

---

## 4. Test results (2026-12-14)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | pass |
| `npx eslint` on changed files | clean for new code. There is 1 pre-existing error (`any` at `lib/data/cachedFetchers.ts:145`, in the favorites mapping), on a line this change does not touch. |
| `npm run test:unit` | **221/221 pass**: 185 existing + 36 new |
| `npm run build` | success |
| Live matrix, `preview` (default) | **1209 passed, 0 failed** |
| Live matrix, `GUEST_ACCESS_POLICY=strict` | **1313 passed, 0 failed** (includes extra type-page checks) |
| Phase 0 security, strict (`EXPECT_PREVIEWS=…=0`) | 306 passed, 0 failed, 4 skipped (signed-in, admin, signed-in preview pages, webhook; that run had no `--env-file`) |
| Phase 1 SEO, strict | 316 passed, 0 failed |
| Rollback `GUEST_ACCESS_POLICY=preview`: matrix / Phase 0 / Phase 1 | 1209/0; **311/0/3**; **316/0**. These are identical to the 2C-1 baseline. |
| Layout kill switch `GUEST_GROUPED_LAYOUT=off` | matrix with `--layout default`: 1056/0. The old card layout returns everywhere. |
| Per-page switch `GUEST_GROUPED_LAYOUT_DISABLED_PAGES="profession:*:*,interview:typescript:medium"` | Those pages show the old layout (8 and 11 blurred cards). TypeScript Easy and React Hard stay grouped. |

All live runs used a production build (`next start -p 3100`) with no cookies.

### What the live matrix checks

It covers all 13 language and 13 role categories × 3 levels. Every page is fetched as a browser and as Googlebot.

- **Access**
  - Fully-free answers come only from the category's public set: exactly 8 at the entry level, 0 above it.
  - Preview count is exact for the policy.
  - No protected field appears on any locked object in the RSC payload.
  - JSON-LD carries no preview or protected content.
- **Parity:** Googlebot gets identical access and identical visible HTML.
- **Layout**
  - No blurred cards.
  - Readable cards equal readable questions.
  - The compact list renders `min(locked, 10)` titles server-side.
  - Exactly one CTA when anything is locked.
- **SEO:** HTTP 200, a single robots meta, self-canonical, sitemap consistent with robots.
- **Hubs and type pages:** access only.

### Representative technologies

All of these are covered live at Easy, Medium and Hard: JavaScript, TypeScript, React, Python, Node.js, Next.js, HTML, CSS (plus Java, SQL, Git, Angular).

Unit tests also cover the six technologies that have fixture snapshots (JS, TS, React, Next.js, Python, Node.js):
- Easy: the 8 free objects are the original documents (`===`) under both policies.
- Medium: under strict, nothing is readable and no `quickAnswer` key is present.
- Hard: titles and IDs match the stored ones exactly.
- Strict output for Easy and Hard deep-equals preview output.
- Rolling strict back to preview restores the same preview map.
- The allowlists are unmutated (39 approved).

### Screenshots

Desktop captures at 1280px were reviewed:
- **Strict TypeScript Medium:** CTA "Unlock all 16 answers for free", then "TypeScript Medium interview questions" with 10 titles and "Show more (10 of 16)".
- **Frontend Junior:** 8 free cards, a blue CTA "Unlock the remaining 7 answers", then 7 locked titles.

### Not verified

- **Signed-in and admin runs live.** No test session cookie was available. Signed-in behaviour is covered by unit tests (`redactQuestionsForViewer` returns the input array unchanged under both policies) and by code path: the grouped layout requires `!userId`.
  - Before release, run on staging: `USER_COOKIE=… ADMIN_COOKIE=… node --env-file=.env.local scripts/security/phase0-security-check.mjs`.
- **Real-browser interaction.** "Show more questions", search inside the grouped view, and like-as-guest reuse the pilot's handlers. They were not clicked in a browser. The same goes for phone-width rendering; check it in DevTools device mode.

---

## 5. How the flag behaves at runtime

The level routes are listed as SSG (●), but they call `auth()`, so they render per request. This was verified live: the same build restarted with `GUEST_ACCESS_POLICY=strict` served 0 previews immediately, with no rebuild.

On Vercel, env changes apply on the next deployment. A redeploy of the same commit is enough.

---

## 6. Rollback procedure

| What | How | Effect |
|---|---|---|
| Undo strict (restore the 39 quick answers) | Unset `GUEST_ACCESS_POLICY` or set it to `preview`, then redeploy/restart | Previews, meta descriptions, intro notes and hub badges return exactly. **Verified live:** baseline suites identical. |
| Remove previews for one category only (instead of strict) | Existing `QUICK_ANSWER_PREVIEW_DISABLED_SCOPES=interview:<slug>:medium` | Unchanged mechanism |
| Old card layout everywhere | `GUEST_GROUPED_LAYOUT=off` | Verified live. Access is unaffected. |
| Old card layout on some pages | `GUEST_GROUPED_LAYOUT_DISABLED_PAGES="interview:typescript:medium"`, `"profession:*:*"`, `"interview:*:hard"`, … | Verified live |
| Full code rollback | Revert the files in §2 | No data migration to undo. MongoDB was never written. |

---

## 7. Activation checklist (owner approval required)

1. Owner approves the SEO trade-off in §3, for the 5 Medium URLs.
2. Run the staging security suite with `USER_COOKIE` and `ADMIN_COOKIE`.
3. Set `GUEST_ACCESS_POLICY=strict` in the Production env and redeploy.
4. Verify production:
   ```
   node scripts/security/guest-access-matrix-check.mjs --base https://www.devvlt.com --policy strict
   EXPECT_PREVIEWS="next/medium=0,react/medium=0,javascript/medium=0,typescript/medium=0,python/medium=0,node/medium=0" \
     node scripts/seo/phase1-seo-check.mjs --base https://www.devvlt.com
   ```
5. Request recrawl of the 5 Medium URLs in Search Console, then start the 28-day watch in §3.

Steps 3–5 have **not** been done.

---

## 8. Review points

1. **Strict policy value.** The only real loss is 39 short answers on 5 pages that went live a week ago. An alternative is to keep `preview` and use only the global layout. That already gives the compact, no-blur design on all 78 level pages.
2. **Intro copy on fully locked pages.** The existing language-level intro says "…interview questions and detailed answers" and "expert explanations". On titles-only pages, consider "…with answers available with a free account". This is existing copy and was left unchanged.
3. **Hubs and type pages** still use blurred cards for locked items after the free ones. They can be moved to the grouped layout by widening `GUEST_GROUPED_LAYOUT_LEVELS` / the gate; that needs its own check of the hub "Browse by level" block.
4. **Pilot carry-overs.** These are still open from `docs/GUEST_QUESTION_UX_REDESIGN_REPORT.md` §4:
   - Q-number gaps between sections;
   - the per-card sign-up note on preview cards.
5. **Phase 1 SEO check** still counts `<article>` (≥ 5) only on category hubs, which are not grouped, so it passes. If hubs are ever grouped, count readable cards plus locked list items instead.
