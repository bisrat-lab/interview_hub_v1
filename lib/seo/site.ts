/**
 * Canonical origin for every absolute URL the site emits (canonicals, og:url,
 * sitemap <loc>, robots Sitemap:, JSON-LD). The apex domain 308-redirects to
 * www, so www is the only host that serves 200 and must be the canonical one.
 *
 * Deliberately a constant, not an env var: a mis-set env value would silently
 * point every canonical at the wrong host.
 *
 * Dependency-free, safe to import from client components.
 */
export const SITE_URL = "https://www.devvlt.com";

/** Absolute URL on the canonical host. `path` must start with "/". */
export function absoluteUrl(path: string = "/"): string {
  if (path === "/" || path === "") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Only og-default.jpg and og-blog-list.jpg exist in public/images; other
 * og-*.jpg paths that pages referenced returned 404.
 */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-default.jpg`;

/** Interview categories are lowercase, hyphenated ("Data Analytics" -> "data-analytics"). */
export function toCategorySlug(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}
