import Link from "next/link";
import { Briefcase, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  EXPERIENCE_LEVELS,
  QUESTION_TYPES,
  categoryPath,
  filterLabel,
} from "@/lib/seo/categories";

export interface RoleQuickLink {
  label: string;
  href: string;
  active?: boolean;
}

interface RolePageHeaderProps {
  /** Same items as the BreadcrumbList JSON-LD (lib/seo/internal-links.ts). */
  breadcrumbs: Array<{ name: string; url: string }>;
  eyebrow: string;
  title: string;
  description: string;
  /** Count shown next to the eyebrow; omitted when unknown. */
  questionCount?: number;
  /** Links to the existing seniority / question-type pages for this role. */
  quickLinks?: Array<{ heading: string; links: RoleQuickLink[] }>;
}

/** Seniority and question-type links for a role, using the existing filter routes. */
export function buildRoleQuickLinks(roleSlug: string, activeFilter?: string) {
  const toLink = (filter: string): RoleQuickLink => ({
    label: filterLabel("profession", filter),
    href: categoryPath("profession", roleSlug, filter),
    active: filter === activeFilter,
  });
  return [
    { heading: "Seniority", links: EXPERIENCE_LEVELS.map(toLink) },
    { heading: "Question type", links: QUESTION_TYPES.map(toLink) },
  ];
}

function toPath(url: string): string {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

/** Server-rendered header for role-based question pages. */
export default function RolePageHeader({
  breadcrumbs,
  eyebrow,
  title,
  description,
  questionCount,
  quickLinks = [],
}: RolePageHeaderProps) {
  return (
    <header className="mb-8">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted-foreground">
          {breadcrumbs.map((item, i) => {
            const isLast = i === breadcrumbs.length - 1;
            return (
              <li key={item.url} className="inline-flex items-center gap-1.5">
                {isLast ? (
                  <span aria-current="page" className="font-medium text-foreground">
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link
                      href={toPath(item.url)}
                      className="rounded-sm transition-colors duration-200 hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {item.name}
                    </Link>
                    <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
          <Briefcase aria-hidden="true" className="h-3.5 w-3.5" />
          {eyebrow}
        </span>
        {typeof questionCount === "number" && questionCount > 0 && (
          <span className="inline-flex items-center rounded-full border border-border/70 px-3 py-1 text-xs font-medium text-muted-foreground tabular-nums">
            {questionCount} {questionCount === 1 ? "question" : "questions"}
          </span>
        )}
      </div>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground md:text-lg">{description}</p>

      {quickLinks.length > 0 && (
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
          {quickLinks.map((group) => (
            <div key={group.heading} className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                {group.heading}
              </span>
              {group.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={link.active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-9 items-center rounded-full border px-3.5 text-sm font-medium transition-colors duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    link.active
                      ? "border-secondary/50 bg-secondary/10 text-foreground"
                      : "border-border text-muted-foreground hover:border-secondary/50 hover:bg-secondary/5 hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
