import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { getRoleQuestionStats, type RoleQuestionStats } from "@/lib/data/seo-fetchers";
import { buildRoleCatalog } from "@/lib/interview/roleCatalog";
import type { RoleCatalogEntry } from "@/lib/interview/roleSearch";
import { CTA, Container, SectionHeading } from "./primitives";
import RoleCardGrid from "./RoleCardGrid";

/** Cards visible before "Show all roles" (two rows on desktop). */
const INITIAL_VISIBLE = 8;

/**
 * Homepage role cards.
 *
 * Roles, copy, icons and order come from the shared registry
 * (constants/roleCategories.ts). Availability is NOT a static flag: it uses
 * the same live counts and rule as /interview/by-profession
 * (buildRoleCatalog: a role is available when `professionquestions` has at
 * least one question with its exact dbCategory). Counts are one grouped
 * aggregate held in the Next data cache (see getRoleQuestionStats).
 */
export default async function RoleExplorer() {
  let stats: RoleQuestionStats = {};
  try {
    stats = await getRoleQuestionStats();
  } catch (error) {
    // Errors are not cached; the next request retries. Until then every role
    // degrades to "coming soon" rather than linking to a page we can't vouch for.
    console.error("RoleExplorer: failed to load role question stats", error);
  }

  // Registered roles only (proposed roles have no route). Available roles
  // first so they're always in the initial view; registry order within each.
  const roles = buildRoleCatalog(stats).filter((r) => !r.proposed);
  const available = roles.filter((r) => r.status === "available");
  const ordered = [...available, ...roles.filter((r) => r.status !== "available")];
  const availableCount = available.length;
  // Never hide an available role behind the toggle: round up to full desktop rows.
  const initialCount = Math.max(INITIAL_VISIBLE, Math.ceil(availableCount / 4) * 4);

  return (
    <section aria-labelledby="roles-heading" className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="roles-heading"
            eyebrow="Role-based preparation"
            title="Prepare for the role you want"
            description="Interview question sets organized around real job titles, so you can focus on what that role is likely to be asked."
          />
          <div data-reveal className="shrink-0">
            <CTA href="/interview/by-profession" variant="secondary">
              Browse all roles
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </CTA>
          </div>
        </div>

        <div data-reveal>
          <RoleCardGrid
            initialCount={initialCount}
            cards={ordered.map((role) => ({ key: role.id, node: <RoleCard role={role} /> }))}
          />
        </div>
      </Container>
    </section>
  );
}

const cardBase =
  "flex h-full flex-col rounded-3xl border p-6 transition-[transform,border-color,box-shadow] duration-300 ease-out";

function RoleCard({ role }: { role: RoleCatalogEntry }) {
  const available = role.status === "available" && role.href !== null;

  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-100 dark:bg-white/5 ${
            available ? "transition-transform duration-300 group-hover:scale-105" : ""
          }`}
        >
          {role.icon && (
            <Image
              src={role.icon}
              alt=""
              width={32}
              height={32}
              aria-hidden
              className={`h-8 w-8 ${available ? "" : "opacity-70 grayscale dark:opacity-85 dark:grayscale-0"}`}
            />
          )}
        </span>
        {available ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Available
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:bg-white/5 dark:text-slate-300">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-slate-400" />
            Coming soon
          </span>
        )}
      </div>

      <h3 className="mt-6 text-lg font-bold tracking-tight text-foreground">
        {role.name}
        {available && <span className="sr-only"> interview questions</span>}
      </h3>
      {available && (
        <p className="mt-1 text-xs font-medium text-muted-foreground">
          {role.questionCount} {role.questionCount === 1 ? "question" : "questions"}
        </p>
      )}
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{role.tagline}</p>

      {available ? (
        <span className="mt-6 inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-teal-700 dark:text-teal-300">
          Practice questions
          <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      ) : (
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
          <Clock aria-hidden className="h-4 w-4" />
          Questions coming soon
        </span>
      )}
    </>
  );

  if (available) {
    return (
      <Link
        href={role.href!}
        className={`group ${cardBase} border-border bg-card hover:-translate-y-1 hover:border-teal-600/40 hover:shadow-[0_24px_60px_-30px_rgba(11,23,42,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background`}
      >
        {body}
      </Link>
    );
  }

  // Not a link: no page with questions to send people to yet.
  return <div className={`${cardBase} border-dashed border-border bg-card/60`}>{body}</div>;
}
