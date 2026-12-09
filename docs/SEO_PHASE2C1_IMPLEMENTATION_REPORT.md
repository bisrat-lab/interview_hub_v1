# SEO Phase 2C-1: Medium Quick-Answer Expansion (Implementation Report)

Date: 2026-12-02 · Status: **implemented locally and validated. Not committed, not deployed. No new guest access is enabled.**

## Summary

| Scope | Page | Status in code | Guests see |
|---|---|---|---|
| `interview:next:medium` | `/interview/language-specific/next/medium` | enabled, 8 approved (Phase 2A) | 8 quick answers (unchanged) |
| `interview:javascript:medium` | `/interview/language-specific/javascript/medium` | **disabled, 0 approved, 8 pending** | nothing new |
| `interview:typescript:medium` | `/interview/language-specific/typescript/medium` | **disabled, 0 approved, 8 pending** | nothing new |
| `interview:python:medium` | `/interview/language-specific/python/medium` | **disabled, 0 approved, 8 pending** | nothing new |
| `interview:node:medium` | `/interview/language-specific/node/medium` | **disabled, 0 approved, 8 pending** | nothing new |
| `interview:react:medium` | `/interview/language-specific/react/medium` | enabled, 0 approved (legacy content) | nothing (unchanged) |

What changed:
- **Candidates:** 32 candidates were selected (8 per technology) and written up in an editorial sheet. Their IDs and fingerprints are recorded in the server config as `pending`, which is never served or read from the database.
- **Scope switches:** the preview system gains a per-scope code switch and a per-scope runtime (env) kill switch.
- **Hub links:** category hubs now link to their level pages, which are the canonical server-rendered home of previews.

Nothing else about access changed. There were no MongoDB writes, and `reviewStatus` is untouched.

The enable path was proven end to end on a throwaway build in which all four scopes were approved: 8 previews per page in server HTML, identical for Googlebot, no protected fields, and every switch turned it off again.

---

## 1. Files changed

New:
- `components/question/CategoryLevelLinks.tsx`: "Browse by level" links on category hubs (server component). It shows question counts and, only when a level has approved previews, a small "N free quick answers" badge.
- `lib/interview/levelLinks.ts`: pure helper that counts questions and previews per level.
- `scripts/tests/quick-answer-preview-2c1.test.mjs`: 17 tests for the new scopes and the hub links.
- `scripts/tests/fixtures/phase2c1Categories.mjs`: read-only snapshot of the JavaScript, TypeScript, Python and Node.js categories. It has real IDs, levels and types, and the real Medium `quickAnswer` text. Every other answer field is a `SECRET-*` sentinel. This is test-only; it is never bundled or served.
- `docs/SEO_PHASE2C1_EDITORIAL_REVIEW.md`: the approval sheet.
- `docs/SEO_PHASE2C1_IMPLEMENTATION_REPORT.md`: this report.

Modified:
- `lib/access/quickAnswerPreview.ts`:
  - Scopes gain `id`, `enabled` and `pending`.
  - New `QUICK_ANSWER_PREVIEW_DISABLED_SCOPES` env switch (`getEnvDisabledScopeIds`, `isQuickAnswerPreviewScopeEnabled`).
  - `selectGuestQuickAnswerPreviews` now computes the global flag from the same `env` it is given.
  - The four new scopes were added as pending.
  - The selection algorithm itself is unchanged.
- `app/(root)/interview/language-specific/[category]/page.tsx`: renders `CategoryLevelLinks`. The first-load window is deliberately **not** widened.
- `scripts/tests/quick-answer-preview.test.mjs`: the config test now reflects the pending scopes.
- `scripts/security/phase0-security-check.mjs`: section 5c now covers all six Medium scopes, their hubs and type pages, plus the hub links. Expectations can be overridden with `EXPECT_PREVIEWS`.
- `scripts/seo/phase1-seo-check.mjs`: same expectation table, plus a new "category hub → level links" section (canonical, robots, single h1, nav, links, sitemap).

Reused without change:
- `lib/interview/redaction.ts`
- `lib/data/cachedFetchers.ts`
- the level/type filter page
- `QuestionCard`
- `QuickAnswerPreviewNote`
- `lib/seo/metadata-generator.ts`
- sitemap and indexability code

## 2. Proposed candidate IDs

| Technology | ID | Topic | Type |
|---|---|---|---|
| JavaScript | `6b05c89818f08f55fb973ffe` | closures-scope | Conceptual |
| JavaScript | `6b05c89818f08f55fb973fff` | this-binding | Conceptual |
| JavaScript | `6b05c89818f08f55fb974001` | prototype-chain | Conceptual |
| JavaScript | `6b05c89818f08f55fb974003` | dom-event-propagation | Conceptual |
| JavaScript | `6b05c89818f08f55fb974004` | debounce-throttle | Comparison |
| JavaScript | `6b05c89818f08f55fb974005` | promise-combinators | Comparison |
| JavaScript | `6b05c89818f08f55fb974006` | fetch-error-handling | Scenario |
| JavaScript | `6b05c89818f08f55fb974008` | event-loop | Code Understanding |
| TypeScript | `6afb56d3c22a4ae56efca379` | as-const-satisfies | comparison |
| TypeScript | `6afb56d3c22a4ae56efca37a` | structural-typing | conceptual |
| TypeScript | `6afb56d3c22a4ae56efca384` | keyof-indexed-access | conceptual |
| TypeScript | `6afb56d3c22a4ae56efca38b` | record-index-signature | conceptual |
| TypeScript | `6afb56d3c22a4ae56efca390` | object-narrowing | comparison |
| TypeScript | `6afb56d3c22a4ae56efca391` | exhaustive-unions | scenario |
| TypeScript | `6afb56d3c22a4ae56efca395` | async-error-typing | scenario |
| TypeScript | `6afb56d3c22a4ae56efca396` | object-keys-typing | debugging |
| Python | `6b04606cbfcc7d8e90cfde5c` | mutable-defaults | Debugging |
| Python | `6b04606cbfcc7d8e90cfde5e` | iterators-generators | Comparison |
| Python | `6b04606cbfcc7d8e90cfde5f` | decorators | Coding |
| Python | `6b04606cbfcc7d8e90cfde62` | method-types | Comparison |
| Python | `6b04606cbfcc7d8e90cfde63` | dataclasses | Conceptual |
| Python | `6b04606cbfcc7d8e90cfde66` | concurrency-models | Comparison |
| Python | `6b04606cbfcc7d8e90cfde6c` | logging | Best Practices |
| Python | `6b04606cbfcc7d8e90cfde6d` | sql-injection | Scenario |
| Node.js | `6b0464233c4b66606bbf94ad` | scheduling-queues | Comparison |
| Node.js | `6b0464233c4b66606bbf94b0` | streams-backpressure | Coding |
| Node.js | `6b0464233c4b66606bbf94b5` | child-processes | Comparison |
| Node.js | `6b0464233c4b66606bbf94b6` | graceful-shutdown | Scenario |
| Node.js | `6b0464233c4b66606bbf94b8` | async-context | Conceptual |
| Node.js | `6b0464233c4b66606bbf94b9` | cpu-bound-work | Scenario |
| Node.js | `6b0464233c4b66606bbf94ba` | path-traversal | Scenario |
| Node.js | `6b0464233c4b66606bbf94be` | unhandled-rejections | Debugging |

Fingerprints are in `lib/access/quickAnswerPreview.ts` (`pending`) and in the review sheet. A script cross-checked all 32 sheet entries against the config: 32 of 32 match.

## 3. Editorial review sheet

`docs/SEO_PHASE2C1_EDITORIAL_REVIEW.md`. It has the full quick-answer text, ID, fingerprint, tags, technical-accuracy notes, selection reason, topic-diversity note, and an Approve / Revise / Reject line per entry. Every status is **Pending Approval**, and the assistant assessments are explicitly not approval.

The assessment: 32 of 32 are accurate. One has an optional clarity edit: Python `…de6c` (logging), where "I reserve exceptions for failures that need stack traces" is ambiguous.

## 4. Topic coverage by category

Each scope has 8 distinct topics (enforced by a unit test) and at least 3 question types.

| Technology | Topics | Types |
|---|---|---|
| JavaScript | closures/scope, `this`, prototype chain, DOM event propagation, event loop, promise combinators, debounce/throttle, fetch error handling | Conceptual 4, Comparison 2, Scenario 1, Code Understanding 1 |
| TypeScript | structural typing, `as const` vs `satisfies`, `keyof`/indexed access, `Record` vs index signature, object narrowing, exhaustive unions, async error typing, `Object.keys` typing | conceptual 3, comparison 2, scenario 2, debugging 1 |
| Python | mutable defaults, iterators/generators, decorators, method types, dataclasses, concurrency models, logging, SQL injection | Comparison 3, Debugging, Coding, Conceptual, Best Practices, Scenario |
| Node.js | scheduling queues, streams/backpressure, child processes, graceful shutdown, AsyncLocalStorage, CPU-bound work, path traversal, unhandled rejections | Scenario 3, Comparison 2, Coding, Conceptual, Debugging |

Overlap was avoided deliberately. Examples:
- Python's closure question isn't proposed because it duplicates the JavaScript title.
- TypeScript has one discriminated-union answer, not two.
- Node.js has one CPU/worker answer, not three.

Three alternates per technology are listed in the sheet.

## 5. Existing Next.js pilot status

Unchanged: enabled, 8 approved, fingerprints still match the live data (Phase 2B), and the same IDs are served in allowlist order. Verified by unit test and live (`next/medium: 8 quick-answer previews`, `sections=8`). It can now also be switched off on its own with `QUICK_ANSWER_PREVIEW_DISABLED_SCOPES=interview:next:medium`, which was verified live (§9).

## 6. Scope enable/disable logic

A question is previewed for a guest only if **all** of these hold:
1. The pilot is on: the code flag `QUICK_ANSWER_PREVIEW_PILOT.enabled`, and env `QUICK_ANSWER_PREVIEW_PILOT` is not `off/false/0/disabled`.
2. The scope is on: the scope's `enabled: true`, and its `id` is not listed in env `QUICK_ANSWER_PREVIEW_DISABLED_SCOPES` (comma-separated, case-insensitive).
3. The question ID is in the scope's **`approved`** list. `pending` is never consulted, either for the DB read or for selection.
4. The question is still in that category and level, and its `quickAnswer` matches the approved SHA-256 fingerprint.
5. It is not already one of the category's fully free questions.
6. The cap of 8 per scope has not been reached.

A disabled scope, or one with nothing approved, causes **no extra DB read** (`getPilotCandidateIds` returns `[]`).

## 7. Server-side redaction verification

The unchanged `redactQuestionsForViewer` is still the only guest boundary.
- A preview object is rebuilt from the allow-list: `_id, question, category, level, type, likes, quickAnswer, answer:"", quickAnswerPreview, isLocked:true`.
- Locked questions carry no answer fields.
- Free questions pass through as the identical object.
- Signed-in users get the unmodified list.
- Access depends on sign-in state and question ID only. No user-agent logic exists, and a test asserts this.

Verified for the pending configuration (nothing new exposed) and for a simulated approval (exactly the approved text and nothing else). Evidence is in §9.

There is no public API route that serves question content. `app/api` holds AI interview, Stripe and webhook handlers only, so "API responses" reduces to the RSC payload, which is checked.

## 8. Route and SEO behaviour

- **Level pages are the canonical home** of a scope's previews. When approved, every preview is in the initial server HTML, because the existing `getGuestInitialVisibleCount` stretches the guest window. All likes are 0, so the order is `_id`. With approval, the windows would be:
  - JavaScript Medium: 11 (last preview at index 10, so the default window)
  - TypeScript Medium: 16
  - Python Medium: 18
  - Node.js Medium: 18
- **Category hubs** keep their default first-load window (not widened). They link to Easy, Medium and Hard through a new "Browse by level" nav. The Medium link shows "8 free quick answers" only for guests and only when a scope serves previews.
- **One permission per question on every route.** The hub, level pages and type pages redact against the same canonical map, and type pages never select their own eight. This is unit-tested per scope and checked live: hub set = level set, and type pages are a subset.
- **Unchanged:**
  - Canonicals: self-canonical
  - Breadcrumbs (HTML + `BreadcrumbList`)
  - Robots meta (indexability gate untouched; hubs still `index, follow`)
  - Sitemap (level pages already listed)
  - Single `h1`
- **No new structured data.** Previews stay out of `FAQPage`, and there is no QAPage. Medium pages have no fully free questions, so they emit no FAQPage at all.
- **Metadata** is driven by the existing `quickAnswerPreviewCount`. While pending, descriptions are unchanged ("Get detailed answers…"). When approved, they say "Read 8 quick answers free; full explanations and code examples with a free account." Both states were verified live.
- **No thin pages:** no route, URL or indexability rule was added. Standalone question URLs were not created.
- **Guest UI:** the existing `QuestionCard` preview mode is reused unchanged:
  - question title and the "Quick interview answer" section
  - the subtle "Full explanation available with a free account" note with Sign up / Sign in links
  - no repeated locked panels
  - keyboard toggles and focus rings as before

  The hub nav pills are at least 44 px tall, wrap on mobile and have focus-visible rings. They were checked at 390 px and 1440 px in headless Chromium, and the badge was then set to `whitespace-nowrap` so it no longer wraps inside the pill on mobile.

Better rankings are not promised. The effect has to be measured (§10).

## 9. Test and build results

| Check | Result |
|---|---|
| `npx tsc --noEmit` | ✅ clean |
| `npm run test:unit` | ✅ **170/170** (17 new in `quick-answer-preview-2c1.test.mjs`; the Phase 2A suite still passes) |
| ESLint on changed source files | ✅ clean |
| `next build` (Next 15.1.11) | ✅ compiled, built in an isolated copy so the running dev server's `.next` was not touched |
| **A. Shipped config** (pending): `phase1-seo-check` | ✅ 316 passed, 0 failed |
| A: `phase0-security-check` | ✅ 311 passed, 0 failed, 3 skipped (no `USER_COOKIE` / `ADMIN_COOKIE`) |
| **B. Per-scope env switch** (`DISABLED_SCOPES=interview:next:medium`), SEO / security | ✅ 316/0 · 311/0. Next.js Medium 8 → 0; hub follows; nothing else changes |
| **C. Simulated approval** (all 4 scopes approved, throwaway build), SEO / security | ✅ 316/0 · 311/0. Each Medium page: 8 previews, 8 quick answers in HTML, note rendered, "Read 8 quick answers free" description, hub badge shown, Googlebot parity, no protected fields, no FAQPage |
| **D. Global kill switch on the approved build** (`QUICK_ANSWER_PREVIEW_PILOT=off`), SEO / security | ✅ 316/0 · 311/0. Every page 0 previews |

The unit tests cover:
- the shipped config exposes nothing, and pending entries are never served or read, even with the scope flipped on
- Next.js is unaffected
- each proposed set has 8 distinct IDs and topics, is Medium, is not free, has matching fingerprints, and contains no template text
- once approved: exactly 8 in allowlist order, stable across requests, input order and likes
- edited, emptied or moved answers fall back to locked
- the cap of 8 holds
- free questions are identical and permissions match across routes
- allow-listed keys only, with no sentinel, non-approved text or preview text in the payload or JSON-LD
- signed-in users get the full list
- the level window covers every preview
- the global switch works (code and env); a single scope can be switched off (code and env) without affecting others
- legacy fallback is safe
- hub links have correct hrefs, counts and badges

MongoDB access during this milestone was `find` only (candidate export). The live checks ran against a local production build connected to the configured database using GET requests, plus server-action probes that the security script expects to be rejected before any write.

**Not verified:**
- Signed-in live checks (no session cookie available). To run them: `USER_COOKIE='__session=…' node --env-file=.env.local scripts/security/phase0-security-check.mjs --base http://localhost:3100`.
- Real-device testing.

## 10. Remaining editorial decisions

1. Approve, revise or reject each of the 32 entries in the review sheet. Decide on the optional wording edit for Python `…de6c`.
2. Choose whether to enable all four scopes in one deploy or one at a time. One at a time gives a cleaner GSC comparison.
3. Set the measurement window (Phase 2B suggests 2–4 weeks), using GSC impressions and CTR for preview level pages against non-preview level pages, plus sign-up conversions from the preview note.
4. Optionally mirror approval in MongoDB (`reviewStatus: "approved"`) in a later, write-enabled milestone. Today the code allowlist is the record of approval.
5. Next.js Medium's flagged drafts (`…94ea`, `…94ee`, `…94e5`) remain excluded.

## 11. Exact steps to enable approved candidates

For each scope, after the editor signs the sheet:

1. In `lib/access/quickAnswerPreview.ts`, find the scope (for example `id: "interview:javascript:medium"`).
2. Move each **approved** entry from `pending` into `approved`, keeping the sheet order. Copy each entry as is; never retype a fingerprint. Leave rejected entries out, or add an approved alternate (step 3).
3. For an alternate or a revised answer, recompute the fingerprint from the stored text:
   ```bash
   node --env-file=.env.local -e 'const{MongoClient,ObjectId}=require("mongodb");const c=require("crypto");(async()=>{const m=await new MongoClient(process.env.MONGODB_URL).connect();const q=await m.db("interview_hub").collection("interviewquestions").findOne({_id:new ObjectId(process.argv[1])},{projection:{quickAnswer:1}});console.log(c.createHash("sha256").update(q.quickAnswer.replace(/\s+/g," ").trim(),"utf8").digest("hex"));await m.close()})()' <questionId>
   ```
   This is read-only. The editor must review that exact stored text.
4. Set the scope's `enabled: true`. Update its `note` with the reviewer and date.
5. Update the tests and checks:
   - In `scripts/tests/quick-answer-preview-2c1.test.mjs`, the "shipped config" test asserts pending state. Change it to assert the approved IDs for that scope.
   - In `scripts/tests/quick-answer-preview.test.mjs`, the first config test lists the serving scopes. Add the new path.
   - In `scripts/security/phase0-security-check.mjs` and `scripts/seo/phase1-seo-check.mjs`, set the scope's expected count to the number approved (for example `"javascript/medium": 8`).
6. Run `npx tsc --noEmit`, `npm run test:unit` and `npm run build`, then on `next start -p 3100`:
   - `node scripts/seo/phase1-seo-check.mjs --base http://localhost:3100`
   - `node --env-file=.env.local scripts/security/phase0-security-check.mjs --base http://localhost:3100 --next-dir .next` (add `USER_COOKIE` in staging)
7. Review the diff (only the config and expectations should change), then commit and deploy as usual.

## 12. Rollback

None of these touches MongoDB:

| Granularity | Action | Takes effect |
|---|---|---|
| Everything | env `QUICK_ANSWER_PREVIEW_PILOT=off` | restart / redeploy (verified live, §9 D) |
| Everything | `enabled: false` on `QUICK_ANSWER_PREVIEW_PILOT` | deploy |
| One scope | env `QUICK_ANSWER_PREVIEW_DISABLED_SCOPES=interview:javascript:medium` (comma-separated for several) | restart / redeploy (verified live, §9 B) |
| One scope | `enabled: false` on that scope | deploy |
| One question | remove its entry from `approved`, or edit its `quickAnswer` in MongoDB (the fingerprint then no longer matches, so it is locked automatically) | deploy / immediately on next request |
| This milestone's code | revert the files in §1 | deploy |

Question pages render per request (`private, no-store`), so no shared cache can keep serving previews after a rollback. If ISR or edge caching is added later, only the guest variant may be cached, and rollback must purge the affected level pages.
