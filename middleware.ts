import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";

const isPublicRoute = createRouteMatcher([
  "/",
  "/sitemap.xml",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api(.*)",
  "/about",
  "/blog(.*)",
  "/privacy-policy",
  "/terms-conditions",
  "/disclaimer",
  "/contact",
  "/interview(.*)"
]);

const isAdminRoute = createRouteMatcher(["/admin(.*)"]);
const isProtectedInterviewRoute = createRouteMatcher([
  "/interview/by-profession/new",
  "/interview/language-specific/new"
]);

//  export default clerkMiddleware()
export default clerkMiddleware(async (auth, req) => {
  // Protect admin routes
  if (isAdminRoute(req)) {
    const user = await auth.protect();
    // Check if the user is an admin using publicMetadata
    if (user.sessionClaims.role !== "admin") {
      return notFound(); // Return 404 for non-admin users
    }
  }

  // Protect interview /new routes (require authentication for posting questions)
  if (isProtectedInterviewRoute(req)) {
    await auth.protect();
  }

  // Protect all other routes (require authentication)
  if (!isPublicRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
