/**
 * Builds a link to the configured Clerk sign-in page that returns the visitor
 * to `returnTo` after authentication (via Clerk's `redirect_url` param).
 *
 * Only same-site relative paths are forwarded, so the param can never be used
 * as an open redirect; anything else falls back to the plain sign-in URL and
 * Clerk's configured fallback redirect.
 */
export const SIGN_IN_URL = process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL || "/sign-in";
/** Clerk sign-up page; accepts the same `redirect_url` param (pass it as buildSignInHref's second argument). */
export const SIGN_UP_URL = process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL || "/sign-up";

export function isSafeInternalPath(path: string | null | undefined): path is string {
  if (!path || typeof path !== "string") return false;
  // Must be root-relative; reject protocol-relative ("//evil.com") and
  // backslash variants ("/\evil.com") that some browsers normalise to "//".
  if (!path.startsWith("/") || path.startsWith("//") || path.startsWith("/\\")) return false;
  // No control characters (e.g. tab/newline tricks).
  if (/[\u0000-\u001f\u007f]/.test(path)) return false;
  return true;
}

export function buildSignInHref(returnTo?: string | null, signInUrl: string = SIGN_IN_URL): string {
  if (!isSafeInternalPath(returnTo)) return signInUrl;
  // Don't loop back onto the auth pages themselves.
  if (returnTo === signInUrl || returnTo.startsWith(`${signInUrl}/`) || returnTo.startsWith(`${signInUrl}?`)) {
    return signInUrl;
  }
  const separator = signInUrl.includes("?") ? "&" : "?";
  return `${signInUrl}${separator}redirect_url=${encodeURIComponent(returnTo)}`;
}
