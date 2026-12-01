/**
 * Prism core + the grammars interview questions use (~16 kB gzipped).
 *
 * Only ever loaded with a dynamic `import()` from QuestionCodeBlock, so it is
 * split into its own chunk and kept out of the first-load JavaScript of the
 * question pages. Import order matters: grammar files extend the global
 * `Prism` and some build on others (clike -> javascript -> jsx/typescript -> tsx).
 */
import Prism from "prismjs";
import "prismjs/components/prism-markup";
import "prismjs/components/prism-css";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-python";
import "prismjs/components/prism-java";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-json";
import "prismjs/components/prism-sql";
import type { CodeLanguage } from "./questionContent";

const PRISM_GRAMMAR: Record<CodeLanguage, string | null> = {
  javascript: "javascript",
  typescript: "typescript",
  jsx: "jsx",
  tsx: "tsx",
  python: "python",
  java: "java",
  html: "markup",
  css: "css",
  bash: "bash",
  json: "json",
  sql: "sql",
  text: null,
};

/**
 * Highlighted HTML for `code`, or null when the language has no grammar.
 * Prism escapes the source itself, so the result is safe for innerHTML.
 */
export function highlightCode(code: string, language: CodeLanguage): string | null {
  const name = PRISM_GRAMMAR[language];
  const grammar = name ? Prism.languages[name] : undefined;
  return grammar && name ? Prism.highlight(code, grammar, name) : null;
}
