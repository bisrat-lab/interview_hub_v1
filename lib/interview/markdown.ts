/**
 * Minimal, safe Markdown subset for interview-question content.
 *
 * Produces a plain AST that is rendered as React elements (never innerHTML),
 * so raw HTML in stored answers is shown as text, exactly as before.
 *
 * Supported:
 *   blocks  - paragraphs (one per line, matching the legacy renderer),
 *             "-", "*", "•" bullet lists, "1." / "1)" ordered lists,
 *             "#".."####" headings, ``` fenced code blocks
 *   inline  - `code`, **bold**, [text](https://url)  (http/https only)
 *
 * Dependency-free and alias-free: also used by the Node test runner.
 */

export type MdInline =
  | { type: "text"; value: string }
  | { type: "code"; value: string }
  | { type: "strong"; children: MdInline[] }
  | { type: "link"; href: string; children: MdInline[] };

export type MdBlock =
  | { type: "paragraph"; children: MdInline[] }
  | { type: "heading"; children: MdInline[] }
  | { type: "list"; ordered: boolean; items: MdInline[][] }
  | { type: "code"; language: string | null; value: string };

const INLINE_PATTERN =
  /(`[^`\n]+`)|(\*\*(?=\S)[^\n]*?\S\*\*)|(\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\))/g;

export function parseInline(text: string, allowNested = true): MdInline[] {
  const out: MdInline[] = [];
  let last = 0;
  const pattern = new RegExp(INLINE_PATTERN.source, "g");
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) out.push({ type: "text", value: text.slice(last, match.index) });
    const [token] = match;
    if (match[1]) {
      out.push({ type: "code", value: token.slice(1, -1) });
    } else if (match[2]) {
      const inner = token.slice(2, -2);
      out.push({
        type: "strong",
        children: allowNested ? parseInline(inner, false) : [{ type: "text", value: inner }],
      });
    } else if (match[3]) {
      const label = match[4];
      out.push({
        type: "link",
        href: match[5],
        children: allowNested ? parseInline(label, false) : [{ type: "text", value: label }],
      });
    }
    last = match.index + token.length;
  }
  if (last < text.length) out.push({ type: "text", value: text.slice(last) });
  return out;
}

const FENCE = /^\s*```\s*([\w+#.-]*)\s*$/;
const BULLET = /^\s*[-*•]\s+(.*)$/;
const ORDERED = /^\s*\d{1,3}[.)]\s+(.*)$/;
const HEADING = /^\s*#{1,4}\s+(.*)$/;

export function parseMarkdown(source: string): MdBlock[] {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks: MdBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    const fence = line.match(FENCE);
    if (fence) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !FENCE.test(lines[i])) body.push(lines[i++]);
      i++; // closing fence (or end of input)
      blocks.push({ type: "code", language: fence[1] || null, value: body.join("\n") });
      continue;
    }

    if (BULLET.test(line) || ORDERED.test(line)) {
      const ordered = !BULLET.test(line);
      const pattern = ordered ? ORDERED : BULLET;
      const items: MdInline[][] = [];
      while (i < lines.length && pattern.test(lines[i])) {
        items.push(parseInline(lines[i].match(pattern)![1].trim()));
        i++;
      }
      blocks.push({ type: "list", ordered, items });
      continue;
    }

    const heading = line.match(HEADING);
    if (heading) {
      blocks.push({ type: "heading", children: parseInline(heading[1].trim()) });
      i++;
      continue;
    }

    if (line.trim()) blocks.push({ type: "paragraph", children: parseInline(line.trim()) });
    i++;
  }

  return blocks;
}

/** Plain-text projection (for comparisons, metadata, tests). */
export function inlineToText(nodes: MdInline[]): string {
  return nodes
    .map((n) => (n.type === "text" || n.type === "code" ? n.value : inlineToText(n.children)))
    .join("");
}
