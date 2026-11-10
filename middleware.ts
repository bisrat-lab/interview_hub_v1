import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import { NextResponse, type NextRequest } from "next/server";

// NOTE: Authorization must never depend on the User-Agent header (it is
// trivially spoofable). Search engines need no special treatment: every
// indexable page is listed in `isPublicRoute`, and private routes are
// disallowed in robots.txt.

// ✅ Public routes (accessible without auth)
const isPublicRoute = createRouteMatcher([
  "/",
  "/sitemap.xml",
  "/robots.txt",
  "/rss.xml",
  "/manifest.webmanifest",

  "/sign-in(.*)",
  "/sign-up(.*)",

  "/about",
  "/blog(.*)",
  "/pricing",
  "/contact",
  "/privacy-policy",
  "/terms-conditions",
  "/disclaimer",

  "/interview(.*)", // browsing pages only
  "/code-challenge",

  // Third-party webhook: Clerk has no session. The handler authenticates the
  // request by verifying its Svix signature before doing any work.
  // NOTE: /api/stripe/webhook is intentionally NOT public yet. Its subscription
  // handlers are incompatible with the pinned Stripe API version and must be
  // fixed and tested in Stripe test mode before the route is opened.
  "/api/webhooks/clerk",
]);

// ✅ Admin routes
const isAdminRoute = createRouteMatcher(["/admin(.*)"]);

// ✅ Protected "create" routes
const isProtectedInterviewRoute = createRouteMatcher([
  "/interview/by-profession/new",
  "/interview/language-specific/new",
]);

// Server Action invocations are POSTs carrying a `Next-Action` header.
function isServerActionRequest(req: NextRequest): boolean {
  return req.method === "POST" && req.headers.has("next-action");
}

export default clerkMiddleware(async (auth, req) => {
  const requiresAdmin = isAdminRoute(req);
  const requiresAuth = requiresAdmin || isProtectedInterviewRoute(req) || !isPublicRoute(req);

  // Unauthorized Server Action calls on protected routes are rejected with a
  // plain 401/403. auth.protect()/notFound() would rewrite them to /404, where
  // Next.js tries to forward the action to its owning route and leaves the
  // request hanging. Authorized calls continue normally, and every privileged
  // action still re-checks authorization itself (lib/auth/guards.ts).
  if (requiresAuth && isServerActionRequest(req)) {
    const { userId, sessionClaims } = await auth();
    if (!userId) {
      return new NextResponse(null, { status: 401 });
    }
    if (requiresAdmin && sessionClaims?.role !== "admin") {
      return new NextResponse(null, { status: 403 });
    }
    return NextResponse.next();
  }

  // ✅ Admin protection (defence in depth: app/admin/layout.tsx and every
  // admin server action re-check the role server-side)
  if (isAdminRoute(req)) {
    const user = await auth.protect();

    if (user.sessionClaims?.role !== "admin") {
      return notFound();
    }
  }

  // ✅ Protect content creation routes
  if (isProtectedInterviewRoute(req)) {
    await auth.protect();
  }

  // ✅ Protect all non-public routes
  if (!isPublicRoute(req)) {
    await auth.protect();
  }

  return NextResponse.next();
});

// ✅ Matcher config (optimized)
export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};