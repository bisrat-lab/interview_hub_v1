"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toCategorySlug } from "@/lib/seo/site";
import { ArrowUpRight, Clock, Search, X } from "lucide-react";

export type TechItem = {
  title: string;
  /** Registry slug (URL segment). */
  slug: string;
  icon: string;
  description: string;
  /** Has at least one question in MongoDB. Unavailable cards are not links. */
  available: boolean;
};

export default function TechnologyGrid({ items }: { items: TechItem[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (t) => t.title.toLowerCase().includes(q) || t.slug.includes(q)
    );
  }, [items, query]);

  return (
    <div>
      <div className="relative max-w-sm">
        <label htmlFor="tech-search" className="sr-only">
          Filter technologies
        </label>
        <Search
          aria-hidden
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          id="tech-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter, e.g. React or Git"
          autoComplete="off"
          className="h-12 w-full rounded-full border border-border bg-background pl-11 pr-11 text-base text-foreground shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:border-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 sm:text-sm [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            aria-label="Clear filter"
          >
            <X aria-hidden className="h-4 w-4" />
          </button>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "technology" : "technologies"} shown
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <li key={t.slug}>
              {t.available ? (
                <Link
                  href={`/interview/language-specific/${toCategorySlug(t.slug)}`}
                  className={`group ${cardBase} border-border bg-card hover:-translate-y-0.5 hover:border-teal-600/40 hover:shadow-[0_16px_40px_-24px_rgba(11,23,42,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background`}
                >
                  <TechCardBody item={t} />
                  <ArrowUpRight
                    aria-hidden
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700 dark:group-hover:text-teal-300"
                  />
                </Link>
              ) : (
                // Not a link: no questions to send people to yet.
                <div className={`${cardBase} border-dashed border-border bg-card/60`}>
                  <TechCardBody item={t} />
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-white/5 dark:text-slate-300">
                    <Clock aria-hidden className="h-3 w-3" />
                    Coming soon
                  </span>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-border px-6 py-10 text-center">
          <p className="font-semibold text-foreground">No technology matches “{query}”.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try another name, or{" "}
            <Link
              href="/interview/language-specific"
              className="font-semibold text-teal-700 underline-offset-4 hover:underline dark:text-teal-300"
            >
              browse every technology
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}

const cardBase =
  "flex h-full items-center gap-4 rounded-2xl border p-4 transition-[transform,border-color,box-shadow] duration-300 ease-out";

function TechCardBody({ item: t }: { item: TechItem }) {
  return (
    <>
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-background ${
          t.available ? "transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105" : ""
        }`}
      >
        <Image
          src={t.icon}
          alt=""
          width={28}
          height={28}
          aria-hidden
          className={`h-7 w-7 ${t.icon.includes("nextjs") ? "dark:invert" : ""} ${
            t.available ? "" : "opacity-70 grayscale dark:opacity-85 dark:grayscale-0"
          }`}
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-foreground">
          {t.title}
          {t.available && <span className="sr-only"> interview questions</span>}
        </span>
        <span className="mt-0.5 line-clamp-2 text-sm leading-snug text-muted-foreground">{t.description}</span>
      </span>
    </>
  );
}
