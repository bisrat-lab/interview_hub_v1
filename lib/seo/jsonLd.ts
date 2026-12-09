/**
 * Serialize structured data for an inline `<script type="application/ld+json">`.
 *
 * JSON.stringify alone is unsafe inside HTML: a string such as
 * "</script><script>alert(1)</script>" ends the script element early, and
 * "<!--" can switch the HTML parser into a script-data escape state. Escaping
 * `<`, `>` and `&` as JSON unicode escapes (\u003c, \u003e, \u0026) removes
 * every HTML-significant character while keeping the output valid JSON that
 * parses back to exactly the same value. U+2028 / U+2029 are escaped too, as
 * they are line terminators in older JavaScript parsers.
 *
 * Dependency-free: safe for server components, client components and tests.
 */
const UNSAFE_CHARS = /[<>&\u2028\u2029]/g;

const ESCAPES: Record<string, string> = {
  "<": "\\u003c",
  ">": "\\u003e",
  "&": "\\u0026",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029",
};

export function serializeJsonLd(value: unknown): string {
  // `undefined` (or a function) has no JSON form; emit `null` rather than the
  // string "undefined", which would be invalid JSON.
  const json = JSON.stringify(value) ?? "null";
  return json.replace(UNSAFE_CHARS, (ch) => ESCAPES[ch]);
}
