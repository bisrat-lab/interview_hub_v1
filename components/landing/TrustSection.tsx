import { BadgeCheck, Code2, CreditCard, Layers } from "lucide-react";
import { CodeChallengeData, professions, tech } from "@/constants";
import { Container, SectionHeading, delay } from "./primitives";

/**
 * Credibility built only on verifiable platform facts — no testimonials,
 * user counts, outcome rates, or company logos until those are confirmed.
 */
export default function TrustSection() {
  const liveRoles = professions.filter((p) => p.questions > 0).length;

  const facts = [
    {
      icon: Layers,
      stat: `${tech.length + liveRoles}`,
      label: "Question topics",
      body: `${tech.length} technologies and ${liveRoles} job roles, organized so you can find the right practice fast.`,
    },
    {
      icon: Code2,
      stat: `${CodeChallengeData.length}`,
      label: "Coding challenges",
      body: "Problems with examples, hints, and test cases you can run directly in the browser editor.",
    },
    {
      icon: BadgeCheck,
      stat: "Answers",
      label: "Not just questions",
      body: "Questions come with explanations and code examples, so you learn the why, not only the what.",
    },
    {
      icon: CreditCard,
      stat: "$0",
      label: "To start practicing",
      body: "The question library and coding challenges are free. AI features use transparent, credit-based pricing.",
    },
  ];

  return (
    <section aria-labelledby="trust-heading" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="trust-heading"
          eyebrow="Why developers use DevVlt"
          title="Built for focused, honest practice"
          description="No gimmicks — just the material you need to prepare, in one place."
        />
        <dl className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div key={f.label} data-reveal style={delay(i * 80)} className="flex flex-col bg-card p-6 sm:p-7">
              <f.icon aria-hidden className="h-5 w-5 text-teal-700 dark:text-teal-300" />
              <dt className="mt-6">
                <span className="block text-3xl font-bold tracking-tight text-foreground">{f.stat}</span>
                <span className="mt-1 block text-sm font-semibold text-foreground">{f.label}</span>
              </dt>
              <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.body}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
