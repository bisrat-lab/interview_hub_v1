# SEO Phase 2A — Hybrid Quick-Answer Pilot Report

Date: 2026-12-02 · Status: implemented locally, validated, **not committed, not deployed**.

## Summary

| Pilot page | Eligible & published quick answers | Reason |
|---|---|---|
| `/interview/language-specific/next/medium` | **8 of 20** | Reviewed allowlist (accuracy + distinct topics) |
| `/interview/language-specific/react/medium` | **0 of 57** | No React document has a `quickAnswer` (all 100 are legacy). Legacy `answer` text must not be used. |

Guests can now read 8 reviewed Next.js Medium quick answers without signing in. Nothing else about access changed. The existing 8 fully free questions per category, locked questions, signed-in access, Clerk, billing and credits all work as before. No MongoDB writes were made, and the schema was not changed.

> **Action before deploy:** every pilot record still has `reviewStatus: "draft"` in MongoDB. The 8 selections were checked for accuracy during this task (see §5). A human editor should confirm them before this ships. The allowlist in `lib/access/quickAnswerPreview.ts` acts as the review record.

---

## 1. Files changed

New:
- `lib/access/quickAnswerPreview.ts`: server-only pilot config (allowlist + SHA-256 fingerprints), the kill switch, and the deterministic selection.
- `components/question/QuickAnswerPreviewNote.tsx`: the subtle "Full explanation available with a free account" note with Sign up / Sign in links.
- `scripts/tests/quick-answer-preview.test.mjs`: 23 focused tests.
- `scripts/tests/fixtures/pilotCategories.mjs`: read-only snapshot of the React and Next.js categories (real IDs and levels, plus the real Next.js Medium quick answers). Every protected field is replaced with a `SECRET-*` sentinel.
- `docs/SEO_PHASE2A_HYBRID_PREVIEW_REPORT.md`: this report.

Modified (pilot changes only. Some of these files already had uncommitted work from earlier phases, so `git diff` shows both):
- `lib/interview/redaction.ts`: `redactQuestionsForViewer(..., previews)` gains an optional 4th argument. Adds the allow-list builder `toQuickAnswerPreview` and `getGuestInitialVisibleCount`.
- `lib/data/cachedFetchers.ts`: adds `getCachedGuestQuickAnswerPreviews(model, dbCategory)`.
- `app/(root)/interview/language-specific/[category]/page.tsx`: passes previews into redaction so permissions stay consistent across routes.
- `app/(root)/interview/language-specific/[category]/[filter]/page.tsx`: passes previews, sets the guest render window, adds a one-line guest notice, and gives metadata a preview count.
- `lib/seo/metadata-generator.ts`: the description is accurate when a page has previews.
- `components/question/QuestionCard.tsx`: adds the `quickAnswerPreview` prop (button label + note).
- `components/BaseInterviewList.tsx`, `components/InterviewList.tsx`: render preview cards with the shared card and accept `guestInitialVisibleCount`. Also fixes "Load more" so it grows from the visible count.
- `lib/auth/signInRedirect.ts`: adds `SIGN_UP_URL`.
- `types/index.d.ts`: adds the `quickAnswerPreview?: boolean` flag.
- `scripts/security/phase0-security-check.mjs`: preview-aware leak check and a new section **5c** for the pilot.
- `scripts/seo/phase1-seo-check.mjs`: new "quick-answer pilot pages" section.

## 2. Guest-access architecture

**Current (unchanged) boundary.** Server pages call `auth()`, then run `redactQuestionsForViewer(questions, isSignedIn, publicIds)` before any data crosses into client props, the RSC payload or HTML. `publicIds` comes from `getCachedGuestPublicQuestionIds`, which is the first 8 questions of each category in beginner-first order (level, then `_id`). Every route of a category shares this one set. Other questions become an allow-listed locked object (`_id, question, category, level, type, likes, answer:"", isLocked:true`).

**New (pilot).** The redaction step also takes `previews`, a `Map<questionId, verifiedQuickAnswer>` from `getCachedGuestQuickAnswerPreviews`. For a guest:

```
fully public (publicIds)          -> full document (unchanged)
in previews (pilot, verified)     -> allow-list + quickAnswer + quickAnswerPreview:true, isLocked:true
everything else                   -> locked allow-list (unchanged)
signed in                         -> full list, untouched (unchanged)
```

The preview object is rebuilt from the allow-list. Fields are never deleted from the full document, so a field added later cannot slip through. The `quickAnswer` string comes from the fingerprint-verified map, not from the list document. Previews keep `isLocked: true`, so any consumer that only checks `isLocked` still treats them as locked.

The fetcher reads only allowlisted IDs within the category filter, using the projection `_id, level, quickAnswer`. When the pilot is off, or the category has no scope (every category except React and Next.js), it makes **no** DB call.

The decision depends only on sign-in state and question ID. Nothing in the code path reads the user agent.

## 3. Existing fully free questions

These are unchanged. React and Next.js each keep their 8 free Easy questions, passed through as the identical object (tested). An allowlisted question that is already fully public is never downgraded to a preview (tested).

## 4. Pilot selection rules

- **Explicit, reversible, server-only allowlist** in `QUICK_ANSWER_PREVIEW_PILOT`: one scope per pilot page (`model`, `dbCategory`, `level`), with at most 8 approved entries.
- Each entry is `{ id, quickAnswerSha256, topic }`. The fingerprint is the SHA-256 of the reviewed quick answer, with whitespace collapsed.
- A question is previewed only if **all** of these hold:
  1. The pilot is enabled.
  2. The ID is on the scope's allowlist.
  3. The question is still in that category and level.
  4. `quickAnswer` is non-empty and matches the reviewed fingerprint.
  5. The question is not already fully public.
- The order is the allowlist order, which does not depend on DB order, likes or randomness.
- **There is one canonical set per category.** The main category page, the level pages and the type pages all redact against it. A type filter never gets its own set of eight.
- If a quick answer is edited, emptied or removed, or the question moves level, it **automatically falls back to locked** until someone re-reviews it and updates the fingerprint.

**About `reviewStatus` / `contentVersion`.** `reviewStatus` (`draft | in_review | approved`) is stored but has never affected visibility (`docs/QUESTION_CONTENT_MIGRATION.md`, open decision 1). Every Next.js document is `contentVersion: 2, reviewStatus: "draft"`. Neither field can serve as an approval signal, so the allowlist is the review mechanism for this pilot.

## 5. Selected question IDs (Next.js Medium: 8)

| ID | Question | Topic |
|---|---|---|
| `6b04693f3c4b66606bbf94e0` | How do Server and Client Components share data safely? | server/client boundary |
| `6b04693f3c4b66606bbf94e2` | How do you validate and secure a Server Action? | server-action security |
| `6b04693f3c4b66606bbf94e4` | What is the difference between revalidatePath and revalidateTag? | cache invalidation |
| `6b04693f3c4b66606bbf94e6` | How can Suspense and streaming improve page responsiveness? | streaming / Suspense |
| `6b04693f3c4b66606bbf94e7` | How do you avoid sequential data-fetch waterfalls? | parallel fetching |
| `6b04693f3c4b66606bbf94e8` | How do you use searchParams for filtering a route? | routing / query params |
| `6b04693f3c4b66606bbf94eb` | How does dynamic metadata work for product pages? | metadata / SEO |
| `6b04693f3c4b66606bbf94f1` | How do you prevent hydration mismatches in Next.js? | hydration debugging |

The question types are Scenario ×5, Comparison, Coding and Debugging. React Medium has 0 selections.

## 6. Excluded questions and reasons

**Next.js Medium (12 excluded):**

| ID | Question | Reason |
|---|---|---|
| `…94e1` | What is a Server Function…? | Accurate, but overlaps the selected Server Action security answer |
| `…94e3` | Form submissions with Server Actions | Accurate, but same topic cluster as `…94e2` |
| `…94e5` | `use cache` in Next.js 16 | Version-specific API behind Cache Components. The site runs 15.1, so it is a high-drift topic. Hold for re-review |
| `…94e9` | Programmatic navigation | Accurate. Alternate candidate |
| `…94ea` | generateStaticParams | The sentence "I do not use it as a database access-control mechanism" is unclear and needs an edit |
| `…94ec` | Route groups | Accurate. Alternate candidate |
| `…94ed` | Protecting private routes | Overlaps the server-action security answer |
| `…94ee` | proxy.ts in Next.js 16 | Version-specific. The wording about replacing `middleware.ts` "for the Node.js runtime" is imprecise and needs an edit |
| `…94ef` | POST Route Handler | Accurate, but overlaps the security cluster. Alternate candidate |
| `…94f0` | Cookies in Server Components/Actions | Accurate, but overlaps security. Alternate candidate |
| `…94f2` | Testing a Next.js app | Generic, less question-specific |
| `…94f3` | Core Web Vitals | Generic. Alternate candidate |

**React Medium:** all 57 are excluded because none has a `quickAnswer`. They are legacy documents (`answer` + `codeExample` only), and per the rules legacy answers are not shown as quick answers.

## 7. Public vs protected fields (guest, previewed question)

| Public | Protected (never sent to guests) |
|---|---|
| `_id`, `question`, `category`, `level`, `type`, `likes` (if present) | `detailedExplanation`, `codeExample`, `codeExplanation`, `codeLanguage` |
| `quickAnswer` (verified text only) | `realWorldExample`, `commonMistakes`, `followUpQuestions`, `references` |
| `answer: ""`, `quickAnswerPreview: true`, `isLocked: true` | legacy `answer`, `description`, `tags`, `contentVersion`, `reviewStatus` |

## 8. UI changes

- Preview questions use the shared `QuestionCard`. The toggle reads "Show quick answer" / "Hide quick answer". The answer panel shows only the existing **Quick interview answer** section and then a small dashed note: *"Full explanation available with a free account. Want the complete explanation? Create a free account to explore code examples, real-world scenarios, common mistakes, and follow-up questions."* It has **Sign up free** and **Sign in** links, both returning to the current page via `redirect_url`.
- The note sits inside the expanded panel, so it appears only when someone opens a preview. There is no repeated large locked panel. The existing single bottom CTA is unchanged. Nothing says "Premium".
- On the pilot filter page, guests also see one line under the stats saying how many quick answers are free.
- The guest first-load window grows so every preview on the page is server-rendered: 18 cards on Next.js Medium instead of 11.
- "Load more" now grows from the number of cards on screen. Previously a guest needed two clicks before anything appeared.
- Likes, filters, search, navigation, card styling and the locked card are unchanged.

## 9. SEO / indexability

- The quick answers are in the server HTML (8 "Quick interview answer" sections on Next.js Medium, verified by HTTP). Panels are collapsed with `hidden`, which is the same pattern as the existing free cards.
- Canonical, the single `h1`, breadcrumbs (HTML + `BreadcrumbList`), the robots meta / indexability gate and the sitemap are **unchanged** (SEO check: 230/230).
- **JSON-LD.** Previews are deliberately **not** added to `FAQPage`. FAQ markup is still built only from fully free answers in the first render window, so Next.js Medium emits no `FAQPage`. This avoids FAQ markup for content that sits next to a sign-up gate. Revisit in Phase 2B.
- **Metadata.** Pages with previews now say exactly what guests get: *"…Read 8 quick answers free; full explanations and code examples with a free account."* Every other page keeps its previous description, including React Medium.
- No other page's indexability changed.

## 10. HTML / RSC / API / JSON-LD security tests

Unit tests (`scripts/tests/quick-answer-preview.test.mjs`, 23 tests) cover:
- 8 selected in allowlist order
- distinct topics
- React yields 0
- legacy answers are never promoted
- stability under reorder, likes and new questions
- edited, empty, missing or moved quick answers drop out
- unreviewed drafts stay locked
- the cap of 8
- free questions are untouched
- no downgrade of free questions
- identical permission per question across all routes
- no per-type set
- exact preview keys
- no `SECRET-*` sentinel or non-selected quick answer in any guest payload
- signed-in users get the identical list
- no UA, Googlebot or `headers()` usage in the access code
- FAQ JSON-LD excludes previews
- card HTML has the note and links and no protected content (collapsed and expanded)
- render window covers all previews
- other categories and the profession model are unaffected
- rollback (code flag + env values)

Black-box (`phase0-security-check.mjs` against the production build, guest **and** spoofed Googlebot), new section 5c checks:
- ≤ 8 previews per page
- preview objects contain only allow-listed keys
- no protected field in any locked or preview object in the RSC payload
- Googlebot gets an identical access set
- JSON-LD has no preview or protected fields
- Next.js Medium has exactly 8 previews, no FAQPage, 8 quick answers in HTML and the note rendered
- `/next` has the same canonical set
- `/next/technical`, `/next/easy`, `/react`, `/react/medium` and `/javascript/medium` have 0 previews

There is no public API route that serves question content (`app/api` holds AI interview, Stripe and webhooks only).

## 11. Authenticated-user regression

- Unit: `redactQuestionsForViewer(list, true, …)` returns the identical array on every route.
- Live signed-in check (section 5c) **skipped**: no `USER_COOKIE` was available in this session. To run it:
  `USER_COOKIE='__session=…' node --env-file=.env.local scripts/security/phase0-security-check.mjs --base http://127.0.0.1:3100`

## 12. Build and test results

| Check | Result |
|---|---|
| `tsc --noEmit` | ✅ clean |
| `npm run test:unit` | ✅ 153/153 (23 new) |
| ESLint on changed files | ✅ no new issues. Three pre-existing errors in lines not touched by this change: `language-specific/page.tsx` ×2, `cachedFetchers.ts` favorites `any` |
| `npm run build` (Next 15.1.11) | ✅ compiled |
| `phase1-seo-check.mjs` vs local prod build | ✅ 230 passed, 0 failed |
| `phase0-security-check.mjs` vs local prod build | ✅ 225 passed, 0 failed, 3 skipped (no user/admin cookies) |
| Rollback live check (`QUICK_ANSWER_PREVIEW_PILOT=off`) | ✅ Next.js Medium: 8 → 0 quick answers, description reverts |
| Headless Chromium, 390×844 and 1440×900 | ✅ 8 preview + 10 locked cards, no horizontal overflow, note visible, links `/sign-up?redirect_url=…` and `/sign-in?redirect_url=…`, no "Learn more" on previews |
| Response caching | `Cache-Control: private, no-cache, no-store` (pages are rendered per request) |

MongoDB was accessed **read-only**, using `find` only, to inspect the categories and export the fixture.

## 13. Rollback

Either of these restores the previous guest visibility exactly. No MongoDB documents are involved.

1. **Env kill switch, no code change.** Set `QUICK_ANSWER_PREVIEW_PILOT=off` (also accepts `false`, `0` or `disabled`) in the server environment and restart or redeploy.
2. **Code flag.** Set `enabled: false` in `QUICK_ANSWER_PREVIEW_PILOT` and deploy.

To withdraw a single question, remove its entry from the allowlist. Editing its `quickAnswer` in the database also withdraws it automatically, because the fingerprint no longer matches.

**Stale cache safety.** Question pages are rendered per request: `auth()` in the `(root)` layout and the page makes them dynamic. They are served with `Cache-Control: private, no-cache, no-store`, and the build prerenders no question HTML. No shared cache can serve a signed-in render to a guest, or keep previews visible after rollback. If ISR or edge caching is introduced later (see `docs/SEO_PHASE1_CLERK_MIGRATION_PLAN.md`), only the guest variant may be cached, and a rollback must purge or revalidate the pilot paths.

## 14. Recommendations before Phase 2B

1. **Make the review real in data.** Have an editor confirm the 8 IDs. Then decide whether `reviewStatus: "approved"` should become the eligibility gate, alongside the fingerprint, instead of the code allowlist.
2. **React needs content.** Write and review `quickAnswer`s for React Medium before React can take part. Do not derive them from legacy `answer`.
3. **Fix the flagged drafts.** `…94ea` (unclear sentence) and `…94ee` (imprecise `proxy.ts` wording). Re-check `…94e5` against the Next version the site targets.
4. **Measure before expanding.** Use GSC impressions and CTR for `/next/medium` against comparable non-pilot level pages, plus sign-up conversion from the note links, before rolling out further.
5. **Decide JSON-LD policy.** Choose whether visible quick answers should appear in FAQ or QAPage markup. FAQ rich results are restricted for most sites, so this mainly matters for AI and answer-engine extraction.
6. **Authenticated live check.** Run the security script with `USER_COOKIE` and `ADMIN_COOKIE` in staging.
7. **Pre-existing lint errors** in `language-specific/page.tsx` and `cachedFetchers.ts` are worth a small separate cleanup.
