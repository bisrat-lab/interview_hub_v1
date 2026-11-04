import { ArrowRight } from "lucide-react";
import { tech } from "@/constants";
import TechnologyGrid, { type TechItem } from "./TechnologyGrid";
import { CTA, Container, SectionHeading } from "./primitives";

/** Short, specific blurbs; falls back to the catalog description. */
const BLURBS: Record<string, string> = {
  HTML: "Semantics, forms, accessibility, and the DOM.",
  CSS: "Layout, specificity, flexbox, grid, and responsive design.",
  Javascript: "Closures, the event loop, promises, and ES6+.",
  React: "Hooks, rendering, state, and component patterns.",
  Java: "OOP, collections, the JVM, and concurrency.",
  Next: "App Router, rendering strategies, and data fetching.",
  Node: "The runtime, async I/O, streams, and APIs.",
  git: "Branching, merging, rebasing, and collaboration.",
  "Data Analytics": "Data analysis concepts, tools, and reasoning.",
};

export default function TechnologyExplorer() {
  const items: TechItem[] = tech.map((t) => ({
    title: t.title,
    category: t.category,
    icon: t.icon,
    description: BLURBS[t.category] ?? t.description,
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
