import Link from "next/link";
import { capitalize } from "@/lib/seo/categories";

export interface CategoryLevelLink {
  /** Level URL segment, e.g. "medium". */
  level: string;
  /** Self-canonical level page, e.g. /interview/language-specific/javascript/medium. */
  href: string;
  /** Questions at this level. */
  count: number;
  /** Approved quick answers a guest can read on that page (0 for signed-in users or no scope). */
  freeQuickAnswers: number;
}

/**
 * "Browse by level" links on a category hub (SEO Phase 2C-1).
 *
 * The level pages are the canonical, server-rendered home of a category's
 * approved quick-answer previews, so the hub links to them instead of widening
 * its own first-load window. Server component; renders plain links only.
 */
export default function CategoryLevelLinks({ categoryName, links }: { categoryName: string; links: CategoryLevelLink[] }) {
  const visible = links.filter((link) => link.count > 0);
  if (visible.length === 0) return null;

  return (
    <nav aria-label={`${categoryName} questions by level`} className="mb-8">
      <h2 className="text-sm font-medium text-muted-foreground text-center mb-3">Browse by level</h2>
      <ul className="flex flex-wrap justify-center gap-3">
        {visible.map((link) => {
          const label = capitalize(link.level);
          return (
            <li key={link.level}>
              <Link
                href={link.href}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-border/60 px-5 py-2 text-sm font-medium text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>
                  {label} {categoryName} questions
                </span>
                <span className="text-xs text-muted-foreground">({link.count})</span>
                {link.freeQuickAnswers > 0 && (
                  <span className="whitespace-nowrap rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                    {link.freeQuickAnswers} free quick answers
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
