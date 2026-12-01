"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Grid wrapper for the homepage role cards. Cards are rendered on the server
 * and passed in; this only toggles visibility of the cards past `initialCount`.
 * Hidden cards stay in the HTML (with the `hidden` attribute), so crawlers and
 * no-JS users still get every card's text.
 */
export default function RoleCardGrid({
  cards,
  initialCount,
}: {
  cards: { key: string; node: ReactNode }[];
  initialCount: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const collapsible = cards.length > initialCount;
  const hiddenCount = cards.length - initialCount;

  return (
    <>
      <ul id={listId} className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, i) => (
          <li key={card.key} hidden={collapsible && !expanded && i >= initialCount}>
            {card.node}
          </li>
        ))}
      </ul>

      {collapsible && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-teal-600/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {expanded ? "Show fewer roles" : `Show all ${cards.length} roles`}
            {!expanded && <span className="sr-only"> ({hiddenCount} more)</span>}
            <ChevronDown
              aria-hidden
              className={`h-4 w-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      )}
    </>
  );
}
