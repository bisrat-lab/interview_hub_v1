# SEO Phase 2C-1: Activation Report (editorially approved quick answers)

Date: 2026-12-07 · Status: **implemented locally, not committed, not deployed** · MongoDB: **no writes**

## Summary

31 of the 32 quick answers proposed in `docs/SEO_PHASE2C1_EDITORIAL_REVIEW.md` are now enabled as guest previews on their Medium-level pages. The Python logging answer (`6b04606cbfcc7d8e90cfde6c`) was marked **Revise**. It stays pending, is never read or served, and has a guarded one-document edit script ready (§3). The Next.js Medium pilot (8) is unchanged.

The only behavioural change is in `lib/access/quickAnswerPreview.ts`: four scopes switched on, with their approved lists filled. Selection, redaction, routes, sitemap and robots code are untouched.

**Decision source.** `DevVlt_Phase2C1_Editorial_Decisions.md` was not found in the repository or in `~/Desktop`, `~/Downloads` or `~/Documents`. The decisions applied are the ones stated in the activation instruction of 2026-12-07: JavaScript 8 Approve, TypeScript 8 Approve, Python 7 Approve plus logging Revise, Node.js 8 Approve. The review sheet's reviewer and date fields are still blank. *Update (release preparation):* the decisions are now recorded in `docs/SEO_PHASE2C1_EDITORIAL_DECISIONS.md` as approved in the project conversation, pending any required formal sign-off.

## 1. Enabled scopes and counts

| Scope | Page | Before | After | Pending |
|---|---|---|---|---|
| `interview:next:medium` | `/interview/language-specific/next/medium` | 8 | 8 (unchanged) | 0 |
| `interview:javascript:medium` | `/interview/language-specific/javascript/medium` | 0 (disabled) | **8** | 0 |
| `interview:typescript:medium` | `/interview/language-specific/typescript/medium` | 0 (disabled) | **8** | 0 |
| `interview:python:medium` | `/interview/language-specific/python/medium` | 0 (disabled) | **7** | 1 (logging) |
| `interview:node:medium` | `/interview/language-specific/node/medium` | 0 (disabled) | **8** | 0 |
| `interview:react:medium` | `/interview/language-specific/react/medium` | 0 | 0 (unchanged, no eligible content) | 0 |

New guest previews: **31**. Total previews site-wide: 39. The 8-per-scope maximum still applies.

## 2. Approved IDs and verified fingerprints

All 31 were verified on 2026-12-07 against live MongoDB (read-only, the database configured in `.env.local`, host `cluster0.n1eaz.mongodb.net`). Each was checked with the app's own code (`buildQuestionFilter`, `selectGuestPublicQuestionIds`, `fingerprintQuickAnswer`):

- the ID exists and is inside the category's main-page filter;
- the level is `medium` and the content is v2 (`contentVersion: 2`);
- it is **not** one of the category's 8 fully-free questions;
- the SHA-256 of the stored `quickAnswer` (whitespace collapsed, trimmed) equals the sheet fingerprint;
- the "exact stored text" printed on the sheet hashes to the same fingerprint (32/32). What the editor read is byte-for-byte what is served.

Result: 31/31 approved entries pass every check. No entry was excluded. The 8 Next.js entries were re-verified and also pass. `reviewStatus` is still `draft` for every record; visibility is decided by the allowlist, not by that field.

**JavaScript Medium** (`Javascript`)

| ID | Topic | Fingerprint (SHA-256) |
|---|---|---|
| `6b05c89818f08f55fb973ffe` | closures-scope | `b337109cc9907a52edbd39d816bcca1ee0325f0822d6626d72a1e84042096af8` |
| `6b05c89818f08f55fb973fff` | this-binding | `73c6021f9229b6279325dfe0ce07475d6c3f4c4ec9c0c5012298f6f07ee7900f` |
| `6b05c89818f08f55fb974001` | prototype-chain | `e1d2113965bcd6f100f040ce2b6ac64dadd724d143864a0d6f12355442b8b158` |
| `6b05c89818f08f55fb974003` | dom-event-propagation | `dfc3b7961632d288b7d8a35124846b0dda9c274bd07a508c3f9f518bc44f4697` |
| `6b05c89818f08f55fb974008` | event-loop | `659a3a360b035d3ad9269fa9753cd6c82c0dbcd42b236a6061c248715ca81e93` |
| `6b05c89818f08f55fb974005` | promise-combinators | `3b94fad3936883d5292f89de34dbc66a72b4a52d7e5f676ceb74bc0a66c13c9e` |
| `6b05c89818f08f55fb974004` | debounce-throttle | `3b3db90795223d30db3a7e8d75d770a623cf5b3221e9d25f36df7c70bd996626` |
| `6b05c89818f08f55fb974006` | fetch-error-handling | `9a9e2aaf001bfc334e6fce346ce51938b6711d916979b69c6af5edebbf66a6e3` |

**TypeScript Medium** (`TypeScript`)

| ID | Topic | Fingerprint (SHA-256) |
|---|---|---|
| `6afb56d3c22a4ae56efca37a` | structural-typing | `0ff3b93363df7605d886b7241e6bf6082e36f26e655a976d5e6e184b4c2b1886` |
| `6afb56d3c22a4ae56efca391` | exhaustive-unions | `5a35afebc5b0f95f4f1cbfe861979f15791a97da8d3711a69699bc53bce91069` |
| `6afb56d3c22a4ae56efca379` | as-const-satisfies | `35bdffbd80b04dd862df2879c7e66dbd174bff4d5a64f9280d289f19e9d6f285` |
| `6afb56d3c22a4ae56efca384` | keyof-indexed-access | `3eae0d9ee7dffbdd70dfa722836cd5d7dc5cf2951901e5c65a0617cc979f0ba6` |
| `6afb56d3c22a4ae56efca390` | object-narrowing | `dd9c94a396101d2719085ff3483d78ba17c8e393b648db457f12bc7db6c3d4a6` |
| `6afb56d3c22a4ae56efca396` | object-keys-typing | `fa71bf6e9a289d00a7a630d074beeadc26ed0342b610d8c7e880f726ddd6a485` |
| `6afb56d3c22a4ae56efca38b` | record-index-signature | `bba4edb71cb9bc347e963718af04b8d602cb77c2554790799495a9ae5bf130b0` |
| `6afb56d3c22a4ae56efca395` | async-error-typing | `74649c2d5272c3e6e737a958681c1233811d9c0bcd905c6bee04aefcfcc66e42` |

**Python Medium** (`Python`), 7 approved

| ID | Topic | Fingerprint (SHA-256) |
|---|---|---|
| `6b04606cbfcc7d8e90cfde5c` | mutable-defaults | `28d617c4ba6cf43c47f20bb940f52e4b3fc6cbc1619ac6158b3cf0b8ff099477` |
| `6b04606cbfcc7d8e90cfde5f` | decorators | `1c7088aa9b9090b6efb3604fdac4857d3d3438becbfdb620efc331fc6e10b2c4` |
| `6b04606cbfcc7d8e90cfde5e` | iterators-generators | `a0de948d3edb396b9cd401c36dfa2a6704b8b0d10aa90b0bd209ae623b2852b2` |
| `6b04606cbfcc7d8e90cfde66` | concurrency-models | `7ed0edca7829c8da02be9a2090bd9a2f7e15a74f8a355447a95c6435927c172f` |
| `6b04606cbfcc7d8e90cfde6d` | sql-injection | `c770eda12e4a04a4eed29dac1f31b2bc419522943e11463f2ae85d507dc16449` |
| `6b04606cbfcc7d8e90cfde63` | dataclasses | `d9449be9ae1a15384dc2224f0f2765b2b6f2a062124ac84fcb44505466f46fd2` |
| `6b04606cbfcc7d8e90cfde62` | method-types | `09a05c60352050c5e067789a4c56da99179af00efdb6ef6fa0a683d49594a9cd` |

**Node.js Medium** (`Node`; stored category value `Node.js`, matched by the category filter)

| ID | Topic | Fingerprint (SHA-256) |
|---|---|---|
| `6b0464233c4b66606bbf94ad` | scheduling-queues | `d411b64645930c999143cc164caf7667652cb442f92b7afde75141036debad4e` |
| `6b0464233c4b66606bbf94b9` | cpu-bound-work | `e39948cd41e060bc42fee7ab2c132444d0fbc39b2108de71af8e4bdcda87f709` |
| `6b0464233c4b66606bbf94b0` | streams-backpressure | `8be0140d8f851e9cf2a2ab9aaa137ad91c39e48768b8220b360c7ea64160d3e3` |
| `6b0464233c4b66606bbf94b6` | graceful-shutdown | `75b8792cdf32f1b3acd9a63dbcce95015d8cec781a7ef95b6f2ce600674e0b3f` |
| `6b0464233c4b66606bbf94ba` | path-traversal | `91ddc37144f1a1dcbc9c3e53181a4be32747dfbc0bcf0245bf1598869de0be55` |
| `6b0464233c4b66606bbf94b5` | child-processes | `a4e76ccee5d47a5f22425df11385718752584f2b554eb97fa85755d1199621cd` |
| `6b0464233c4b66606bbf94be` | unhandled-rejections | `f7092650c19ba0e0f902840eede63af29a78d3ddefc7b8666b1ecb6fbf4fc15d` |
| `6b0464233c4b66606bbf94b8` | async-context | `0aabff092f343a4c4391cd452f401da3b53d1f8782ff31f225ee81748d1808a3` |

## 3. Python logging revision status

| | |
|---|---|
| Question | How do you use logging instead of print for production diagnostics? (`6b04606cbfcc7d8e90cfde6c`) |
| Decision | **Revise** (not approved) |
| Config | in `pending` with the **original** fingerprint `438b4ea1…68f2`. Pending entries are never read from the database and never served. |
| Stored text | unchanged (original). Verified 2026-12-07. |
| Proposed text | "Python's logging module records diagnostic messages with severity levels, timestamps, and configurable handlers. Unlike print, it can send messages to files or centralized logging systems and filter them by level. I log useful context without exposing passwords or tokens, and I use logger.exception() inside exception handlers when I need a traceback." (51 words) |
| Proposed fingerprint | `9d91843dea9b245916781758dd8eabd32b22ef74c08a9aeea80f77354ae2838a` |
| Guest impact today | locked, exactly as before. A unit test confirms it stays locked even after the database holds the revised text, until the config change in step 5 below. |

Editorial note for the re-review: the proposed text uses a straight apostrophe (`Python's`), while several approved answers use a typographic one (`’`). This is harmless, but whatever the editor approves is exactly what gets fingerprinted, so change it before the write rather than after.

**Authorized editing procedure** (the admin UI cannot edit `quickAnswer`, so use the guarded script `scripts/content/revise-python-logging-quick-answer.mjs`):

1. **Who:** an operator with write access to the target MongoDB, acting on the editor's written Revise decision. Run against staging first.
2. **Dry run** (read-only). It prints the target host, the current and proposed text, and both fingerprints:
   ```bash
   node --env-file=.env.local scripts/content/revise-python-logging-quick-answer.mjs
   ```
   Tested 2026-12-07: it reports the original fingerprint and makes no change. `--apply` without `--confirm <id>` aborts (also tested).
3. **Write** (only after the editor confirms the exact text printed by the dry run):
   ```bash
   node --env-file=.env.local scripts/content/revise-python-logging-quick-answer.mjs --apply --confirm 6b04606cbfcc7d8e90cfde6c
   ```
   The script writes a full-document backup to `backups/` (git-ignored) and then changes only `quickAnswer`. The write is conditional on the old text, so it refuses if the stored text no longer matches the originally reviewed fingerprint, or if it changed mid-run. Afterwards it verifies the new fingerprint is `9d91843d…838a`. If the editor changes the wording, update `REVISED_TEXT` and `REVISED_SHA256` in the script first (the script checks they agree).
4. **Re-review:** the editor reads the text now stored in MongoDB and records Approve, with name and date.
5. **Approve in config:** in `lib/access/quickAnswerPreview.ts`, move the logging entry from Python's `pending` to the end of `approved` and replace its fingerprint with the new one (recompute from the database with the command in `docs/SEO_PHASE2C1_IMPLEMENTATION_REPORT.md` §11 step 3; do not retype it). Then update the expectations: `DECISIONS` in `scripts/tests/quick-answer-preview-2c1.test.mjs` (Python approved gets 8; the logging test's 7 becomes 8, or it is removed), and `"python/medium": 8` in both check scripts. Run the full verification in §8.
6. **Rollback of the content edit:** restore `quickAnswer` from the backup JSON. Until step 5 ships, the database edit has no public effect.

Until all of this is done, Python Medium serves 7 previews.

## 4. Files changed

| File | Change |
|---|---|
| `lib/access/quickAnswerPreview.ts` | JS/TS/Node scopes: `enabled: true`, 8 entries moved `pending` → `approved` in sheet order. Python: `enabled: true`, 7 moved, logging left in `pending`. Notes and section comment updated. Next.js and React untouched. **The file is untracked in git** (see §9). |
| `scripts/tests/quick-answer-preview-2c1.test.mjs` | Tests the shipped config instead of a simulated approval. Pins the exact approved/pending ID lists per scope, the per-scope counts (8/8/7/8, 31 total), and the logging-stays-locked case. Also fixes an eslint directive that named the wrong rule. |
| `scripts/tests/quick-answer-preview.test.mjs` | The serving-scope list now includes the four Medium pages; the "untouched categories" test uses categories that really are out of scope and asserts the four activated ones read only their approved IDs. |
| `scripts/security/phase0-security-check.mjs`, `scripts/seo/phase1-seo-check.mjs` | Expected preview counts: javascript 8, typescript 8, python 7, node 8. |
| `scripts/content/revise-python-logging-quick-answer.mjs` | **New.** Guarded single-document edit script (§3). Not run in write mode. |
| `.gitignore` | Ignores `/backups/` (content-edit backups). |
| `docs/SEO_PHASE2C1_ACTIVATION_REPORT.md` | This report. |

Not changed: redaction, selection logic, page routes, metadata generators, structured data, sitemap, robots, MongoDB.

## 5. Guest / public access results

Production build served with `next start -p 3100`, fetched with no cookies:

- Each Medium page server-renders exactly its approved quick answers: JS 8, TS 8, Python 7, Node 8, Next.js 8, React 0. The text is in the initial HTML, not loaded by a client fetch. A spoofed Googlebot gets an identical result (same counts, same IDs).
- The category's 8 fully-free questions are unchanged and fully visible (unit test: identical objects on every route).
- Previewed questions expose only the title/metadata keys plus `quickAnswer`. Detailed explanation, code, real-world example, common mistakes, follow-ups, references, tags, `contentVersion` and `reviewStatus` are absent.
- The main category page and the type-filter pages (`/…/<lang>/technical`) carry the same canonical preview set. Type pages add no previews of their own (unit test across every route).
- **Load More** slices the list already in the RSC payload. The full HTML + RSC payload of each page contains no quick answer outside free + approved, so Load More cannot reveal more.
- Signed-in users receive the unmodified list (unit test). A live signed-in run was **not** done (§6).

## 6. Security verification

| Check | Result |
|---|---|
| Server-side redaction: preview objects carry only allow-listed keys | PASS (unit + live, all 6 scopes, Medium and main pages) |
| Locked/preview objects carry no protected fields | PASS (live) |
| Googlebot UA parity (no cloaking) | PASS (guest = bot on every scope page) |
| HTML + RSC payload leakage (non-approved quick answers, pending logging text, protected fields of approved questions) | PASS: 136/136 checks over 15 pages × guest and Googlebot |
| JSON-LD: no preview text, no protected fields; FAQ only from fully-free questions | PASS |
| Pending entry never read from the database (candidate-ID list) | PASS (unit) |
| Fingerprint gate: edited, emptied or level-moved answer returns to locked | PASS (unit, all four scopes) |
| Phase 0 security suite overall | **311 passed, 0 failed, 3 skipped** |
| Signed-in user / admin live checks | **SKIPPED**: no `USER_COOKIE` / `ADMIN_COOKIE`. No authorized test session was available in this environment. Covered by unit tests only. |
| Rollback switches (live) | PASS: see §9 |

## 7. SEO verification

- Each Medium page: HTTP 200, self-referencing canonical (unchanged), a single indexable robots meta, title and description present. Previews are readable prose of 45–66 words each.
- No preview text in structured data. FAQPage markup is not generated from previews.
- Sitemap and robots: unchanged (no code change; `sitemap-robots` unit tests pass; the Phase 1 SEO suite's sitemap and robots checks pass).
- No new URLs or individual-question pages were created.
- Phase 1 SEO suite: **316 passed, 0 failed** (with the new expected counts).

## 8. Test results (2026-12-07)

| Command | Result |
|---|---|
| `npx tsc --noEmit` | pass (exit 0) |
| `npx eslint` on all changed files | clean |
| `npm run test:unit` | **171/171 pass** |
| `npm run build` | success |
| Live MongoDB verification of 40 IDs (31 approved + logging + 8 Next.js), read-only | 0 failures |
| Sheet text → fingerprint (32 entries) | 32/32 match |
| `node scripts/seo/phase1-seo-check.mjs --base http://localhost:3100` | 316 passed, 0 failed |
| `node --env-file=.env.local scripts/security/phase0-security-check.mjs --base http://localhost:3100 --next-dir .next` | 311 passed, 0 failed, 3 skipped (authenticated) |
| HTML/RSC text check (guest + Googlebot, 15 pages) | 136 passed, 0 failed |
| Rollback, per-scope env switch (four 2C-1 scopes off) | HTML check 136/136 (2C-1 = 0, Next.js = 8); SEO suite 316/316 |
| Rollback, global switch `QUICK_ANSWER_PREVIEW_PILOT=off` | SEO suite 316/316, all six scopes 0 previews |

## 9. Rollback

Each option below turns previews off without touching MongoDB. Fully-free questions and signed-in access are never affected.

| Scope of rollback | How | Takes effect |
|---|---|---|
| All previews (incl. Next.js) | env `QUICK_ANSWER_PREVIEW_PILOT=off` | restart (verified) |
| One or more scopes | env `QUICK_ANSWER_PREVIEW_DISABLED_SCOPES=interview:javascript:medium,interview:python:medium` (comma-separated, case-insensitive) | restart (verified) |
| One scope, in code | set that scope's `enabled: false` | redeploy |
| One question | remove its entry from `approved` | redeploy |
| Content drift | any edit to a stored quick answer automatically locks it again (fingerprint mismatch) | immediate |

When verifying a rollback with the check scripts, pass the matching expectations, e.g. `EXPECT_PREVIEWS="javascript/medium=0,typescript/medium=0,python/medium=0,node/medium=0"`.

Because `lib/access/quickAnswerPreview.ts` and the 2C-1 test and fixture files are **untracked**, `git checkout` cannot restore them. Use the switches above, or commit the Phase 2A/2C-1 baseline first so this activation is its own revertable commit.

Pages are statically generated, so cached HTML may persist until the next deploy or revalidation, depending on hosting. Use the code switches (redeploy) when an immediate purge is needed.

## 10. Production release readiness

**Ready to release once these are done** (none of them is a code blocker):

1. **Approval record.** Done: `docs/SEO_PHASE2C1_EDITORIAL_DECISIONS.md`. Formal sign-off is still open if your process requires one.
2. **Authenticated checks.** Run the security suite on staging with authorized test sessions: `USER_COOKIE=… ADMIN_COOKIE=… node --env-file=… scripts/security/phase0-security-check.mjs --base <staging>`. Expect 0 skipped, 0 failed.
3. **Database parity.** The verification ran against the database in `.env.local` (`cluster0.n1eaz.mongodb.net`). If production uses a different database, re-run the read-only fingerprint check there before deploying. Any mismatch simply leaves that question locked; it cannot expose wrong text.
4. **Commit.** Commit the untracked Phase 2A/2C-1 baseline (config, tests, fixtures, docs) and this activation as reviewable, revertable commits. Then deploy through the normal process.
5. **After deploy:** run `scripts/seo/phase1-seo-check.mjs` against production, and request indexing for the four Medium URLs in Search Console if desired.

Python logging follows separately via §3. Python Medium stays at 7 previews until then.
