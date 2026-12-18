# Guest Interview Question UX Redesign — Pilot Report (TypeScript Medium)

Date: 2026-12-14 · Status: **implemented locally, not committed, not deployed** · MongoDB: **read-only, no writes**

## Summary

Anonymous visitors on `/interview/language-specific/typescript/medium` now see:

1. **Free TypeScript Medium interview answers**: the 8 approved quick-answer questions, each in the existing `QuestionCard`.
2. **One compact registration CTA**: "Unlock the remaining 8 answers for free".
3. **More TypeScript Medium interview questions**: the 8 locked questions as a compact list of their real titles, with a lock icon, the original Q-number and the type label.

This replaces the previous layout, in which the 8 quick answers were mixed in with 8 large blurred "Question locked" cards and a large gradient CTA sat at the bottom.

**What the change is:** a presentation change only, behind a per-page allowlist and a global env kill switch.

**What it does not change:** server-side redaction, the free/preview selection, the RSC payload, JSON-LD, canonical URLs, robots and sitemap. Signed-in users and every other page render exactly as before.

---

## 1. Architecture and UX plan

### Components and routes

| File | Change |
|---|---|
| `lib/access/guestQuestionLayout.ts` | **New.** Gate `isGuestGroupedLayoutEnabled({model, categorySlug, filter})`. Allowlist `GUEST_GROUPED_LAYOUT_PAGES = ["interview:typescript:medium"]`. Global kill switch env `GUEST_GROUPED_LAYOUT=off`. |
| `lib/interview/guestGrouping.ts` | **New**, client-safe and pure. `numberQuestions` (original 1-based positions), `isGuestReadable`, `partitionGuestQuestions` (stable partition). |
| `components/question/GuestRegistrationCTA.tsx` | **New.** Section B. Uses the existing `buildSignInHref` return-URL handling. |
| `components/question/LockedQuestionList.tsx` | **New.** Section C. Compact `<ul>` of titles. Reads only title, level and type. |
| `components/BaseInterviewList.tsx` | New optional props `guestLayout` (`"default"` \| `"grouped"`) and `guestTopicLabel`. The grouped branch renders Sections A–C. The default branch is unchanged; its empty-state JSX was only moved into a shared variable. |
| `components/InterviewList.tsx` | Passes the two props through. |
| `components/question/QuestionCard.tsx` | New optional `titleAs` (`"h2"` default \| `"h3"`). With `h3`, section headings become `h4`. Default markup is unchanged (tested). |
| `app/(root)/interview/language-specific/[category]/[filter]/page.tsx` | Computes `!userId && isGuestGroupedLayoutEnabled(...)` and passes `guestLayout` and `guestTopicLabel`. |
| `scripts/tests/guest-grouped-layout.test.mjs` | **New.** 14 unit tests. |

Not changed: `lib/interview/redaction.ts`, `lib/access/quickAnswerPreview.ts`, data fetchers, metadata, structured data, sitemap, robots, the category hub page and role-based pages.

### How grouping avoids changing access

The server still runs `redactQuestionsForViewer(questions, isSignedIn, publicIds, previews)` exactly as before. The client receives the same array, byte for byte; a unit test asserts this. Grouping is a stable partition of references to those already-redacted objects:

- **readable** = `isLocked !== true || quickAnswerPreview === true`. This is the same predicate the list already used to choose between `QuestionCard` and `LockedQuestionCard`.
- **locked** = everything else.

Grouping therefore cannot unlock content. Locked objects arrive without any answer fields, and the new list component reads only `question`, `level` and `type`. Nothing is hidden with CSS.

### Who gets the grouped layout

The layout is decided on the server from `auth().userId` and the route. It never depends on the user agent.

- **Signed-in users:** always get `guestLayout="default"`. Their experience is unchanged: filtering, search, likes, Load More, numbering and admin behaviour.
- **Guests and crawlers:** get identical markup. This was verified live (§3).

### Initial render and pagination for guests

- **Section A:** server-renders every readable question on the page, with no "Load more" in between. That is at most 8 free + 8 previews. The quick-answer text is in the first-load HTML (inside the collapsed panel, as before), and expand/collapse is local state with no fetch.
- **Section C:** renders the first 10 locked titles. "Show more questions" adds 10 at a time by slicing the list that is already on the client.
- **Search and type filters:** apply to the whole list first, then grouping runs. Section C pagination resets when filters change. If nothing matches, the existing empty state is shown.
- **Old guest-only elements:** the guest initial-window logic (`guestInitialVisibleCount`) and the old bottom `UnlockQuestionsCTA` are not used in the grouped branch.

### Numbering and sorting

- **Sort order:** the server sort is unchanged (most-liked first on level pages).
- **Q-numbers:** each question keeps its position in the full server-sorted list as its Q-number, in both sections and under filtering (tested). On TypeScript Medium, Section A shows Q01, Q02, Q08, Q11, Q13–Q16 and Section C shows Q03–Q07, Q09, Q10, Q12. All 16 appear exactly once.
- **Review point:** keeping the original numbers was the requirement, but it leaves gaps in each section. The alternative is to number per section.

### Security and SEO implications

- **Security:** no new data paths. HTML, the RSC payload, JSON-LD and API output are unchanged in content; only the DOM arrangement differs.
- **SEO, content:** the approved answers stay in the first-load server HTML, with no crawler-specific rendering. No new routes or answers were added, and canonical URLs, robots and sitemap are unchanged.
- **SEO, structured data:** FAQ JSON-LD is unchanged (still only fully-free questions; TypeScript Medium has none, so no FAQPage is emitted). No QAPage markup was added.
- **Heading outline:** h1 page title → h2 "Free … answers" → h3 question titles → h4 card sections; then h2 CTA, h2 "More … questions", h2 "Why practice …".
- **Page size:** guest HTML for TypeScript Medium is 136,739 bytes, against 145,089 for the old layout (−5.8%). The 8 blurred cards are gone.

---

## 2. Rollback

| Scope | How | Effect |
|---|---|---|
| All pages | env `GUEST_GROUPED_LAYOUT=off` | Old card layout returns after a restart. **Verified live.** |
| One page | remove its key from `GUEST_GROUPED_LAYOUT_PAGES` | Takes effect on redeploy. |
| Previews themselves | existing `QUICK_ANSWER_PREVIEW_PILOT=off` / `QUICK_ANSWER_PREVIEW_DISABLED_SCOPES` | Unchanged and independent. In the grouped layout, the questions then simply move to Section C (tested). |

---

## 3. Test results (2026-12-14)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | pass |
| `npx eslint` on all changed and new files | clean |
| `npm run test:unit` | **185/185 pass**: 171 existing + 14 new |
| `npm run build` | success |
| Phase 0 security suite (`--base http://localhost:3100 --next-dir .next`) | **311 passed, 0 failed, 3 skipped** (same as the 2C-1 baseline; the skips need `USER_COOKIE`/`ADMIN_COOKIE`) |
| Phase 1 SEO suite | **316 passed, 0 failed** (same as baseline) |
| Live layout check, guest + spoofed Googlebot | **16/16** (details below) |
| Kill switch `GUEST_GROUPED_LAYOUT=off` (live) | Old layout restored: 8 blurred cards and the same 8 preview objects |

The new unit tests cover these areas, using the real TypeScript and React fixture data:

- **Gate:** TypeScript Medium only; type filters and other categories excluded; env off.
- **Real data:** 8 previews readable on TypeScript Medium; the 8 fully-free questions on TypeScript Easy keep every section.
- **Grouping integrity:** no duplicate or missing IDs; original positions kept; positions survive filtering; the data is not mutated; locked objects carry no protected fields.
- **Fallbacks and rollbacks:** React Medium (0 previews) puts everything in the locked list; a fingerprint mismatch moves that question to the locked list; global and per-scope preview rollbacks work.
- **Signed-in:** signed-in data passes through untouched.
- **Components:** the locked list renders real titles and Q-numbers, with no `<article>`, no blur and no answer text; the CTA renders plain auth URLs on the server; `QuestionCard` keeps `h2` by default and `titleAs="h3"` works.

The live check ran against a production build (`next start -p 3100`) with no cookies:

- **TypeScript Medium:**
  - 8 cards, 8 "Quick interview answer" sections and 8 h3 titles;
  - both section h2s present;
  - exactly one new CTA and no old gradient CTA;
  - no blurred cards;
  - 8 locked list items;
  - no duplicate Q-numbers;
  - RSC payload still has 8 preview objects;
  - self-canonical;
  - `index, follow`.
- **Guest vs Googlebot:** identical visible HTML.
- **Control pages, unchanged:** JavaScript Medium, TypeScript Easy, the TypeScript hub and React Medium all still render the previous layout.
- **Screenshot:** a 1280px desktop capture was reviewed. One follow-up fix: the level label is hidden on single-level pages, where it only repeated "Medium".

### Not verified

- **Signed-in and admin live runs:** no authorized test session was available. Covered by unit tests and code path only: signed-in users always get `guestLayout="default"`, the unchanged branch. Run the security suite with `USER_COOKIE` and `ADMIN_COOKIE` on staging before release.
- **Browser interaction:** clicking expand/collapse, typing in search, liking (guest `alert` path) and "Show more questions" were not exercised with a real browser. They reuse existing handlers (`handleToggleAnswer`, `matchesQuestionFilters`, `handleLike`) or are a plain client-side slice.
- **Phone width:** the headless capture at 390px was clipped by Chrome's minimum headless window width. Unchanged elements (header, breadcrumb) were clipped too, so it does not reflect this layout. Check in DevTools device mode before expanding.

---

## 4. Review points before expanding

1. **Numbering gaps** (§1). Keep the original Q-numbers (current) or number per section?
2. **Intro note.** The existing "8 quick interview answers are free to read below…" paragraph under the header was kept. With the new section heading and CTA it is partly redundant and could be dropped for grouped pages.
3. **Per-card notes.** Each expanded preview card still shows the existing `QuickAnswerPreviewNote` sign-up note (it was retained with `QuestionCard`). With the section CTA present, consider a lighter variant.
4. **Phase 1 SEO check.** It requires `>= 5` `<article>` elements per page. Locked items are now `<li>`, so a grouped page with fewer than 5 readable questions (for example React Medium, with 0) would fail that check. Before expanding to such pages, update the check to count readable cards + locked list items.
5. **Expansion path.**
   - Language level pages: add keys to `GUEST_GROUPED_LAYOUT_PAGES` (for example `interview:javascript:medium`, `interview:typescript:easy`).
   - Role-based level pages (Junior free questions): pass the same two props from `app/(root)/interview/by-profession/[role]/[filter]/page.tsx` with `model: "profession"`. The gate already supports this.
   - Category hubs: intentionally not grouped, per requirement 3.
