/**
 * Two-level career browser for /interview/by-profession.
 *
 * Server components only: navigation between levels is plain links to
 * `?category=<id>`, so views are bookmarkable, browser Back works, and no
 * client JavaScript is shipped for this page beyond Next's <Link>.
 */
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CareerCategory } from "@/lib/interview/roleCatalog";
import type { RoleCatalogEntry } from "@/lib/interview/roleSearch";
import { CAREER_ICONS } from "./careerIcons";

export const BROWSE_PATH = "/interview/by-profession";
export const categoryHref = (id: string) => `${BROWSE_PATH}?category=${encodeURIComponent(id)}`;

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Stretches a heading link over its whole card (`relative` parent). */
const stretchedLink = "after:absolute after:inset-0 after:rounded-[inherit] after:content-['']";

const plural = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;

/* ------------------------------------------------------------------ */
/* Level 1: career categories                                          */
/* ------------------------------------------------------------------ */

export function CategoryGrid({ categories }: { categories: CareerCategory[] }) {
  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {categories.map((c) => (
        <li key={c.id} className="flex">
          <CategoryCard category={c} />
        </li>
      ))}
    </ul>
  );
}

function CategoryCard({ category }: { category: CareerCategory }) {
  const Icon = CAREER_ICONS[category.glyph];
  const readiness =
    category.availableRoles > 0 ? `${category.availableRoles} ready to practice` : "Coming soon";

  return (
    <article
      className={cn(
        "group relative isolate flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm",
        "transition-[border-color,box-shadow,transform] duration-300 motion-safe:hover:-translate-y-0.5",
        "hover:border-teal-500/50 hover:shadow-lg focus-within:border-teal-500/60 dark:hover:border-teal-400/40"
      )}
    >
      {/* Decorative: soft corner wash + oversized watermark icon make each category distinct. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 -z-10 h-44 w-44 rounded-full bg-gradient-to-br from-emerald-400/15 via-teal-400/10 to-transparent blur-2xl dark:from-emerald-400/10"
      />
      <Icon
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute -bottom-6 -right-6 -z-10 h-32 w-32 text-teal-600/[0.06] dark:text-teal-300/[0.06]"
      />

      <span className="flex h-12 w-12 items-center justify-center rounded-xl gradient-primary text-white shadow-md shadow-teal-500/20">
        <Icon aria-hidden="true" className="h-6 w-6" />
      </span>

      <h2 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
        <Link href={categoryHref(category.id)} className={cn("rounded-sm", stretchedLink, focusRing)}>
          {category.name}
        </Link>
      </h2>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{category.description}</p>

      <div className="mt-6 flex items-center justify-between gap-3 text-sm">
        <p className="text-muted-foreground">
          <span className="font-medium text-foreground">{plural(category.roles.length, "role")}</span>
          <span aria-hidden="true"> · </span>
          <span className="sr-only">, </span>
          {readiness}
        </p>
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-teal-700 dark:text-teal-300"
        >
          Explore roles
          <ArrowRight className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Level 2: roles within one category                                  */
/* ------------------------------------------------------------------ */

export function BackToCategories() {
  return (
    <Link
      href={BROWSE_PATH}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background/80 px-4 text-sm font-medium text-foreground",
        "transition-colors duration-200 hover:border-teal-500/50 hover:bg-teal-500/5",
        focusRing
      )}
    >
      <ArrowLeft aria-hidden="true" className="h-4 w-4" />
      Back to categories
    </Link>
  );
}

export function RoleGrid({ roles }: { roles: RoleCatalogEntry[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {roles.map((role) => (
        <li key={role.id} className="flex">
          <RoleCard role={role} />
        </li>
      ))}
    </ul>
  );
}

function RoleCard({ role }: { role: RoleCatalogEntry }) {
  const Icon = CAREER_ICONS[role.glyph];
  const available = role.status === "available" && role.href !== null;

  return (
    <article
      className={cn(
        "group relative flex w-full flex-col rounded-xl border p-4 sm:p-5",
        available
          ? "border-border bg-card shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-teal-500/50 hover:shadow-md focus-within:border-teal-500/60 dark:hover:border-teal-400/40"
          : "border-dashed border-border bg-muted/30"
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
            available
              ? "bg-teal-500/10 text-teal-700 dark:bg-teal-400/10 dark:text-teal-300"
              : "bg-muted text-muted-foreground"
          )}
        >
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold leading-snug text-foreground">
            {available ? (
              <Link href={role.href!} className={cn("rounded-sm", stretchedLink, focusRing)}>
                {role.name}
                <span className="sr-only"> interview questions</span>
              </Link>
            ) : (
              role.name
            )}
          </h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{role.tagline}</p>
        </div>
      </div>

      <div className="mt-4 flex min-h-6 items-center justify-between gap-3 pl-[3.25rem] text-sm">
        {available ? (
          <>
            <span className="tabular-nums text-muted-foreground">{plural(role.questionCount, "question")}</span>
            <span
              aria-hidden="true"
              className="inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-300"
            >
              Start practicing
              <ArrowRight className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
            </span>
          </>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            <Clock aria-hidden="true" className="h-3.5 w-3.5" />
            Coming soon
          </span>
        )}
      </div>
    </article>
  );
}

/** Compact links to the other categories, shown under a role grid. */
export function OtherCategories({ categories, currentId }: { categories: CareerCategory[]; currentId: string }) {
  const others = categories.filter((c) => c.id !== currentId);
  return (
    <nav aria-labelledby="other-paths" className="mt-12 border-t border-border pt-8">
      <h2 id="other-paths" className="text-sm font-semibold text-foreground">
        Explore other career paths
      </h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {others.map((c) => {
          const Icon = CAREER_ICONS[c.glyph];
          return (
            <li key={c.id}>
              <Link
                href={categoryHref(c.id)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground",
                  "transition-colors duration-200 hover:border-teal-500/50 hover:bg-teal-500/5",
                  focusRing
                )}
              >
                <Icon aria-hidden="true" className="h-4 w-4 text-teal-700 dark:text-teal-300" />
                {c.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
