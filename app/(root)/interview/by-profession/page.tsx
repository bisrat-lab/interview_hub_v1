import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, Plus } from "lucide-react";
import { getRoleQuestionStats } from "@/lib/data/seo-fetchers";
import {
  buildRoleCatalog,
  findRoleGroup,
  groupRoleCatalog,
  summarizeRoleCatalog,
  type CareerCategory,
} from "@/lib/interview/roleCatalog";
import type { RoleCatalogEntry } from "@/lib/interview/roleSearch";
import { generateBreadcrumbSchema, generateJSONLD } from "@/lib/seo/structured-data";
import { absoluteUrl, DEFAULT_OG_IMAGE } from "@/lib/seo/site";
import { cn } from "@/lib/utils";
import {
  BROWSE_PATH,
  BackToCategories,
  CategoryGrid,
  OtherCategories,
  RoleGrid,
} from "./_components/CareerPaths";
import { CAREER_ICONS } from "./_components/careerIcons";

/*
 * Rendering: the view depends on `?category=`, so this page renders per
 * request. That costs no extra database reads: getRoleQuestionStats() is a
 * single aggregate kept in the Next data cache for an hour (unstable_cache).
 */

type SearchParams = Promise<{ category?: string | string[] }>;

const PAGE_URL = absoluteUrl(BROWSE_PATH);
const TITLE = "Role-Based Interview Questions";
const DESCRIPTION =
  "Explore interview questions by career path: web and software, cloud and DevOps, data and AI, security and QA, enterprise integration, and design. Pick a role and practice realistic technical interview questions.";

const BASE_METADATA: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    "role-based interview questions, career path interview prep, developer job interview, frontend interview, data scientist interview, devops interview",
  openGraph: {
    title: `${TITLE} - DevVlt`,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: DEFAULT_OG_IMAGE,
  },
  // Category views are a UI state of this page, not separate pages: they all
  // canonicalize here so no thin duplicates get indexed.
  alternates: { canonical: PAGE_URL },
  robots: "index, follow",
};

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const group = findRoleGroup((await searchParams).category);
  if (!group) return BASE_METADATA;
  // Distinct tab title (also what the route announcer reads after navigation).
  return { ...BASE_METADATA, title: `${group.name} Interview Questions` };
}

const BREADCRUMBS = [
  { name: "Home", url: absoluteUrl("/") },
  { name: "Interview", url: absoluteUrl("/interview") },
  { name: "By Profession", url: PAGE_URL },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default async function ByProfessionPage({ searchParams }: { searchParams: SearchParams }) {
  const [params, stats] = await Promise.all([searchParams, getRoleQuestionStats()]);
  const catalog = buildRoleCatalog(stats);
  const categories = groupRoleCatalog(catalog);
  const activeGroup = findRoleGroup(params.category);
  const active = activeGroup ? categories.find((c) => c.id === activeGroup.id) : undefined;

  return (
    <div className="min-h-screen bg-background">
      {/* Same breadcrumb schema for every view: category views are not separate pages. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={generateJSONLD(generateBreadcrumbSchema(BREADCRUMBS))} />

      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="absolute inset-0 code-pattern opacity-30" />
        <div aria-hidden="true" className="absolute inset-0 noise-overlay" />
        <div
          aria-hidden="true"
          className="absolute -top-16 right-0 h-72 w-72 rounded-full gradient-primary opacity-15 blur-3xl sm:right-10 sm:h-96 sm:w-96"
        />

        <div className="container relative z-10 mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-12 lg:px-8">
          <Breadcrumbs categoryName={active?.name} />
          {active ? <CategoryHeader category={active} /> : <BrowseHeader catalog={catalog} />}
        </div>
      </section>

      <div className="container mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-12 lg:px-8">
        {active ? (
          <section aria-labelledby="roles-heading">
            <h2 id="roles-heading" className="sr-only">
              {active.name} roles
            </h2>
            <RoleGrid roles={active.roles} />
            <OtherCategories categories={categories} currentId={active.id} />
          </section>
        ) : (
          <section aria-labelledby="paths-heading">
            <h2 id="paths-heading" className="sr-only">
              Career paths
            </h2>
            <CategoryGrid categories={categories} />
          </section>
        )}
      </div>
    </div>
  );
}

function Breadcrumbs({ categoryName }: { categoryName?: string }) {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Interview", href: "/interview" },
    { name: "By Profession", href: categoryName ? BROWSE_PATH : null },
    ...(categoryName ? [{ name: categoryName, href: null }] : []),
  ];
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {crumbs.map((c) =>
          c.href ? (
            <li key={c.name} className="inline-flex items-center gap-1.5">
              <Link
                href={c.href}
                className={cn("rounded-sm transition-colors duration-200 hover:text-teal-700 dark:hover:text-teal-300", focusRing)}
              >
                {c.name}
              </Link>
              <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
            </li>
          ) : (
            <li key={c.name} aria-current="page" className="font-medium text-foreground">
              {c.name}
            </li>
          )
        )}
      </ol>
    </nav>
  );
}

function BrowseHeader({ catalog }: { catalog: RoleCatalogEntry[] }) {
  const { availableRoles, totalQuestions } = summarizeRoleCatalog(catalog);
  return (
    <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Explore Interview Questions by <span className="gradient-text">Career Path</span>
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
          Choose your career path, discover relevant roles, and prepare with realistic technical interview
          questions.
        </p>
        {totalQuestions > 0 && (
          <p className="mt-4 text-sm text-muted-foreground">
            <span className="font-semibold tabular-nums text-foreground">{totalQuestions.toLocaleString("en-US")}</span>{" "}
            questions across{" "}
            <span className="font-semibold tabular-nums text-foreground">{availableRoles}</span>{" "}
            {availableRoles === 1 ? "role" : "roles"}, with more on the way.
          </p>
        )}
      </div>

      <Link
        href="/interview/by-profession/new"
        className={cn(
          "inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border-2 border-border bg-background/80 px-5 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-muted lg:self-auto",
          focusRing
        )}
      >
        <Plus aria-hidden="true" className="h-4 w-4" />
        Share a question
      </Link>
    </div>
  );
}

function CategoryHeader({ category }: { category: CareerCategory }) {
  const Icon = CAREER_ICONS[category.glyph];
  const summary =
    category.availableRoles > 0
      ? `${category.roles.length} roles · ${category.availableRoles} ready to practice · ${category.totalQuestions.toLocaleString("en-US")} questions`
      : `${category.roles.length} roles · questions coming soon`;
  return (
    <div className="mt-6">
      <BackToCategories />
      <div className="mt-6 flex items-start gap-4">
        <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl gradient-primary text-white shadow-md shadow-teal-500/20 sm:flex">
          <Icon aria-hidden="true" className="h-7 w-7" />
        </span>
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{category.name}</h1>
          <p className="mt-3 text-base leading-7 text-muted-foreground">{category.description}</p>
          <p className="mt-3 text-sm text-muted-foreground">{summary}</p>
        </div>
      </div>
    </div>
  );
}
