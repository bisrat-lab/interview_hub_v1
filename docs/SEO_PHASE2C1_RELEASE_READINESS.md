# SEO Phase 2C-1: Release Readiness (Vercel preview)

Date: 2026-12-07 · Prepared for a **controlled Vercel preview release**. Nothing has been committed, pushed or deployed, and MongoDB has not been written to.

## Verdict

| Area | Status |
|---|---|
| Code, tests, build | **Ready.** Every commit in the plan was built and tested from a clean tree. |
| Editorial record | **Ready with one open item:** recorded in the repository; formal sign-off pending (§2). |
| Preview noindex (code) | **Verified locally** with a `VERCEL_ENV=preview` build (§3). |
| Preview environment isolation | **Not verified. Blocks authenticated and write-based testing** (§3). |
| Authenticated testing | **Not run** (§6). |

**Recommendation:** the code can go to a Vercel preview once the preview's `MONGODB_URL` points at a non-production database (§3, risk R1). Do not promote to production until the authenticated checks in §6 have been run on that isolated preview.

---

## 1. Git and untracked-file status

Branch `main` at `eb9df24` ("updating landing page"). Index empty. **52 modified, 46 untracked** (including this report).

Tracked code imports untracked modules: committing only the modified files would **break the build**. The import evidence:

| Untracked module | Imported by (tracked, modified) |
|---|---|
| `lib/access/quickAnswerPreview.ts` | `[category]/page.tsx`, `lib/interview/redaction.ts`, `lib/data/cachedFetchers.ts` |
| `lib/interview/levelLinks.ts`, `components/question/CategoryLevelLinks.tsx` | `[category]/page.tsx` |
| `components/question/QuickAnswerPreviewNote.tsx` | `components/question/QuestionCard.tsx` |
| `lib/seo/deploymentEnv.ts` | `next.config.ts`, `app/robots.ts` |
| `lib/seo/robotsPolicy.ts` | `app/robots.ts` |
| `lib/seo/sitemapEntries.ts` | `app/sitemap.ts` |
| `lib/seo/indexabilityRules.ts` | `lib/seo/indexability.ts`, `lib/seo/sitemapEntries.ts` |
| `lib/seo/jsonLd.ts` | `components/seo/StructuredData.tsx`, `lib/seo/structured-data.ts`, `app/(root)/contact/page.tsx` |

**Dependencies by phase** (each set is one commit in §8):

| Phase | Source | Tests / fixtures / scripts | Docs |
|---|---|---|---|
| Phase 0/1 SEO | `app/robots.ts`, `app/sitemap.ts`, `next.config.ts`, `lib/seo/{deploymentEnv,indexabilityRules,jsonLd,robotsPolicy,sitemapEntries}.ts` (new), `lib/seo/{indexability,structured-data,metadata-generator}.ts`, `components/seo/StructuredData.tsx`, `constants/roleCategories.ts`, metadata/H1 on 6 static pages | `json-ld-safety`, `preview-indexing`, `sitemap-robots` tests | `SEO_PHASE1_CLERK_MIGRATION_PLAN.md` |
| UI / perf (unrelated existing work, kept) | `app/layout.tsx`, `app/globals.css`, `AuthShell`, `Navbar`, `Footer`, `LandingHero`, `FreeToolsSection`, `faqData` | — | — |
| Phase 2A preview infrastructure + 2C-1 candidates | `lib/access/quickAnswerPreview.ts` (scopes disabled), `lib/interview/redaction.ts`, `lib/data/cachedFetchers.ts`, `lib/interview/levelLinks.ts`, `QuestionCard`, `QuickAnswerPreviewNote`, `CategoryLevelLinks`, `BaseInterviewList`, `InterviewList`, both category routes, `types/index.d.ts`, `lib/auth/signInRedirect.ts` | `quick-answer-preview{,-2c1}.test.mjs`, fixtures `pilotCategories.mjs`, `phase2c1Categories.mjs`, `phase0-security-check.mjs`, `phase1-seo-check.mjs` | Phase 2A report, 2B audit, 2C-1 implementation report |
| Phase 2C-1 activation | `lib/access/quickAnswerPreview.ts` (31 approved), `scripts/content/revise-python-logging-quick-answer.mjs` (new), `.gitignore` | updated expectations in the two tests and two check scripts | review sheet, decision record, activation report, this report |
| Audit artifacts (optional) | — | — | `devvlt.com-audit/` (38 files: findings, raw crawl, screenshots) |

**Excluded and verified absent from every commit:**
- `.env.local`: git-ignored via `.env*`.
- `.vercel`, `.next/`, `*.tsbuildinfo`, `next-env.d.ts`: git-ignored.
- `/backups/`: git-ignored, and no backup exists because the edit script never ran in write mode.
- `/.release/`: git-ignored. It holds the commit-plan helpers.
- `.continue/`: git-ignored.
- A secret scan of every changed and untracked file found nothing. Patterns checked: live/test Stripe and Clerk keys, `whsec_`, MongoDB URLs with credentials, OpenAI and Google API keys, private keys.

## 2. Editorial decision record

`docs/SEO_PHASE2C1_EDITORIAL_DECISIONS.md` (new). It holds all 32 IDs with exact fingerprints and statuses, generated from the shipped config and cross-checked against the review sheet.

- **31 approved:** JavaScript 8, TypeScript 8, Python 7, Node.js 8.
- **Python logging `6b04606cbfcc7d8e90cfde6c`:** Revise, **not approved**. It stays in `pending` with the original fingerprint `438b4ea1…68f2`. The proposed revision's fingerprint `9d91843d…838a` is recorded for traceability only.
- **Next.js Medium:** 8, unchanged from Phase 2A.
- **Provenance:** approved in the project conversation on 2026-12-07. No reviewer name or signature is recorded or invented. Status: *pending any required formal sign-off*. The file `DevVlt_Phase2C1_Editorial_Decisions.md` named in the instruction does not exist locally.
- **Review sheet:** a dated status note at the top points to the record. Its per-entry fields are unchanged and unsigned.

## 3. Environment isolation status

| Check | Result |
|---|---|
| Vercel Preview configuration | **Not verifiable here.** No Vercel CLI, no `.vercel` project link, no dashboard access in this session. |
| Preview database isolated from production | **Not verified, and likely NOT isolated** if Preview reuses the local value. See below. |
| Preview Clerk test credentials | Local `.env.local` uses `pk_test_…` / `sk_test_…`. The Vercel Preview values are unverified. |
| Preview Stripe test credentials | Local `.env.local` uses `sk_test_…` / `pk_test_…`. The Vercel Preview values are unverified. |
| Preview is noindex | **Verified locally** (code level): `VERCEL_ENV=preview` build sends `X-Robots-Tag: noindex, nofollow` on `/`, a Medium page, `/sitemap.xml` and `/robots.txt`. `robots.txt` allows crawling (deliberately, so crawlers see the header) and advertises no sitemap. Production-mode builds send no such header. |
| Production environment variables unchanged | Not inspected. **No environment variable was read from or written to Vercel.** |

**Database finding.** The local `MONGODB_URL` (`cluster0.n1eaz.mongodb.net`) serves the same question `_id`s that the live site `www.devvlt.com` serves, checked with a read-only GET of the public JavaScript Medium page. Treat that cluster as production data. `lib/mongoDb/mongoose.ts` also pins `dbName: "interview_hub"`, so **changing only the database name in a Preview `MONGODB_URL` does not isolate it**. Preview needs a different cluster, or credentials scoped to a separate cluster or project.

**Consequence (per instruction):** no write-based or authenticated tests were run. All tests in this report are read-only. The anonymous security suite sends write *attempts* that must be rejected, and all of them were rejected (§4).

## 4. Test results (2026-12-07)

All tests ran on this machine against the current working tree. The Phase 2C-1 checks ran against a production-mode build (`next start`, no `VERCEL_ENV`).

| Check | Result |
|---|---|
| `npx tsc --noEmit` | pass |
| `npm run test:unit` | **171/171** |
| `npm run build` | success (203 static pages) |
| `npm run lint` (whole repo) | fails: 229 errors / 4 warnings, **all pre-existing** in files this release does not touch. The one hit in a changed file (`lib/data/cachedFetchers.ts`, `fav: any`) exists at HEAD unchanged. Builds skip lint (`eslint.ignoreDuringBuilds`). All files new or rewritten in this release lint clean. |
| SEO suite `phase1-seo-check.mjs` | **316/316** |
| Security suite `phase0-security-check.mjs` | **311 passed, 0 failed, 3 skipped** (authenticated sections, no sessions) |
| Guest HTML + RSC inspection (15 pages × guest and Googlebot) | **146/146** (details below) |
| Googlebot parity | identical access to guests on every preview page (security suite + HTML check) |
| Fingerprint verification (live MongoDB, read-only) | **40/40** (31 approved, logging, 8 Next.js): fingerprint, category, Medium, v2, not fully free |
| Sheet text → fingerprint | 32/32 |
| Preview-mode build (`VERCEL_ENV=preview`) | success. Noindex header verified (§3). The first attempt failed on a transient `next/font` download error. Same code; it passed on retry. |
| Rollback: per-scope env switch (4 scopes) | HTML 146/146 (2C-1 = 0, Next.js = 8), SEO 316/316 |
| Rollback: global `QUICK_ANSWER_PREVIEW_PILOT=off` | SEO 316/316, all six scopes 0 |
| **Clean-tree commit rehearsal** | each planned commit exported from a throwaway clone. C1, C2, C3 builds succeed; tsc + unit tests: C1 130/130, C2 130/130, C3 170/170, C4 171/171. Committed code equals the tested trees exactly. |

What the HTML/RSC inspection asserts on each page, as guest and as Googlebot:
- Approved answers are in the server-rendered HTML, with the counts in §5.
- No non-approved quick answer appears anywhere in the HTML or RSC payload. "Load more" slices this same payload, so it is covered.
- The pending logging text is absent.
- No detailed explanation, code example, code explanation or real-world example of an approved question is present.
- JSON-LD contains no preview text.
- The canonical is self-referencing, there is one indexable robots meta, and the title and description are present.
- The 8 fully-free questions of each category serve their full content (8/8 in every category).

## 5. Exact preview counts

Verified live, as guest and Googlebot, in server-rendered HTML:

| Page | Previews | Fully-free questions (full content) |
|---|---|---|
| `/interview/language-specific/javascript/medium` | **8** | 8 (category) |
| `/interview/language-specific/typescript/medium` | **8** | 8 |
| `/interview/language-specific/python/medium` | **7** | 8 |
| `/interview/language-specific/node/medium` | **8** | 8 |
| `/interview/language-specific/next/medium` | **8** | 8 |
| `/interview/language-specific/react/medium` | 0 (no eligible content) | 8 |
| **Total quick-answer previews** | **39** | |

## 6. Authenticated testing results

**Not run.** No authorized test session (`USER_COOKIE` / `ADMIN_COOKIE`) was available, and environment isolation could not be verified (§3), so per instruction no authenticated or write-based test was attempted. The 3 skipped security sections are: signed-in quick-answer pages, signed-in user checks, and admin checks.

Unit-level coverage in place of the live checks:
- Signed-in users receive the unmodified, unredacted list on every route (both preview test files).
- Server actions reject anonymous callers, live: anonymous `createInterview`, `deleteUserPost`, credit and billing actions are all rejected, and the probe question was never persisted.

**Required before production promotion:** run on the isolated preview with test-instance sessions:
```bash
USER_COOKIE='__session=…' ADMIN_COOKIE='__session=…' \
  node --env-file=<preview env file> scripts/security/phase0-security-check.mjs \
  --base https://<preview-url> --next-dir .next
```
Expect 0 failed and 0 skipped. The `--next-dir` action-ID checks need the matching local build; otherwise those cases report as skipped. For a protected preview URL, also send a Vercel protection-bypass header or token.

## 7. Known risks

| # | Risk | Severity | Mitigation |
|---|---|---|---|
| R1 | Preview may share the production database (local URL = production data; `dbName` is hard-coded). Any signed-in action on the preview (favourites, likes, posts, admin edits, Clerk webhooks) would then write production data. | **High** (for preview testing) | Point Preview `MONGODB_URL` at a separate cluster before any authenticated use. Optionally make `dbName` configurable in a later change. |
| R2 | Preview Clerk/Stripe keys on Vercel are unverified. Live Stripe keys on a preview could create real charges. | High (if misconfigured) | Confirm `pk_test`/`sk_test` for Clerk and Stripe in the Vercel Preview scope, and webhook endpoints pointing at test mode. |
| R3 | Authenticated behaviour verified only by unit tests, not live. | Medium | Run §6 on the isolated preview before promoting. |
| R4 | Editorial approval not formally signed. | Medium (process) | Sign-off line in the decision record. |
| R5 | Pages use ISR (`revalidate = 3600`). After a database edit to an approved answer, the old text can stay in cached HTML for up to an hour before the fingerprint check locks it. Env-var rollbacks on Vercel need a redeploy. | Low | For an urgent removal, use a code or env rollback with redeploy (§10). |
| R6 | Build-time Google Fonts download (`next/font`) failed once transiently. | Low | Retry the deployment. Vercel builds have network access. |
| R7 | Pre-existing lint debt (229 errors) makes `npm run lint` fail. Not introduced here; builds skip lint. | Low | Separate cleanup. |
| R8 | Preview HTML keeps `<meta name="robots" content="index, follow">`, while the `X-Robots-Tag: noindex` header applies. Search engines apply the most restrictive directive. | Low | None needed. Optionally emit the meta noindex in preview later. |
| R9 | Local `NEXT_PUBLIC_APP_URL` is a placeholder (`https://yourdomain.com`), used only as a Stripe redirect fallback when no `Origin` header is present. | Low | Confirm the real value in Vercel Preview and Production. |

## 8. Release commit plan

Five commits: four required, plus an optional audit commit. Every boundary builds and passes its tests from a clean tree (§4). C4 is a self-contained, revertable activation. Helpers live in the git-ignored `.release/` folder:
- `.release/commit-plan.sh`: stages explicit paths only, with literal pathspecs (paths contain `( )` and `[ ]`). It refuses to run on `main` or with a non-empty index, and never pushes.
- `.release/phase2c1-activation.patch`: the exact activation diff for 5 files (25 hunks). For C3 it is reverse-applied **to the index only** (`git apply --cached -R`), so C3 commits the pre-activation versions while your working tree stays as it is.

| # | Commit | Files | Verified |
|---|---|---|---|
| C1 | SEO Phase 0/1: indexing safety, robots/sitemap policy, JSON-LD hardening | 24 | tsc, 130/130 tests, build |
| C2 | Perf/UI: self-host fonts with next/font, LCP-safe hero animation, accurate free-tier copy | 8 | tsc, 130/130, build |
| C3 | SEO Phase 2A + 2C-1: preview infrastructure (2C-1 scopes disabled) | 22 | tsc, 170/170, build |
| C4 | SEO Phase 2C-1: activate 31 editorially approved quick answers | 11 | tsc, 171/171, build, full live suite |
| C5 *(optional)* | docs: refresh devvlt.com SEO audit artifacts | 38 | docs only |

To execute (after reviewing the script):
```bash
git switch -c release/seo-phase2c1
bash .release/commit-plan.sh                # C1–C4; leaves devvlt.com-audit/ uncommitted
# or: bash .release/commit-plan.sh --with-audit
git log --oneline -6 && git status --short  # expect nothing left except (optionally) devvlt.com-audit/
```
Then verify the branch before pushing: `npx tsc --noEmit && npm run test:unit && npm run build`. Push the branch to get a Vercel preview, and merge only after §6 passes.

Rehearsed in a throwaway clone: 5 commits created, nothing left uncommitted, and each commit's code identical to the tested tree. Doc-only differences are expected: the review sheet moved to C4, and the docs added afterwards.

## 9. Post-deployment verification (preview URL)

Replace `$BASE` with the preview URL. For a protected deployment, add the Vercel bypass header to each request.

```bash
BASE=https://<preview>.vercel.app
# Preview must be noindex
curl -sI $BASE/ | grep -i x-robots-tag                       # expect: noindex, nofollow
curl -s  $BASE/robots.txt                                     # expect: Allow: /, no Sitemap line
# SEO + preview counts (8/8/7/8 + Next.js 8)
node scripts/seo/phase1-seo-check.mjs --base $BASE
# Guest/Googlebot security suite (read-only; add USER_COOKIE/ADMIN_COOKIE only on an isolated preview)
node --env-file=.env.local scripts/security/phase0-security-check.mjs --base $BASE --next-dir .next
# Spot-check one approved answer is server-rendered for guests and Googlebot
for UA in "Mozilla/5.0" "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"; do
  curl -s -A "$UA" $BASE/interview/language-specific/python/medium | grep -c "Default argument expressions are evaluated"; done   # expect >= 1 for both
# The Revise answer must not be present
curl -s $BASE/interview/language-specific/python/medium | grep -c "reserve exceptions for failures"   # expect 0
```

After promotion to production, run the same commands without the noindex expectations. `X-Robots-Tag` must be **absent** and `robots.txt` must list the sitemap. Then request indexing for the four Medium URLs in Search Console if desired.

## 10. Rollback procedure

None of these touch MongoDB. Fully-free questions and signed-in access are unaffected by all of them.

| Need | Action | Effect |
|---|---|---|
| Remove the 2C-1 previews, keep Next.js | Set Vercel env `QUICK_ANSWER_PREVIEW_DISABLED_SCOPES=interview:javascript:medium,interview:typescript:medium,interview:python:medium,interview:node:medium`, then **redeploy** | verified locally: 4 scopes → 0, Next.js stays 8 |
| Remove all previews | Set `QUICK_ANSWER_PREVIEW_PILOT=off`, then redeploy | verified locally: all → 0 |
| Remove the activation in code | `git revert <C4 sha>`, then deploy | returns to the tested C3 state (170/170, scopes disabled) |
| Remove one question | delete its entry from `approved`, then deploy | |
| Undo everything in this release | revert C4, C3, C2, C1 in that order | each intermediate state is a tested tree |
| Undo the Vercel deployment itself | Vercel "Instant Rollback" / promote the previous deployment | no rebuild needed |

After any rollback, verify with `EXPECT_PREVIEWS` matching the new state, for example:
`EXPECT_PREVIEWS="javascript/medium=0,typescript/medium=0,python/medium=0,node/medium=0" node scripts/seo/phase1-seo-check.mjs --base $BASE`.
