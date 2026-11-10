# Security: devvlt.com (found during the SEO audit)

These are not SEO ranking factors, but they came up during the audit and outrank everything else in the action plan. The findings come from reading the code in this repo on 2026-11-04. I did not run any exploit against the live site, apart from the technical agent's read-only GET that confirmed `/admin` returns 200 for a spoofed Googlebot user agent.

## Critical: The user-agent bypass in middleware skips all auth
[middleware.ts:50-53](../../middleware.ts#L50-L53)

```ts
if (isSearchBot(userAgent)) {
  return NextResponse.next();   // runs before admin and protected-route checks
}
```

Anyone can send `User-Agent: Googlebot`. That skips the `/admin` role check and `auth.protect()` for `/api/*`, `/hub`, `/profile`, `/billing` and `/ai`. The technical agent confirmed that `/admin` and `/hub` return 200 with a spoofed UA. `app/admin/layout.tsx` has no auth check of its own, so the middleware is the only guard.

There's also no SEO reason for the bypass. Every public route is already in `isPublicRoute`, Clerk doesn't block bots on public routes, and the other routes are disallowed in robots.txt anyway.

**Fix:** delete the `isSearchBot` early return. Also add a server-side check to `app/admin/layout.tsx`:

```ts
const { role } = await getCurrentUserRole();
if (role !== "admin") notFound();
```

## Critical: Admin server actions have no authorization
- `lib/admin/actions/interview.ts`: `createInterview`
- `lib/admin/actions/profession.ts`: `createProfessionInterview`
- `lib/admin/actions/userPost.ts`: `deleteUserPost`, `updateStatus`

Next.js server actions are public POST endpoints. They can be invoked from any route by action ID, so middleware on `/admin` does **not** protect them. None of these four functions checks the caller's role, which means any visitor who obtains the action ID could create questions, delete user posts or approve/reject submissions. The action IDs can be found in the client JS bundles.

**Fix:** add a guard at the top of each action:

```ts
async function requireAdmin() {
  const { role } = await getCurrentUserRole();
  if (role !== "admin") throw new Error("Unauthorized");
}
```

`lib/admin/actions/blog.ts` already references auth. Check that it enforces the admin role, not just sign-in.

## High: Interview reports can be read without an ownership check (IDOR)
`lib/ai/reportGenerator.ts`: `getReportBySessionId` is a `"use server"` export and also backs `GET /api/interview/report/[id]`. It runs `InterviewReport.findOne({ sessionId })` without checking that the report belongs to the caller. Any signed-in user, or anyone at all via the UA bypass, can read another user's report if they know or guess the session ID. MongoDB ObjectIds are partly predictable.

`generateFinalReport` is also an exported server action with no auth. Because it calls OpenAI, it could be used to run up costs.

`lib/ai/interviewSimulation.ts` does this correctly: it compares `session.userId` with `userMongoId`. Apply the same check in `reportGenerator.ts`.

**Fix:** in `getReportBySessionId` and `generateFinalReport`, fetch `userMongoId` via `getCurrentUserRole()` and require `report.userId.toString() === userMongoId`.

## Medium: The Clerk development instance is in production
Production traffic uses `intense-imp-38.clerk.accounts.dev`. Development instances have strict rate limits, show a dev badge, use the dev-browser handshake (an extra 307 for every cookieless visitor) and aren't meant for production. Create a production instance (`pk_live_` / `sk_live_`) on a custom domain such as `clerk.devvlt.com`.

## Medium: Security headers are missing
Only HSTS is set. Add CSP, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY` (or CSP `frame-ancestors`) and `Permissions-Policy` through `headers()` in `next.config.ts`.
