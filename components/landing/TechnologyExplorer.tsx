import { ArrowRight } from "lucide-react";
import { tech } from "@/constants";
import { getCachedLanguageQuestionCounts } from "@/lib/data/seo-fetchers";
import TechnologyGrid, { type TechItem } from "./TechnologyGrid";
import { CTA, Container, SectionHeading } from "./primitives";

/**
 * Homepage technology cards.
 *
 * Which technologies appear, their order, icons and blurbs come from the
 * registry (constants/languageCategories.ts, `showOnLanding`). Availability is
 * live: a technology links to its page only when `interviewquestions` holds at
 * least one question for it (same per-slug counts as /interview/language-specific,
 * legacy category values included). Otherwise it shows as "Coming soon".
 */
export default async function TechnologyExplorer() {
  let counts: Record<string, number> = {};
  try {
    counts = await getCachedLanguageQuestionCounts();
  } catch (error) {
    // Errors are not cached; the next request retries. Until then cards degrade
    // to "coming soon" rather than linking to pages we can't vouch for
    // (same behavior as the homepage role cards).
    console.error("TechnologyExplorer: failed to load language question counts", error);
  }

  const items: TechItem[] = tech.map((t) => ({
    title: t.title,
    slug: t.category,
    icon: t.icon,
    description: t.blurb ?? t.description,
    available: (counts[t.category] ?? 0) > 0,
  }));

  return (
    <section
      aria-labelledby="tech-heading"
      className="border-y border-border bg-slate-50/70 py-20 sm:py-28 dark:bg-white/[0.02]"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="tech-heading"
              eyebrow="Explore by technology"
              title="Master your favorite tech stack"
              description="Pick a technology and go deep. Every topic opens a free, searchable set of interview questions."
            />
            <div data-reveal className="mt-8 hidden lg:block">
              <CTA href="/interview/language-specific" variant="secondary">
                View all technologies
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </CTA>
            </div>
          </div>
          <div data-reveal className="lg:col-span-8">
            <TechnologyGrid items={items} />
            <div className="mt-8 lg:hidden">
              <CTA href="/interview/language-specific" variant="secondary" className="w-full sm:w-auto">
                View all technologies
                <ArrowRight aria-hidden className="h-4 w-4" />
              </CTA>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
