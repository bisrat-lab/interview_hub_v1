import Image from "next/image";
import Link from "next/link";
import { toCategorySlug } from "@/lib/seo/site";
import { ArrowRight, Clock } from "lucide-react";
import { professions } from "@/constants";
import { CTA, Container, SectionHeading, delay } from "./primitives";

/**
 * Availability uses the static `launched` flag in constants/roleCategories.ts: a launched role is live,
 * everything else is "Coming soon" and is NOT presented as a clickable set.
 */
export default function RoleExplorer() {
  const available = professions.filter((p) => p.launched);
  const upcoming = professions.filter((p) => !p.launched);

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

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {available.map((role, i) => (
            <li key={role.category} data-reveal style={delay(i * 70)}>
              <Link
                href={`/interview/by-profession/${toCategorySlug(role.category)}`}
                className="group flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-teal-600/40 hover:shadow-[0_24px_60px_-30px_rgba(11,23,42,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 transition-transform duration-300 group-hover:scale-105 dark:bg-white/5">
                    <Image src={role.icon} alt="" width={32} height={32} aria-hidden className="h-8 w-8" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Available
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold tracking-tight text-foreground">{role.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {role.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 dark:text-teal-300">
                  Practice questions
                  <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {upcoming.length > 0 && (
          <div
            data-reveal
            className="mt-6 rounded-3xl border border-dashed border-border p-6"
          >
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Clock aria-hidden className="h-4 w-4 text-muted-foreground" />
              Coming soon
            </p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Roles coming soon">
              {upcoming.map((role) => (
                <li
                  key={role.category}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-sm text-muted-foreground"
                >
                  <Image src={role.icon} alt="" width={16} height={16} aria-hidden className="h-4 w-4 opacity-70" />
                  {role.title}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </section>
  );
}
