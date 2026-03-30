import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import { NextResponse } from "next/server";

// ✅ Minimal & safe bot detection (avoid over-blocking)
function isSearchBot(userAgent: string): boolean {
  const ua = userAgent.toLowerCase();
  return (
    ua.includes("googlebot") ||
    ua.includes("bingbot") ||
    ua.includes("duckduckbot") ||
    ua.includes("slurp")
  );
}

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
]);

// ✅ Admin routes
const isAdminRoute = createRouteMatcher(["/admin(.*)"]);

// ✅ Protected "create" routes
const isProtectedInterviewRoute = createRouteMatcher([
  "/interview/by-profession/new",
  "/interview/language-specific/new",
]);

export default clerkMiddleware(async (auth, req) => {
  const userAgent = req.headers.get("user-agent") || "";

  // ✅ CRITICAL: Allow search engines to crawl freely
  if (isSearchBot(userAgent)) {
    return NextResponse.next();
  }

  // ✅ Admin protection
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