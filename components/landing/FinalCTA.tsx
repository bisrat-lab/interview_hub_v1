import { ArrowRight, Sparkles } from "lucide-react";
import { CTA, Container } from "./primitives";

export default function FinalCTA() {
  return (
    <section aria-labelledby="final-cta-heading" className="py-20 sm:py-28">
      <Container>
        <div
          data-reveal
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-800 via-teal-700 to-cyan-800 px-6 py-16 text-center shadow-[0_30px_60px_-30px_rgba(15,118,110,0.6)] sm:px-12 sm:py-20"
        >
          <div aria-hidden className="lp-grid-bg-dark pointer-events-none absolute inset-0 opacity-70" />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[640px] -translate-x-1/2 rounded-full bg-cyan-300/25 blur-[90px]"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2
              id="final-cta-heading"
              className="text-balance text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl"
            >
              Your next interview starts with better preparation.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-teal-50/90 sm:text-lg">
              Explore free questions, practice coding, and take the next step toward your developer
              career.
            </p>
            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <CTA href="/interview" variant="light" className="px-7 text-[15px]">
                Start preparing for free
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </CTA>
              <CTA href="/ai/interview" variant="lightGhost" className="px-7 text-[15px]">
                <Sparkles aria-hidden className="h-4 w-4" />
                Explore AI practice
              </CTA>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
