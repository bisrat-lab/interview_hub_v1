import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared container: ~1200px content width with consistent gutters. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

/** Eyebrow label used above section headings. */
export function Eyebrow({
  children,
  className,
  tone = "light",
}: {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={cn(
        "font-code inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em]",
        tone === "light" ? "text-teal-700 dark:text-teal-300" : "text-teal-300",
        className
      )}
    >
      <span aria-hidden className="h-px w-6 bg-current opacity-60" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  id?: string;
}) {
  return (
    <div
      data-reveal
      className={cn(
        "max-w-2xl space-y-4",
        align === "center" && "mx-auto text-center"
      )}
    >
      {eyebrow && (
        <Eyebrow tone={tone} className={align === "center" ? "justify-center" : undefined}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2
        id={id}
        className={cn(
          "text-balance text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem]",
          tone === "light" ? "text-foreground" : "text-white"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-pretty text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-muted-foreground" : "text-slate-300"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

const buttonBase =
  "group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-[transform,background-color,box-shadow,color,border-color] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] cursor-pointer";

const variants = {
  /** Teal CTA — white on teal-700 (5.5:1) in light; navy on teal-300 in dark. */
  primary:
    "bg-teal-700 text-white shadow-[0_8px_24px_-8px_rgba(15,118,110,0.55)] hover:bg-teal-800 hover:-translate-y-0.5 dark:bg-teal-300 dark:text-navy dark:hover:bg-teal-200",
  secondary:
    "border border-border bg-background text-foreground hover:border-teal-600/50 hover:bg-muted hover:-translate-y-0.5",
  /** For use on navy surfaces. */
  onDark:
    "bg-teal-300 text-navy hover:bg-teal-200 hover:-translate-y-0.5 focus-visible:ring-offset-navy",
  onDarkGhost:
    "border border-white/20 text-white hover:bg-white/10 hover:-translate-y-0.5 focus-visible:ring-offset-navy",
  light:
    "bg-white text-navy shadow-lg hover:bg-slate-100 hover:-translate-y-0.5 focus-visible:ring-white focus-visible:ring-offset-teal-800",
  lightGhost:
    "border border-white/40 text-white hover:bg-white/10 hover:-translate-y-0.5 focus-visible:ring-white focus-visible:ring-offset-teal-800",
} as const;

export function CTA({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof variants }) {
  return <Link className={cn(buttonBase, variants[variant], className)} {...props} />;
}

/** Small uppercase "FREE" pill. */
export function FreeTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-code inline-flex items-center rounded-full border border-emerald-600/25 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300",
        className
      )}
    >
      Free
    </span>
  );
}

/** Stagger helper for CSS-driven entrance/reveal delays. */
export function delay(ms: number): CSSProperties {
  return { ["--lp-delay" as string]: `${ms}ms` } as CSSProperties;
}
