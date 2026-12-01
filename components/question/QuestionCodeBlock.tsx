"use client";
import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { getCodeLanguageLabel, type CodeLanguage } from "@/lib/interview/questionContent";

type Highlighter = typeof import("@/lib/interview/prismHighlight");
let highlighterPromise: Promise<Highlighter> | null = null;

/** Load Prism once per page (separate chunk). A failed load is retried next time. */
function loadHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = import("@/lib/interview/prismHighlight").catch((error) => {
      highlighterPromise = null;
      throw error;
    });
  }
  return highlighterPromise;
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy path (e.g. insecure context)
  }
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

interface QuestionCodeBlockProps {
  code: string;
  language: CodeLanguage;
  /** Smaller variant for fenced blocks inside explanations. */
  compact?: boolean;
  className?: string;
}

/**
 * Code block with syntax highlighting.
 *
 * The server HTML (and the hydration render) contains the plain, escaped
 * source, so code is readable and crawlable without JavaScript. Prism lives
 * in a lazily loaded chunk: it is prefetched when the browser is idle and the
 * block is highlighted once it first becomes visible (answer panels start
 * hidden, so the plain state is rarely seen).
 */
export default function QuestionCodeBlock({ code, language, compact, className }: QuestionCodeBlockProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const [highlighted, setHighlighted] = useState<{ code: string; language: CodeLanguage; html: string } | null>(
    null
  );

  useEffect(() => {
    if (language === "text") return;
    const el = preRef.current;
    if (!el) return;
    let cancelled = false;

    const highlight = () => {
      loadHighlighter()
        .then(({ highlightCode }) => {
          if (cancelled) return;
          const html = highlightCode(code, language);
          if (html) setHighlighted({ code, language, html });
        })
        .catch(() => {
          // Network/chunk failure: keep the readable plain-text rendering.
        });
    };

    const prefetch = () => loadHighlighter().catch(() => {});
    const idleId =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(prefetch, { timeout: 4000 })
        : undefined;
    const idleTimer = idleId === undefined ? setTimeout(prefetch, 2000) : undefined;

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            highlight();
          }
        },
        { rootMargin: "200px" }
      );
      observer.observe(el);
    } else {
      highlight();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      if (idleId !== undefined) window.cancelIdleCallback?.(idleId);
      if (idleTimer !== undefined) clearTimeout(idleTimer);
    };
  }, [code, language]);

  const html =
    highlighted && highlighted.code === code && highlighted.language === language ? highlighted.html : null;

  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
  }, []);

  const handleCopy = async () => {
    const ok = await writeClipboard(code);
    setStatus(ok ? "copied" : "error");
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setStatus("idle"), 2000);
  };

  const label = getCodeLanguageLabel(language);

  return (
    <div
      className={cn(
        "qc-code overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-sm",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-3 py-1.5">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-300">
          <span className="flex gap-1" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-700" />
          </span>
          <span className="rounded-md bg-emerald-400/10 px-2 py-0.5 text-mono text-[11px] font-semibold uppercase tracking-wide text-emerald-300 ring-1 ring-inset ring-emerald-400/20">
            {label}
          </span>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={status === "copied" ? `${label} code copied` : `Copy ${label} code`}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-slate-300 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          {status === "copied" ? (
            <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{status === "copied" ? "Copied" : status === "error" ? "Copy failed" : "Copy"}</span>
        </button>
      </div>
      <pre
        ref={preRef}
        className={cn(
          // pre-wrap keeps newlines/indentation but wraps long lines at spaces;
          // break-words splits only tokens wider than the block (long URLs).
          // overflow-x-auto stays as a fallback. Copy uses the `code` prop, so
          // visual wrapping never adds line breaks to the clipboard.
          "overflow-x-auto whitespace-pre-wrap break-words text-slate-100 [tab-size:2]",
          compact ? "p-3 text-[13px] leading-6" : "p-4 text-[13px] leading-6 sm:text-sm"
        )}
        tabIndex={0}
        aria-label={`${label} code example`}
      >
        {html ? (
          // Prism escapes the source before wrapping tokens, so this is safe.
          <code className="text-mono" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <code className="text-mono">{code}</code>
        )}
      </pre>
      <span className="sr-only" aria-live="polite">
        {status === "copied" ? "Code copied to clipboard" : status === "error" ? "Copy failed" : ""}
      </span>
    </div>
  );
}
