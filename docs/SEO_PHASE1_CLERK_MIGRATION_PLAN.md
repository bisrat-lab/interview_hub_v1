# SEO Phase 1A — Clerk Production Migration Readiness

**Status:** Planning only. No migration, key change, database write, Stripe change, deployment, or commit was performed.
**Prepared:** 2026-12-02
**Scope:** Move devvlt.com from a Clerk *development* instance to a Clerk *production* instance without losing users, credits, subscriptions, or admin access.
**Phase 1B (execution) must not start without explicit approval.**

### How to read this report

Every finding carries a tag:

| Tag | Meaning |
|---|---|
| **[V-code]** | Verified by reading the repository source (file and line cited). |
| **[V-local]** | Verified from local artifacts (`.env.local` variable *names* and key *prefixes* only, `.next` build output). No secret values were printed or recorded. |
| **[V-docs]** | Verified against current official Clerk documentation, fetched 2026-12-02 (links in §13). |
| **[A]** | Assumption or inference. Must be confirmed in a dashboard or during rehearsal before cutover. |
| **[UNVERIFIED]** | Could not be checked from this environment (no Vercel, Clerk dashboard, Atlas, or Stripe access). |

---

## 0. Executive summary

1. **The migration is low-risk for data ownership.** Every user-owned MongoDB collection and all Stripe metadata reference the MongoDB `User._id`, not the Clerk user ID [V-code]. Only `User.clerkId` holds a Clerk ID. If `User._id` is preserved, credits, subscriptions, resumes, sessions, likes, and history survive.
2. **The real risk is session-token claims, not foreign keys.** The app resolves the MongoDB user from a custom session-token claim, `sessionClaims.userMongoId`. It reads admin status from `sessionClaims.role` and checkout email from `sessionClaims.email` [V-code]. These claims are configured in the Clerk Dashboard, not in code. They read from `publicMetadata`, which only the `user.created` webhook writes [V-code]. A production instance that lacks the claim template or the metadata leaves every user without credits, history, and admin access, even though no data was lost.
3. **Clerk's two export paths each lose something** [V-docs]:
   - **Dashboard CSV** keeps passwords and TOTP but **drops metadata** (`userMongoId`, `role`).
   - **CLI API export** keeps metadata but **drops passwords**.

   Imported users always get **new `user_…` IDs**, with the old ID stored in `external_id`. **Social/OAuth links and sessions are not migrated.**
4. **The current Clerk webhook is unsafe for a migration.** An imported user that fires `user.created` either fails on the unique `email` index or creates a duplicate User document. A duplicate has 5 free credits and overwrites `publicMetadata.userMongoId`, orphaning the paid account [V-code + A on whether imports fire webhooks]. The handler must be hardened before the production webhook is enabled.
5. **Environment isolation is not guaranteed today.** `connectToDatabase()` hard-codes `dbName: "interview_hub"` and the local `MONGODB_URL` has no database path [V-code, V-local]. Any environment whose URL points at the production cluster writes production data.
6. **Recommended approach:**
   - Dashboard CSV import (keeps passwords).
   - CLI JSON export used only as a metadata source.
   - A backfill script that maps `external_id` (old Clerk ID) to `User.clerkId`. It rewrites `User.clerkId` to the new ID, keeps the old one in a new `legacyClerkId` field, and re-writes `publicMetadata`.
   - A hardened, idempotent webhook.
   - One brief sign-up freeze at cutover.
   - A forced re-login for everyone (unavoidable).

---

## 1. Current authentication architecture

### 1.1 Instance and keys

| Item | Finding | Tag |
|---|---|---|
| Local Clerk keys | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` = `pk_test_…`, `CLERK_SECRET_KEY` = `sk_test_…` | V-local |
| Local Frontend API host | Decodes to a `*.clerk.accounts.dev` host (development instance) | V-local |
| Production site | Audit observed `pk_test_…` embedded on devvlt.com and `x-clerk-auth-reason: dev-browser-missing` (`devvlt.com-audit/findings/technical.md`) | Audit, not re-checked |
| Clerk SDK | `@clerk/nextjs` `^6.11.3`, Next.js `15.1.11` | V-code |
| Local Stripe keys | `sk_test_…` / `pk_test_…` | V-local |
| `NEXT_PUBLIC_APP_URL` (local) | Placeholder value (`https://yourdomain.com`) | V-local |

### 1.2 Components

| Concern | Location | Notes |
|---|---|---|
| Provider | [app/layout.tsx](../app/layout.tsx) | `<ClerkProvider afterSignInUrl afterSignUpUrl>` wraps `<html>`. These are legacy prop names; v6 prefers `signInFallbackRedirectUrl` / `signUpFallbackRedirectUrl`. |
| Middleware | [middleware.ts](../middleware.ts) | `clerkMiddleware` with a public-route allow-list. Admin check reads `sessionClaims.role`. Server-action requests get plain 401/403. **No `authorizedParties` set**, which Clerk's production guide recommends [V-docs]. |
| Role/ID helper | [lib/clerk/getCurentRole.ts](../lib/clerk/getCurentRole.ts) | Returns `userId` (Clerk), `sessionClaims.userMongoId`, `sessionClaims.role`. |
| Guards | [lib/auth/guards.ts](../lib/auth/guards.ts) | `getAuthorizedUser` / `getAuthorizedAdmin` build on the helper above. |
| Sign-in/up | `app/(auth)/sign-in/[[...sign-in]]`, `app/(auth)/sign-up/[[...sign-up]]` | Embedded Clerk components. Env: `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`, `…SIGN_UP_URL=/sign-up`, after-auth `/interview`. |
| Redirect helper | [lib/auth/signInRedirect.ts](../lib/auth/signInRedirect.ts) | Same-site `redirect_url` only (open-redirect safe). Instance-independent. |
| Webhook | [app/api/webhooks/clerk/route.ts](../app/api/webhooks/clerk/route.ts) | Svix-verified. Handles `user.created`, `user.updated`, `user.deleted`. |
| User sync | [lib/action/user.ts](../lib/action/user.ts) | `findOneAndUpdate({clerkId}, …, {upsert:true})`; delete by `clerkId`. |
| Admin layout | [app/admin/layout.tsx](../app/admin/layout.tsx) | `getAuthorizedAdmin()` → 404 for non-admins. |

### 1.3 Identity flow (as built)

```
Sign-up (Clerk) ──► webhook user.created
                     ├─ upsert Mongo User {clerkId: user_X, email, role:"user", credits:5 …}
                     └─ Clerk publicMetadata = { userMongoId: <Mongo _id>, role: "user" }

Every request ──► Clerk session JWT
                     └─ custom claims (configured in Clerk Dashboard, NOT in repo):
                          role        ← publicMetadata.role          [A: exact template]
                          userMongoId ← publicMetadata.userMongoId   [A]
                          email       ← primary email                [A]
                 app code: sessionClaims.userMongoId → all Mongo ownership
                           sessionClaims.role        → admin authorization
                           sessionClaims.email       → Stripe checkout
```

**Action:** copy the exact session-token template from the dev Dashboard (**Sessions → Customize session token**) into this document before Phase 1B. It is not stored anywhere in the repository. [UNVERIFIED]

### 1.4 Pre-existing defects relevant to migration

| # | Defect | Effect | Tag |
|---|---|---|---|
| D1 | `createOrUpdateUser` always `$set`s `role: "user"`; the webhook passes `role:'user'` for **both** `user.created` and `user.updated` | Any profile update resets an admin's Mongo `role` to `user`. Authorization uses the claim, so access is unaffected, but the Mongo role is unreliable as a migration source. | V-code |
| D2 | `publicMetadata` is written only on `user.created`, and failures are only logged | A user whose metadata write failed has no `userMongoId` claim. They can sign in but have no credits or history. Count these before migrating. | V-code |
| D3 | The six job-prep sub-pages (`app/(root)/ai/job-prep/[id]/{overview,questions,challenges,resume-analysis,study-plan,tailored-resume}/page.tsx`) query `JobPrepSession.findOne({ userId: <Clerk user_… id> })` against an ObjectId field | Expected Mongoose `CastError` on every load. Independent of the migration, but it is a Clerk-ID dependency and should switch to `userMongoId`. | V-code (behavior not run) |
| D4 | `/api/stripe/webhook` is **not** in `isPublicRoute`, so `auth.protect()` blocks Stripe's unauthenticated calls (an intentional Phase 0 decision) | Checkout-completed credit grants, renewals, and cancellations are **not processed in any environment** today. | V-code |
| D5 | Upsert creates a new User doc when `clerkId` is unknown. `email` is unique. | During migration: an E11000 failure (webhook 400, Svix retries), or a duplicate account if the email changed. See §4.3. | V-code |

---

## 2. All Clerk-ID dependencies

"Clerk ID" here means the `user_…` string from `auth().userId`. Usages that only check `if (!userId)` are **presence checks**. They work with any instance and need no change.

### 2.1 Uses that bind data to the Clerk ID (break if the ID changes and `User.clerkId` is not remapped)

| File | Usage | Impact after migration (without remap) |
|---|---|---|
| [lib/action/updateLike.ts:24](../lib/action/updateLike.ts#L24), `:86` | `User.findOne({ clerkId: userId })` | Like/unlike fails with "User not found". |
| [lib/data/cachedFetchers.ts:103](../lib/data/cachedFetchers.ts#L103) | `getCachedUserFavorites(clerkId)` | Favorites appear empty on interview pages. |
| [lib/action/user.ts:23](../lib/action/user.ts#L23), `:50` | Webhook upsert/delete by `clerkId` | Duplicate user or E11000 (D5); deletes miss. |
| `app/(root)/ai/job-prep/[id]/*/page.tsx` (6 files) | Clerk ID compared against an ObjectId field | Already broken (D3). |
| [components/adminComponent/UserList.tsx:98](../components/adminComponent/UserList.tsx#L98) | React `key` only | Cosmetic. |

### 2.2 Uses that depend on session claims (break if claims or metadata are missing in production)

| Claim | Consumers |
|---|---|
| `userMongoId` | `lib/user/action/resume.ts`, `lib/user/action/userPost.ts`, `lib/action/challengeProgress.ts`, `lib/action/jobPrepHistory.ts`, `lib/ai/{jobPrep,interviewSimulation,tailoredResume,progress,reportGenerator}.ts`, `lib/billing/{getBillingDataAction,getUserCreditsAction}.ts`, `lib/admin/createQuestion.ts`, `lib/admin/actions/blog.ts`, `app/api/stripe/{checkout,portal}/route.ts`, `app/(root)/hub/page.tsx`, `app/admin/interview/new/page.tsx`, `app/(root)/interview/by-profession/new/page.tsx` |
| `role` | `middleware.ts` (admin + server-action 403), `lib/auth/guards.ts` → `app/admin/layout.tsx`, all `lib/admin/actions/*`, `lib/action/editorialSolutions.ts`, `app/(root)/layout.tsx` (Navbar) |
| `email` | `app/api/stripe/checkout/route.ts` (checkout refuses without it) |

### 2.3 Presence-only uses (instance-agnostic)

`app/(root)/code-challenge/page.tsx`, `lib/action/challengeProgress.ts` (also needs `userMongoId`), `lib/action/editorialSolutions.ts:229`, the interview listing pages (`auth()` for guest vs signed-in redaction), client `useAuth()` / `useUser()` in `app/(root)/ai/interview/*`, `components/pricing/CheckoutButton.tsx`, `components/BaseInterviewList.tsx`, `components/adminComponent/{Header,Sidebar}.tsx`.

---

## 3. MongoDB relationship audit

All references below were read from `lib/models/*.ts` [V-code]. No records were read or modified.

| Collection / field | Identifier type | Breaks if Clerk ID changes? |
|---|---|---|
| `users.clerkId` (unique) | **Clerk user ID** | **Yes.** The only direct dependency. Must be remapped. |
| `users.email` (unique) | Email | No, but it is the collision point for duplicate creation (D5). |
| `users.role` | String | No (authz uses the claim). Unreliable source, see D1. |
| `users.favorites[]` | ObjectId → InterviewQuestion | No. Lookups go through `clerkId` (§2.1). |
| `users.credits`, `purchasedCredits`, `subscriptionCredits` | Embedded on User | No, provided the same `_id` is reused. |
| `users.stripeCustomerId`, `stripeSubscriptionId` | Stripe IDs | No. |
| `users.defaultResumeId` | ObjectId → Resume | No. |
| `likes.user` | ObjectId → User | No. |
| `comments.user` | ObjectId → User | No. |
| `credittransactions.userId` | ObjectId → User | No. |
| `subscriptions.userId` (unique), `stripeCustomerId`, `stripeSubscriptionId` | ObjectId + Stripe IDs | No. |
| `resumes.userId` | ObjectId → User | No. |
| `jobprepsessions.userId` | ObjectId → User | No (but see D3). |
| `interviewsessions.userId`, `interviewreports.userId` | ObjectId → User | No. |
| `answerevaluations.sessionId`, `interviewconversations.sessionId` | ObjectId → session | No (transitive). |
| `challengeprogresses.userId` | ObjectId → User | No. |
| `interviewquestions.createdBy`, `professionquestions.createdBy`, `userquestions.createdBy`, `blogs.createdBy` | ObjectId → User | No. |
| Admin authorization | Clerk `publicMetadata.role` → JWT claim | **Not in Mongo.** Must be carried over to the production instance (§6). |

**Conclusion:** the internal canonical identity is already the MongoDB `User._id`. The migration must:

- (a) never create a second User document for an existing person;
- (b) rewrite `users.clerkId` to the new production ID;
- (c) re-populate `publicMetadata.userMongoId` and `role` on each production Clerk user.

---

## 4. Stripe relationship audit

### 4.1 Verified mapping [V-code]

| Object | Field | Value written |
|---|---|---|
| Customer | `metadata.userId` | Mongo `User._id` ([lib/billing/stripe.ts](../lib/billing/stripe.ts) `getOrCreateStripeCustomer`) |
| Customer | `email` | `sessionClaims.email` |
| Checkout Session | `metadata.userId`, `type`, `tier`, `creditPackId` | Mongo `User._id` |
| Subscription | `subscription_data.metadata.userId`, `tier` | Mongo `User._id` |
| Mongo `users` | `stripeCustomerId`, `stripeSubscriptionId` | Stripe IDs |
| Mongo `subscriptions` | `userId` + Stripe IDs | Mongo `_id` |

The webhook resolves users by `session.metadata.userId` (Mongo `_id`) on checkout and by `stripeSubscriptionId` on renewals, updates, and deletes. Credit grants are idempotent on `metadata.stripePaymentIntentId` (`lib/billing/credits.ts`).

**No Stripe object or internal billing record contains a Clerk ID.** Changing Clerk instances does not affect Stripe, provided `User._id` is preserved. No Stripe changes are required for this migration.

### 4.2 Billing risks found (outside the Clerk migration, needed for approval)

| Risk | Detail | Tag |
|---|---|---|
| B1 | Stripe webhook is blocked by middleware (D4), so no paid event is processed anywhere. Whether any live paying customers exist is unknown. | V-code / UNVERIFIED |
| B2 | If local, preview, and production share the production database (§5), `stripeCustomerId` values from **test** mode may sit on real users. They would be invalid under live keys, so portal and checkout would fail for those users. | A — needs a read-only count in Atlas |
| B3 | `lib/billing/stripe.ts` and the Stripe webhook route **throw at module load** if `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` is missing. Every environment that builds these routes needs the variables (test values in Preview). | V-code |
| B4 | `handleCheckoutSessionCompleted` for subscriptions passes `session.payment_intent` (null for subscription-mode sessions), so the idempotency key is missing on that path. | V-code (Phase 0 already flagged the subscription handlers) |

### 4.3 Compatibility strategy

1. **Preserve `User._id`.** All billing joins and credit balances follow automatically.
2. **Block duplicate creation.** Harden the webhook (§7.4) before the production endpoint goes live, so no new User document with default credits (5) can replace a paid account's `userMongoId`.
3. **Leave Stripe untouched.** Do not rewrite customer metadata; it already holds the stable Mongo ID.
4. **Pre/post snapshot.** For every user with `stripeCustomerId != null` or `credits != 5`, record `_id, credits, purchasedCredits, subscriptionCredits, subscriptionTier, subscriptionStatus, stripeCustomerId` before and after. The diff must be empty except for `clerkId` / `legacyClerkId`.
5. **Separate test and live.** Before production uses `sk_live_…`, count users whose `stripeCustomerId` was created in test mode and decide whether to clear them. This is a separate, approved data task, not part of the auth migration.

---

## 5. Clerk production setup guide (for Phase 1B execution)

Steps are drawn from Clerk's current production deployment guide [V-docs] unless marked otherwise.

### 5.1 Create the instance
1. Clerk Dashboard → instance switcher **Development** → **Create production instance**.
2. Choose **Clone development instance settings**. **Not cloned:** SSO connections, integrations, and **Paths** [V-docs]. Re-enter paths manually: sign-in `/sign-in`, sign-up `/sign-up`, after-auth `/interview`.
3. The production instance starts with **zero users** [V-docs].
4. Alternative: the `clerk deploy` CLI wizard (Clerk changelog 2026-06-10) creates the instance and registers the domain. Either path is acceptable.

### 5.2 Domain
- Primary application domain: `www.devvlt.com`. Decide whether the apex `devvlt.com` → `www` redirect remains at Vercel [A: matches current canonical].
- Production instances work only on the configured domain and its subdomains. They **cannot** serve `*.vercel.app` preview URLs [A, consistent with Clerk docs]. This is why Preview stays on the development instance (§6).

### 5.3 DNS
- Add exactly the records shown on Dashboard → **Domains** [V-docs]. Typically [A]:
  - Frontend API CNAME (`clerk.devvlt.com`)
  - Account Portal CNAME (`accounts.devvlt.com`)
  - Email/DKIM CNAMEs (`clkmail`, `clk._domainkey`, `clk2._domainkey`)
- If DNS is on Cloudflare, set the records to **DNS only** (not proxied) [V-docs].
- Run `dig devvlt.com +short CAA`. Any output may block certificate issuance [V-docs].
- Allow up to 48 h for propagation. Then press **Deploy certificates**.
- Add a DMARC record (Clerk recommends it but cannot configure it) [V-docs].
- Do the DNS work **days before** cutover. It does not affect the live dev-key site.

### 5.4 Sign-in / sign-up configuration
- Mirror the dev settings: identifiers (email, username?), password policy, email verification method, bot protection, and allow-/block-lists [UNVERIFIED: record the current dev values].
- The password policy must accept imported bcrypt digests. The CLI dry-run reports any rejects [V-docs].

### 5.5 OAuth providers (e.g. Google)
- In development, Clerk uses shared OAuth credentials. In **production you must supply your own** [V-docs].
  1. Google Cloud console → OAuth client (Web).
  2. Authorized redirect URI = the value Clerk shows for the production instance.
  3. Consent screen published.
  4. Paste the client ID and secret into Clerk.
- Which providers are enabled in dev is **[UNVERIFIED]**. List them from the dashboard.
- **Social connections are not migrated** [V-docs]. See §7.6 for re-linking behaviour.

### 5.6 Session token claims (critical)
- Dashboard → **Sessions → Customize session token**. Paste the **identical** JSON used in development (role / userMongoId / email). Verify the claim names character for character; the code reads `role`, `userMongoId`, `email`.
- Keep the token under the cookie size limit (avoid adding large metadata).

### 5.7 Webhooks
- Create a **new** endpoint in the production instance: `https://www.devvlt.com/api/webhooks/clerk`.
  - Events: `user.created`, `user.updated`, `user.deleted`.
- It has a **new signing secret** → Vercel Production `CLERK_WEBHOOK_SECRET`.
- **Do not enable the endpoint until the hardened handler (§7.4) is deployed and the backfill has run.** Alternatively, enable it but disable delivery during import [A: confirm the Svix "disable endpoint" control].

### 5.8 Keys and middleware
- Production keys use `pk_live_…` / `sk_live_…` [V-docs].
- Add `authorizedParties: ['https://www.devvlt.com']` to `clerkMiddleware` (plus the apex if it serves pages) [V-docs]. This is a code change for Phase 1B.
- If a CSP is added later, include the Clerk Frontend API host (`clerk.devvlt.com`) [V-docs].

### 5.9 Vercel Production environment variables
Set these **only** in the Production scope:
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` = `pk_live_…`
- `CLERK_SECRET_KEY` = `sk_live_…`
- `CLERK_WEBHOOK_SECRET` = the production endpoint secret
- `NEXT_PUBLIC_CLERK_SIGN_IN_URL`, `…SIGN_UP_URL`, `…AFTER_SIGN_IN_URL`, `…AFTER_SIGN_UP_URL` (unchanged values)

`NEXT_PUBLIC_*` values are inlined at build time, so a **redeploy** is required. Changing the variables alone does nothing.

Per Clerk's guidance, keys should be added by a human in the Vercel dashboard. Never paste them into a shell or chat.

### 5.10 Preserving existing users
See §7. Clerk's supported path is the `clerk migrate` CLI with Clerk as source [V-docs].

**Consequences of new IDs (do not assume ID retention):**
- Every imported user receives a **new `user_…` ID** [V-docs].
- The old development ID is written to **`external_id`** [V-docs].
- With the CLI API export, any pre-existing `external_id` moves to `privateMetadata.clerkExternalId` [V-docs].
- Clerk suggests a claim such as `{{user.external_id || user.id}}` so apps keyed on old IDs keep working [V-docs].

For DevVlt, the old ID is only a key into `users.clerkId`, so a one-time remap is cleaner than carrying old IDs forever. `external_id` is the **join key used by the backfill**, and it stays as a permanent audit link.

---

## 6. Environment isolation matrix

Vercel could not be inspected: no `.vercel/` link and no `vercel` CLI in this environment. Values below are **targets**. The current state is **[UNVERIFIED]**; use the checklist in §6.2.

### 6.1 Target matrix

| Concern | Local development | Vercel Preview | Vercel Production |
|---|---|---|---|
| `MONGODB_URL` | Separate dev cluster **or** separate Atlas DB user + database (see note) | Same non-prod cluster as local, or a dedicated `staging` cluster. **Never** the production cluster. | Production Atlas cluster, least-privilege user |
| Database name | `interview_hub` is hard-coded → isolation must come from a **different cluster** today | Same | `interview_hub` |
| Clerk instance | Development (`pk_test_` / `sk_test_`) | **Development** instance (prod keys cannot serve `*.vercel.app`) | **Production** (`pk_live_` / `sk_live_`) |
| `CLERK_WEBHOOK_SECRET` | Dev endpoint (via tunnel) or unset | Dev instance endpoint pointing at a **stable preview/staging URL**, or unset | Production endpoint secret |
| Session token claims | Dev template | Dev template | Identical template in production |
| Stripe keys | `sk_test_` / `pk_test_` | `sk_test_` / `pk_test_` | `sk_live_` / `pk_live_` (only once billing is approved) |
| `STRIPE_WEBHOOK_SECRET` | `stripe listen` CLI secret | Test-mode endpoint secret | Live-mode endpoint secret |
| `STRIPE_PRICE_ID_*` | Test price IDs | Test price IDs | Live price IDs (test and live IDs differ) |
| `OPENAI_API_KEY` | Dev key with low hard limit | Separate key/project with low hard limit | Production key |
| AI credits | Debited from the non-prod DB only | Debited from the non-prod DB only | Real balances |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` (currently a placeholder) | Unset (code falls back to the request `origin`) or the preview URL | `https://www.devvlt.com` |
| Clerk redirect URLs | `/sign-in`, `/sign-up`, `/interview` | Same | Same |
| Indexing | n/a | `X-Robots-Tag: noindex, nofollow` via `VERCEL_ENV=preview` (`lib/seo/deploymentEnv.ts`, `next.config.ts`) [V-code] | Indexable |

**Isolation note:** Because `dbName` is hard-coded and the local `MONGODB_URL` carries no path [V-code, V-local], a URL pointing at the production cluster means production writes. This applies to anything run locally, including `npm run dev`.

Two Phase 1B options:
- (a) A separate Atlas cluster for non-prod (recommended, zero code change).
- (b) Read the DB name from an env var with a fail-safe default, plus a startup guard that refuses a production cluster host when `VERCEL_ENV !== "production"`.

### 6.2 Manual dashboard verification checklist (Vercel → Project → Settings → Environment Variables)

- [ ] For each variable, note which scopes (Production / Preview / Development) it is assigned to. Flag any **"All Environments"** assignment of `MONGODB_URL`, `CLERK_SECRET_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, or `OPENAI_API_KEY`.
- [ ] The Preview `MONGODB_URL` host ≠ the Production `MONGODB_URL` host (compare the cluster host only).
- [ ] Preview `STRIPE_SECRET_KEY` starts with `sk_test_`.
- [ ] Preview Clerk keys start with `pk_test_` / `sk_test_`.
- [ ] Production Clerk keys: currently `pk_test_` (expected per audit). After cutover, `pk_live_`.
- [ ] No `STRIPE_*` live keys present in Preview or Development scope.
- [ ] `NEXT_PUBLIC_APP_URL` in Production = `https://www.devvlt.com` (not the placeholder).
- [ ] Branch-specific Preview overrides (if any) follow the same rules.
- [ ] Deployment Protection settings for Preview (password/SSO) noted.
- [ ] Atlas → Network Access: whether `0.0.0.0/0` is allowed; which DB users exist; whether Preview uses a separate user.
- [ ] Clerk dev Dashboard → Webhooks: which URL the dev endpoint points at. If it points at **production**, dev sign-ups write to the prod DB.
- [ ] Clerk dev Dashboard → user count (dev instances can be capped at 100 users; affects rehearsal sizing) [V-docs].

---

## 7. Identity migration strategy

### 7.1 Principles
1. MongoDB `User._id` is the permanent internal identity. Never recreate User documents for existing people.
2. `User.clerkId` becomes the production ID. The development ID is preserved in a new field, `legacyClerkId`, for rollback and audit.
3. Clerk `external_id` (= old development ID) is the join key.
4. `publicMetadata` on production users is rebuilt from MongoDB plus the dev export. It is never derived from the webhook default `role:'user'`.
5. Every step is re-runnable (idempotent) and verifiable by counts.

### 7.2 Pre-migration backups
- [ ] Atlas **on-demand snapshot** of the production cluster (or `mongodump` of the `interview_hub` DB), restored once to a scratch cluster to prove it is usable.
- [ ] `users` collection export (JSON) stored encrypted. It contains PII; do not commit it.
- [ ] Clerk dev **Dashboard CSV** export (Settings → User exports). Contains password digests and TOTP secrets, so store it as a secret and delete it after the migration.
- [ ] Clerk dev **CLI JSON** export (`clerk migrate export clerk --instance dev`). Holds metadata (`publicMetadata.role`, `userMongoId`) and account state.
- [ ] A record of the dev session-token template, enabled providers, sign-in settings, and webhook configuration.
- [ ] Billing snapshot (§4.3 step 4).

### 7.3 Identity mapping

| Source | Field | Destination |
|---|---|---|
| Prod Clerk user | `external_id` (= dev ID) | match `users.clerkId` |
| Mongo `users` | `_id` | prod `publicMetadata.userMongoId` |
| Dev CLI JSON | `publicMetadata.role` (authoritative; Mongo role unreliable per D1) | prod `publicMetadata.role` |
| Prod Clerk user | `id` (new) | `users.clerkId` |
| Mongo `users` | old `clerkId` | `users.legacyClerkId` (new field) |

**Pre-flight reconciliation (read-only report):**
- Mongo users with no dev Clerk user (orphans).
- Dev Clerk users with no Mongo user (webhook failures).
- Dev users missing `publicMetadata.userMongoId` (D2), or whose `userMongoId` ≠ the Mongo `_id` found by `clerkId`.
- Duplicate emails across differing case.
- Users whose primary email is unverified.

Resolve every row before cutover.

### 7.4 Code changes required before cutover (Phase 1B, for approval)
1. **Hardened webhook:**
   - Resolve the existing user in this order: `clerkId` → `legacyClerkId`/`external_id` → verified primary email. Link the user instead of creating one.
   - On link, **write `publicMetadata` only if missing or different**, and never downgrade `role`.
   - Stop overwriting `role` on `user.updated` (D1).
   - Treat a duplicate `svix-id` as a no-op (store processed IDs with a TTL index, or rely on idempotent upserts).
2. **Backfill script** (`scripts/migration/`):
   - Dry-run by default, and requires explicit `--target` and `--apply`.
   - Pages production Clerk users and joins on `external_id`.
   - Updates Mongo (`clerkId`, `legacyClerkId`).
   - Updates Clerk `publicMetadata` (`userMongoId`, `role`).
   - Writes a CSV report.
3. **`clerkMiddleware({ authorizedParties })`.**
4. Optional hardening:
   - Fix D3 (job-prep pages → `userMongoId`).
   - Add a fallback in `getAuthorizedUser` that resolves `userMongoId` from Mongo by `clerkId` when the claim is missing. Removes the hard dependency on metadata propagation.

### 7.5 Why Dashboard CSV + metadata backfill (and not CLI-only)
- **CLI export:** keeps metadata, but **every password user must reset their password** [V-docs]. That is a high-friction, support-heavy cutover.
- **Dashboard CSV import:** keeps passwords and TOTP but **not metadata** [V-docs]. DevVlt's metadata is fully reconstructible from MongoDB plus the CLI JSON. This combination preserves both.

### 7.6 Users with Google/OAuth sign-in
- **Social connections are not migrated** [V-docs]. The imported user has their verified email but no linked Google account.
- When they "Continue with Google" on production, Clerk links the sign-in to the existing user **only if the email is verified**. Clerk does not link to an unverified address, so that case creates a separate user [V-docs].
- Verified primary emails import as verified [V-docs].

  **[A — must be proven in rehearsal]:** a Google sign-in on production links to the imported user. If it instead creates a new user, the hardened webhook (email match) still maps them to the existing Mongo `_id`, and the reconciliation report flags them.
- Users with no password (OAuth-only) are imported without a password [V-docs].

### 7.7 Session invalidation and user communication
- **All users will be signed out.** Sessions, passkeys, backup codes, profile images, and social links do not migrate [V-docs].
- Profile images re-sync from `users.photo` only if re-uploaded; Google users get their avatar back on the next Google sign-in [A].
- Communication (email or in-app banner, 3–7 days before):
  - Scheduled maintenance window.
  - You will need to sign in again.
  - Passwords are unchanged.
  - Google users: use "Continue with Google" with the same email.
  - Two-factor (TOTP) users keep their authenticator; backup codes must be regenerated.
  - Contact address for problems.

---

## 8. Rehearsal procedure (isolated; no production writes)

**Environment:**
- **Rehearsal Mongo:** a restore of the production snapshot into a separate Atlas cluster (or M0/M10 scratch cluster).
- **Rehearsal Clerk:** a *separate Clerk application*. Use its dev instance for ≤100 users, or its production instance on a staging subdomain such as `staging.devvlt.com` for full volume.
- **Stripe:** test mode only.
- **App:** a Vercel Preview (or local) build pointed at the rehearsal Mongo and Clerk. Noindex is already enforced on Preview.

**Steps:**
1. Restore the snapshot → run the §7.3 reconciliation report. Expect zero unresolved rows.
2. Create the rehearsal Clerk instance with cloned settings, an **identical session-token template**, and its own Google OAuth client.
3. Deploy the Phase 1B code (hardened webhook, backfill script) to the rehearsal app.
4. Import:
   - `clerk migrate import <dev_csv> --source clerk --instance <rehearsal> --dry-run` → fix rejects.
   - Then `--yes`. Use `--allow-partial` only with a reviewed skip list.
5. Observe whether imports fire `user.created` at the rehearsal webhook. Record the result; it resolves the **[A]** in §0.
6. Run the backfill (`--dry-run`, review the report, then `--apply`) against the rehearsal Mongo and Clerk.
7. Execute the §10 checklist with:
   - A password user.
   - A Google user.
   - A TOTP user.
   - An admin.
   - A user with purchased credits.
   - A user with a test-mode subscription.
   - A brand-new sign-up.
8. Diff the billing snapshot (pre vs post): only `clerkId` / `legacyClerkId` may differ.
9. Test undo: run `clerk migrate undo <run> --dry-run` then `--yes` in rehearsal, then run the backfill reverse mode. Confirm Mongo matches the snapshot.
10. Time each step to size the production maintenance window. Production rate limit: 100 req/s; development: 10 req/s [V-docs].

**Exit criteria:** all §10 checks pass twice from a clean restore, with zero duplicate User documents and an empty billing diff.

---

## 9. Cutover and rollback plan

### 9.1 Preconditions (all must be true)
- [ ] DNS verified and certificates deployed for production.
- [ ] Google OAuth production client configured.
- [ ] Session-token template identical.
- [ ] Phase 0 committed and deployed.
- [ ] Phase 1B code (hardened webhook, backfill, `authorizedParties`) reviewed and deployed **while still on dev keys**. It must be backward-compatible with the dev instance.
- [ ] Rehearsal passed (§8).
- [ ] User notice sent.

### 9.2 Sequence (target window ≈ 30–60 min, sized from rehearsal)
| T | Step |
|---|---|
| T-24h | Final read-only reconciliation report on production; resolve rows. |
| T-0 | Start maintenance window. Enable the **sign-up freeze**: dev instance → restrict sign-ups (e.g. waitlist/restricted mode) so no new dev users appear [A: pick the dashboard control during rehearsal]. Sign-in stays open. |
| T+0 | Atlas on-demand snapshot. Billing snapshot. |
| T+5 | Dev Dashboard CSV export + CLI JSON export. |
| T+10 | `clerk migrate import … --instance prod --dry-run`, then `--yes`. Production webhook endpoint **disabled**. |
| T+20 | Backfill `--dry-run` → review → `--apply` (Mongo `clerkId`/`legacyClerkId` + Clerk `publicMetadata`). |
| T+30 | Verify counts: prod Clerk users = dev users (minus approved skips); Mongo users with `legacyClerkId` = that count; zero Mongo users whose `clerkId` starts with a dev-only ID; billing diff empty. |
| T+35 | Enable the production webhook endpoint. Set the Vercel Production Clerk variables (`pk_live`, `sk_live`, webhook secret). **Redeploy** production. |
| T+45 | Smoke tests (§10, production-safe subset: read-only checks + one fresh test account). Confirm no `x-clerk-auth-reason: dev-browser-missing` header. |
| T+50 | End window. Keep the dev instance **intact and read-only** (do not delete) for ≥30 days. |

### 9.3 Users who register or change data during the window
- The sign-up freeze prevents new dev users.
- If the freeze is not possible: after the import, export dev users created after the snapshot timestamp, import them with `--allow-partial`, and re-run the backfill. It is idempotent.
- Profile changes made in dev during the window are lost. Keep the window short and say so in the notice.

### 9.4 Rollback

| Situation | Action |
|---|---|
| Before env-var switch | Stop. Run `clerk migrate undo <import_run> --yes` on prod (deletes only users from that run) [V-docs]. Run the backfill in reverse (`clerkId ← legacyClerkId`). Dev instance untouched. |
| After switch, within window | Vercel **Instant Rollback** to the previous deployment (built with dev keys). Revert the Production env vars. Run the reverse backfill. Users signed in on prod must sign in again on dev. |
| After window, new prod-only users exist | Do **not** undo with `--include-signed-in`. Fix forward instead: the hardened webhook and backfill handle linking. A rollback would strand prod-only sign-ups (they have no dev account), so rollback after the window is a last resort and needs a reverse export/import. |
| Data corruption | Restore from the T+0 Atlas snapshot into a new cluster, diff against live, and repair selectively. Never restore over live without approval; restoring loses post-cutover credit purchases. |

### 9.5 Webhook duplication and idempotency
- Svix retries non-2xx responses, so duplicates are normal. The handler must be idempotent (§7.4).
- Import and backfill both write metadata, which triggers `user.updated`. The hardened handler must not reset `role` or create documents on `user.updated`.
- `user.deleted` on prod (e.g. an undo) would delete Mongo users by `clerkId`. **Keep the prod webhook disabled during any undo**, or make deletion soft (mark, don't delete) in Phase 1B.

---

## 10. Verification checklist

Writes only in the rehearsal environment. In production, use only read checks plus a dedicated test account.

| # | Test | Expected | Env |
|---|---|---|---|
| 1 | Existing password user signs in | Success, same password; lands on `/interview` | Rehearsal + Prod (own account) |
| 2 | Existing TOTP user | TOTP prompt accepted with the existing authenticator | Rehearsal |
| 3 | New user registration | One new Mongo User; `publicMetadata.userMongoId` set; claim present after token refresh; 5 credits | Rehearsal; Prod with test account |
| 4 | Google OAuth – existing user | Links to the existing Clerk user / same Mongo `_id`; credits unchanged | Rehearsal |
| 5 | Google OAuth – new user | Creates exactly one user | Rehearsal |
| 6 | Clerk webhook `user.created` / `updated` / `deleted` | 200; replay of the same `svix-id` is a no-op; `updated` does not change `role` | Rehearsal |
| 7 | Profile retrieval (`/hub`) | Correct name, credits, tier | Both |
| 8 | Likes/favorites | Existing favorites highlighted; like/unlike works (`clerkId` remapped) | Rehearsal; Prod read-only view |
| 9 | AI credit balance (billing page) | Equals the pre-snapshot | Both |
| 10 | Credit deduction (job prep / interview) | Deducts the correct amount; transaction recorded against the same `userId` | Rehearsal |
| 11 | Stripe linkage | Portal opens for a user with `stripeCustomerId`; checkout creates a session whose `metadata.userId` = Mongo `_id` | Rehearsal (test mode) |
| 12 | Admin authorization | Admin reaches `/admin`; a non-admin gets 404; admin server actions return 403 for non-admins | Both |
| 13 | Logout / session renewal | Sign-out clears the session; the token refreshes after 60 s with claims intact | Both |
| 14 | Guest access | Public pages 200, locked answers redacted, no Clerk handshake redirect for crawlers (`curl -I` with a Googlebot UA) | Prod |
| 15 | Preview noindex | Preview responses carry `X-Robots-Tag: noindex, nofollow` | Preview |
| 16 | Isolation | A Preview sign-up does not appear in the production Mongo or the production Clerk instance | Preview |
| 17 | Counts | No duplicate emails in `users`; every Mongo user has a matching prod Clerk user by `clerkId` | Prod (read-only) |
| 18 | Regression suites | 130 unit + 214 SEO + Phase 0 security checks still pass | Local |

---

## 11. Public-page rendering review (no refactor performed)

### 11.1 Findings
- **Every app page is dynamic** [V-local]. The last `.next` build prerendered only 6 metadata routes (icons, manifest, robots, sitemap) and zero pages. This matches the audit's observation (`cache-control: private, no-cache, no-store`, `x-vercel-cache: MISS`).
- **Root cause in code** [V-code]:
  - `app/(root)/layout.tsx` awaits `getCurrentUserRole()` → `auth()` (reads request headers), which makes **every route under `(root)`** dynamic, including `/`, `/blog`, `/pricing`, and the legal pages.
  - The interview listing pages call `auth()` themselves to choose guest vs signed-in redaction (`redactQuestionsForViewer`); some keep `auth()` explicitly to stay request-time.
  - `<ClerkProvider>` in `app/layout.tsx` does **not** by itself force dynamic rendering in `@clerk/nextjs` v6 (opt-in via its `dynamic` prop) [A: per v6 release notes; re-verify].
  - `clerkMiddleware` runs on public routes. It adds latency but does not force dynamic rendering. With a **development** instance it also triggers the dev-browser handshake (`dev-browser-missing`), which the production instance removes.
- **The production instance alone improves crawl behaviour** (no dev handshake, production rate limits) but **does not** make pages static.

### 11.2 Safe opportunities (for a later, approved phase)
1. **Navbar role via client:** render the role-dependent navbar part with `useUser()` / `<SignedIn>`, and stop awaiting `auth()` in `app/(root)/layout.tsx`. This unblocks static/ISR for `/`, `/blog/*`, `/pricing`, `/about`, `/contact`, and the legal pages, none of which have viewer-specific content.
2. **Interview pages:**
   - Render the **guest (redacted)** variant statically/ISR.
   - Fetch signed-in extras (full answers, favorites) client-side through an authenticated server action or route.
   - **Premium-answer protection must stay server-side:** the cached HTML must only ever contain the redacted payload. The Phase 0 security check (`scripts/security/phase0-security-check.mjs`) must keep passing.
3. Keep `force-dynamic` on all authenticated surfaces (`/hub`, `/ai/*`, `/billing`, `/admin`).

### 11.3 Effects
| Area | Effect |
|---|---|
| SEO | Lower TTFB/LCP; cacheable HTML for crawlers; no auth handshake on crawl. |
| Caching | Public pages gain `s-maxage` + SWR. Risk: caching any personalised fragment would leak it. Mitigate by never calling `auth()` in a cached tree. |
| Premium protection | Unchanged if only the guest variant is cached. **High risk** if a signed-in render is ever cached. Requires dedicated tests before rollout. |

---

## 12. Risks requiring approval

| # | Risk / decision | Recommendation | Severity |
|---|---|---|---|
| R1 | All users are signed out; passkeys, backup codes, and social links are not migrated | Accept; communicate in advance | Medium |
| R2 | Webhook may create duplicate users or overwrite `userMongoId` during import | Approve the hardened webhook (§7.4) **before** cutover | **High** |
| R3 | Admin access depends on dashboard-only claims and metadata | Copy the session template; backfill `role` from the dev CLI export | **High** |
| R4 | Non-prod environments may write to the production DB (hard-coded `dbName`) | Separate Atlas cluster for Local/Preview; optional env guard | **High** |
| R5 | Test-mode `stripeCustomerId`s possibly stored on production users | Read-only count, then a separate cleanup decision before going live with Stripe | Medium |
| R6 | Stripe webhook route blocked; paid events never processed | Separate billing task (Phase 0 note); not part of the Clerk cutover | High (billing) |
| R7 | OAuth auto-linking to imported users | Prove in rehearsal; email-match fallback in the webhook | Medium |
| R8 | Whether `clerk migrate import` fires `user.created` webhooks is undocumented | Keep the prod webhook disabled during import; observe in rehearsal | Medium |
| R9 | Dev instance user cap (100 for new dev instances) may limit rehearsal | Rehearse on a staging-domain production instance, or in batches with undo | Low |
| R10 | Password digests and TOTP secrets in the CSV export | Treat as a secret; encrypted storage; delete after completion | **High** (security) |
| R11 | Job-prep sub-pages already broken (D3) | Fix in Phase 1B (small, low-risk) | Medium |
| R12 | Public-page static rendering refactor | Defer to a separate phase with security tests | — |
| R13 | Rollback after new prod-only sign-ups is lossy | Fix forward after the window; keep the dev instance for 30 days | Medium |

### Open items to confirm (manual)
1. Exact dev session-token template JSON.
2. Enabled sign-in methods and OAuth providers in dev.
3. Dev instance user count and where the dev webhook points.
4. Vercel env-var scopes (§6.2).
5. Whether production Stripe uses live keys and whether any live customers or subscriptions exist.
6. Read-only counts: users, users with `stripeCustomerId`, users with non-default credits, admins.

---

## 13. Sources (Clerk documentation, fetched 2026-12-02)
- Deploy your Clerk app to production — https://clerk.com/docs/guides/development/deployment/production.md
- Import and export users — https://clerk.com/docs/deployments/import-and-export-users
- Exporting users — https://clerk.com/docs/deployments/exporting-users
- Migrate Clerk to Clerk — https://clerk.com/docs/guides/development/migrating/clerk-to-clerk.md
- How the CLI migrates users — https://clerk.com/docs/guides/development/migrating/how-the-cli-migrates-users.md
- Plan your migration (external_id, session claims) — https://clerk.com/docs/guides/development/migrating/plan-your-migration.md
- `clerk deploy` changelog — https://clerk.com/changelog/2026-06-10-clerk-deploy
