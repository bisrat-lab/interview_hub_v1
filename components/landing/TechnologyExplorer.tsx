import { ArrowRight } from "lucide-react";
import { tech } from "@/constants";
import TechnologyGrid, { type TechItem } from "./TechnologyGrid";
import { CTA, Container, SectionHeading } from "./primitives";

export default function TechnologyExplorer() {
  const items: TechItem[] = tech.map((t) => ({
    title: t.title,
    category: t.category,
    icon: t.icon,
    // Short blurbs live in constants/languageCategories.ts.
    description: t.blurb ?? t.description,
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
