/**
 * JSON-LD serialization safety (SEO Phase 0 release hardening).
 *
 * Structured data is built from stored text (question titles/answers, blog
 * titles). JSON.stringify inside <script type="application/ld+json"> let a
 * string such as "</script><script>alert(1)</script>" close the element early
 * and inject markup. Every JSON-LD emitter now goes through serializeJsonLd,
 * which escapes <, >, & (and U+2028/2029) as JSON unicode escapes.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { serializeJsonLd } from "@/lib/seo/jsonLd";
import { generateFAQSchema, generateJSONLD } from "@/lib/seo/structured-data";
import StructuredData from "@/components/seo/StructuredData";

const HOSTILE = [
  "</script><script>alert(1)</script>",
  "</SCRIPT ><img src=x onerror=alert(1)>",
  "<!-- <script>",
  "a < b && c > d",
  "&lt;already-escaped&gt; &amp;",
  "line\u2028separator\u2029paragraph",
  'quote " backslash \\ newline \n tab \t',
  "emoji 🚀 and accents é ü",
];

/** Contents of every <script type="application/ld+json"> element in `html`. */
function ldBlocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
}

test("output contains no HTML-significant characters", () => {
  for (const s of HOSTILE) {
    const out = serializeJsonLd({ name: s, nested: [{ text: s }] });
    assert.ok(!/[<>&]/.test(out), `unescaped char in ${JSON.stringify(out)}`);
    assert.ok(!/<\/script/i.test(out));
    assert.ok(!out.includes("\u2028") && !out.includes("\u2029"));
  }
});

test("output is valid JSON that round-trips to the identical value", () => {
  for (const s of HOSTILE) {
    const value = { "@context": "https://schema.org", "@type": "Thing", name: s, list: [s, 1, true, null] };
    assert.deepEqual(JSON.parse(serializeJsonLd(value)), value);
  }
});

test("benign data is byte-identical to JSON.stringify", () => {
  const value = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ position: 1, name: "Home", item: "https://www.devvlt.com" }] };
  assert.equal(serializeJsonLd(value), JSON.stringify(value));
});

test("undefined serializes to valid JSON (null), not the string 'undefined'", () => {
  assert.equal(serializeJsonLd(undefined), "null");
});

test("generateJSONLD escapes hostile FAQ content from stored questions", () => {
  const schema = generateFAQSchema([
    { _id: "1", question: "What does </script> do?", answer: "<script>alert(1)</script>", category: "HTML", level: "easy", type: "technical" },
  ]);
  const { __html } = generateJSONLD(schema);
  assert.ok(!/[<>]/.test(__html));
  const parsed = JSON.parse(__html);
  assert.equal(parsed.mainEntity[0].name, "What does </script> do?");
});

test("StructuredData renders one intact script per schema; payload cannot break out", () => {
  const html = renderToStaticMarkup(
    React.createElement(StructuredData, {
      data: [
        { "@type": "Thing", name: "</script><script>alert(1)</script>" },
        { "@type": "Thing", name: "<!-- comment" },
      ],
    })
  );
  // Exactly two script elements, and no injected one.
  assert.equal((html.match(/<script/gi) || []).length, 2);
  assert.ok(!html.includes("alert(1)</script>"));
  const blocks = ldBlocks(html);
  assert.equal(blocks.length, 2);
  assert.equal(JSON.parse(blocks[0]).name, "</script><script>alert(1)</script>");
  assert.equal(JSON.parse(blocks[1]).name, "<!-- comment");
});
