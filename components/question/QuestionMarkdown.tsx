import React from "react";
import { cn } from "@/lib/utils";
import { parseMarkdown, type MdInline } from "@/lib/interview/markdown";
import QuestionCodeBlock from "./QuestionCodeBlock";
import { resolveCodeLanguage } from "@/lib/interview/questionContent";

function renderInline(nodes: MdInline[], keyPrefix = ""): React.ReactNode[] {
  return nodes.map((node, i) => {
    const key = `${keyPrefix}${i}`;
    switch (node.type) {
      case "text":
        return <React.Fragment key={key}>{node.value}</React.Fragment>;
      case "code":
        return (
          <code
            key={key}
            className="rounded-md border border-border/60 bg-muted/70 px-1.5 py-0.5 text-mono text-[0.85em] text-foreground break-words"
          >
            {node.value}
          </code>
        );
      case "strong":
        return (
          <strong key={key} className="font-semibold text-foreground">
            {renderInline(node.children, `${key}-`)}
          </strong>
        );
      case "link":
        return (
          <a
            key={key}
            href={node.href}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="font-medium text-emerald-700 underline decoration-emerald-600/40 underline-offset-2 hover:decoration-emerald-600 dark:text-emerald-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {renderInline(node.children, `${key}-`)}
          </a>
        );
    }
  });
}

interface QuestionMarkdownProps {
  source: string;
  className?: string;
  /** Used to pick a highlighter when a fenced block has no language tag. */
  category?: string;
}

/** Safe renderer for the Markdown subset defined in lib/interview/markdown.ts. */
export default function QuestionMarkdown({ source, className, category }: QuestionMarkdownProps) {
  const blocks = parseMarkdown(source);

  return (
    <div className={cn("space-y-3 text-[0.95rem] leading-7 text-foreground/90", className)}>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return <p key={i}>{renderInline(block.children)}</p>;
          case "heading":
            return (
              <p key={i} className="pt-1 font-semibold text-foreground">
                {renderInline(block.children)}
              </p>
            );
          case "list": {
            const ListTag = block.ordered ? "ol" : "ul";
            return (
              <ListTag
                key={i}
                className={cn(
                  "space-y-1.5 pl-5",
                  block.ordered ? "list-decimal" : "list-disc marker:text-primary"
                )}
              >
                {block.items.map((item, j) => (
                  <li key={j} className="pl-1">
                    {renderInline(item)}
                  </li>
                ))}
              </ListTag>
            );
          }
          case "code":
            return (
              <QuestionCodeBlock
                key={i}
                code={block.value}
                language={resolveCodeLanguage(block.language ?? undefined, category)}
                compact
              />
            );
        }
      })}
    </div>
  );
}
