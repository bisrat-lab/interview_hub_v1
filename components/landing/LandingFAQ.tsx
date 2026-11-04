import Link from "next/link";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "./faqData";
import { Container, SectionHeading } from "./primitives";

/** Native <details> disclosure: keyboard + screen-reader accessible, zero JS. */
export default function LandingFAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-t border-border bg-slate-50/70 py-20 sm:py-28 dark:bg-white/[0.02]"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="faq-heading"
              eyebrow="FAQ"
              title="Questions, answered"
              description={
                <>
                  Can&apos;t find what you need?{" "}
                  <Link
                    href="/contact"
                    className="font-semibold text-foreground underline decoration-teal-600/40 underline-offset-4 hover:decoration-teal-600"
                  >
                    Contact us
                  </Link>
                  .
                </>
              }
            />
          </div>

          <div data-reveal className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card lg:col-span-8">
            {FAQ_ITEMS.map((item, i) => (
              <details key={item.q} className="lp-faq group" open={i === 0}>
                <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-6 px-5 py-4 text-left font-semibold text-foreground transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500 sm:px-7 sm:py-5 dark:hover:text-teal-300">
                  <span>{item.q}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted-foreground">
                    <Plus aria-hidden className="lp-faq-icon h-4 w-4 transition-transform duration-300" />
                  </span>
                </summary>
                <div className="lp-faq-body px-5 pb-6 pr-14 text-sm leading-relaxed text-muted-foreground sm:px-7 sm:text-[15px]">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
