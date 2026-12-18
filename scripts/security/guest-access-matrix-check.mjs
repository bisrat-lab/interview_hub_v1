#!/usr/bin/env node
/**
 * Global guest access + layout matrix (read-only HTTP GETs, dependency-free).
 * docs/GLOBAL_GUEST_QUESTION_ACCESS_PLAN.md
 *
 * For every registered Language-Specific category x Easy/Medium/Hard and
 * every Role-Based category x Junior/Mid/Senior, as an anonymous browser and
 * as a spoofed Googlebot, checks:
 *   - access: fully free answers only at the entry level (<= 8, from the
 *     category's one public set); quick-answer previews exactly as expected
 *     for the policy; no protected field on any locked object (RSC payload);
 *     JSON-LD carries no preview/protected content;
 *   - parity: Googlebot gets the same access and the same visible HTML;
 *   - layout: grouped markup (readable cards, one CTA, a compact locked
 *     list holding every locked title) and no blurred locked cards;
 *   - SEO: 200, self-canonical, one robots meta matching the sitemap.
 * Category hubs and type pages are checked for access only (default layout).
 *
 * Usage (server started with the policy under test):
 *   node scripts/security/guest-access-matrix-check.mjs --base http://127.0.0.1:3100 --policy preview
 *   node scripts/security/guest-access-matrix-check.mjs --base http://127.0.0.1:3100 --policy strict
 * Add --layout default when the server runs with GUEST_GROUPED_LAYOUT=off.
 */
const argv = process.argv.slice(2);
const arg = (name, fallback) => (argv.includes(`--${name}`) ? argv[argv.indexOf(`--${name}`) + 1] : fallback);
const BASE = arg("base", "http://127.0.0.1:3100").replace(/\/$/, "");
const POLICY = arg("policy", "preview");
const LAYOUT = arg("layout", "grouped");
const CANONICAL_HOST = "https://www.devvlt.com";
const FREE = 8; // lib/access/freeTier.ts GUEST_FREE_QUESTION_COUNT

const GOOGLEBOT = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
const BROWSER = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

// Mirrors constants/languageCategories.ts and constants/roleCategories.ts.
const LANGUAGES = ["html", "css", "javascript", "typescript", "react", "next", "node", "python", "java", "sql", "git", "angular", "data-analytics"];
const ROLES = ["frontend", "backend", "fullstack", "software", "mobile", "devops", "cloud", "data-analytics", "datascience", "cybersecurity", "sp", "mulesoft", "uiux"];
// Approved Medium quick answers (lib/access/quickAnswerPreview.ts); 0 for everything else.
const APPROVED_PREVIEWS = { "next/medium": 8, "javascript/medium": 8, "typescript/medium": 8, "python/medium": 7, "node/medium": 8 };
const expectedPreviews = (slug, level) => (POLICY === "strict" ? 0 : APPROVED_PREVIEWS[`${slug}/${level}`] ?? 0);

let passed = 0;
let failed = 0;
const failures = [];
function check(name, ok, detail = "") {
  if (ok) passed++;
  else {
    failed++;
    failures.push(`${name}${detail ? ` (${detail})` : ""}`);
    console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

async function get(path, ua = BROWSER) {
  const res = await fetch(BASE + path, { redirect: "manual", headers: { "user-agent": ua } });
  return { status: res.status, text: res.status === 200 ? await res.text() : "" };
}

function decodeFlight(html) {
  let out = "";
  for (const m of html.matchAll(/self\.__next_f\.push\(\[1,"((?:[^"\\]|\\.)*)"\]\)/g)) {
    try {
      out += JSON.parse(`"${m[1]}"`);
    } catch {
      /* ignore malformed chunk */
    }
  }
  return out;
}

const STRING_KEYS = ["answer", "codeExample", "description", "quickAnswer", "detailedExplanation", "codeLanguage", "codeExplanation", "realWorldExample"];
const LIST_KEYS = ["commonMistakes", "followUpQuestions", "references"];

/** Question objects in the RSC payload: id -> { locked, preview, leak, level }. */
function analyze(html) {
  const flight = decodeFlight(html);
  const starts = [...flight.matchAll(/\{"_id":"([0-9a-f]{24})"/g)];
  const objects = new Map();
  starts.forEach((m, i) => {
    const text = flight.slice(m.index, i + 1 < starts.length ? starts[i + 1].index : undefined);
    if (!/"question":"/.test(text)) return; // not a question object
    const locked = text.includes('"isLocked":true');
    const preview = text.includes('"quickAnswerPreview":true');
    const has = (k) => new RegExp(`"${k}":"(?!\\$undefined")[^"]`).test(text);
    const hasList = (k) => new RegExp(`"${k}":\\[(?!\\])`).test(text);
    const keys = preview ? STRING_KEYS.filter((k) => k !== "quickAnswer") : STRING_KEYS;
    const leak = locked && (keys.some(has) || LIST_KEYS.some(hasList));
    const level = (text.match(/"level":"([^"]*)"/) || [])[1]?.toLowerCase();
    if (!objects.has(m[1])) objects.set(m[1], { locked, preview, leak, level });
  });
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("\n");
  return { objects, jsonLd };
}

const head = (html) => html.split("</head>")[0] || html;
const robotsOf = (html) => [...head(html).matchAll(/<meta[^>]+name="robots"[^>]*>/gi)].map((m) => (m[0].match(/content="([^"]*)"/) || [])[1]);
const canonicalOf = (html) => ((head(html).match(/<link[^>]+rel="canonical"[^>]*>/i) || [""])[0].match(/href="([^"]*)"/) || [])[1];
/** Visible markup only: drop scripts (RSC chunks carry per-request noise). */
const visible = (html) => html.replace(/<script\b[\s\S]*?<\/script>/g, "").replace(/<link[^>]+>/g, "");

const sitemap = (await get("/sitemap.xml")).text;
const inSitemap = (path) => sitemap.includes(`<loc>${CANONICAL_HOST}${path}</loc>`);

/** The category's one public set, read from its hub (same redaction input). */
async function publicSetOf(hubPath) {
  const r = await get(hubPath);
  const ids = new Set();
  for (const [id, o] of analyze(r.text).objects) if (!o.locked) ids.add(id);
  return ids;
}

const summary = [];

async function checkLevelPage(base, slug, level, entryLevel, publicIds) {
  const path = `${base}/${slug}/${level}`;
  const [g, b] = [await get(path), await get(path, GOOGLEBOT)];
  check(`${path} 200`, g.status === 200 && b.status === 200, `${g.status}/${b.status}`);
  if (g.status !== 200) return;
  const a = analyze(g.text);
  const bot = analyze(b.text);
  const all = [...a.objects.entries()];
  const unlocked = all.filter(([, o]) => !o.locked).map(([id]) => id);
  const previews = all.filter(([, o]) => o.preview).map(([id]) => id);
  const locked = all.filter(([, o]) => o.locked && !o.preview).length;
  const total = all.length;

  // Access
  check(`${path}: no protected field on locked objects`, all.every(([, o]) => !o.leak));
  check(`${path}: full answers only from the public set`, unlocked.every((id) => publicIds.has(id)), unlocked.join(","));
  if (level === entryLevel) {
    const expected = all.filter(([id]) => publicIds.has(id)).length;
    check(`${path}: ${expected} fully free answers`, unlocked.length === expected && unlocked.length <= FREE, `unlocked=${unlocked.length}`);
    if (total >= FREE) check(`${path}: exactly ${FREE} fully free`, unlocked.length === FREE, `unlocked=${unlocked.length}`);
  } else {
    check(`${path}: no fully free answers above entry level`, unlocked.length === 0, `unlocked=${unlocked.length}`);
  }
  check(`${path}: ${expectedPreviews(slug, level)} quick-answer previews (${POLICY})`, previews.length === expectedPreviews(slug, level), `previews=${previews.length}`);
  check(`${path}: JSON-LD has no preview/protected content`, !/quickAnswer|detailedExplanation|codeExample/.test(a.jsonLd));

  // Googlebot parity
  const key = (x) => JSON.stringify([...x.objects.entries()].map(([id, o]) => [id, o.locked, o.preview]).sort());
  check(`${path}: Googlebot gets identical access`, key(a) === key(bot));
  check(`${path}: Googlebot gets identical visible HTML`, visible(g.text) === visible(b.text));

  // Layout
  const html = g.text;
  const blurred = (html.match(/Question locked/g) || []).length;
  const lockedItems = (html.match(/\(answer requires a free account\)/g) || []).length;
  const cards = (html.match(/<article\b/g) || []).length;
  const cta = (html.match(/answers? for free<\/h2>|answer for free<\/h2>/g) || []).length;
  if (LAYOUT === "grouped" && total > 0) {
    check(`${path}: no blurred locked cards`, blurred === 0, `blurred=${blurred}`);
    check(`${path}: readable cards = readable questions`, cards === unlocked.length + previews.length, `cards=${cards}`);
    // First 10 locked titles are server-rendered; the rest arrive via "Show more" from the same payload.
    check(`${path}: locked list holds locked titles`, lockedItems === Math.min(locked, 10), `items=${lockedItems} locked=${locked}`);
    check(`${path}: one registration CTA`, cta === (locked > 0 ? 1 : 0), `cta=${cta}`);
  } else if (LAYOUT === "default" && total > 0) {
    check(`${path}: default layout (no compact list)`, lockedItems === 0, `items=${lockedItems}`);
  }

  // SEO
  const robots = robotsOf(html);
  check(`${path}: one robots meta`, robots.length === 1, robots.join("|"));
  check(`${path}: self-canonical`, canonicalOf(html) === CANONICAL_HOST + path, canonicalOf(html));
  check(`${path}: sitemap matches robots`, inSitemap(path) === (robots[0] === "index, follow"), `robots=${robots[0]}`);

  summary.push({ path, total, free: unlocked.length, previews: previews.length, locked, robots: robots[0], sitemap: inSitemap(path), bytes: html.length });
}

async function checkAccessOnly(path, publicIds, previewsExpected) {
  const [g, b] = [await get(path), await get(path, GOOGLEBOT)];
  if (g.status !== 200) return check(`${path} 200`, false, `${g.status}`);
  const a = analyze(g.text);
  const bot = analyze(b.text);
  const all = [...a.objects.entries()];
  check(`${path}: no protected field on locked objects`, all.every(([, o]) => !o.leak));
  check(`${path}: full answers only from the public set`, all.every(([id, o]) => o.locked || publicIds.has(id)));
  check(`${path}: previews (${POLICY})`, all.filter(([, o]) => o.preview).length === previewsExpected, `previews=${all.filter(([, o]) => o.preview).length}`);
  const key = (x) => JSON.stringify([...x.objects.entries()].map(([id, o]) => [id, o.locked, o.preview]).sort());
  check(`${path}: Googlebot gets identical access`, key(a) === key(bot));
}

console.log(`Guest access matrix — base ${BASE}, policy ${POLICY}, layout ${LAYOUT}`);
for (const [base, slugs, levels] of [
  ["/interview/language-specific", LANGUAGES, ["easy", "medium", "hard"]],
  ["/interview/by-profession", ROLES, ["junior", "mid", "senior"]],
]) {
  for (const slug of slugs) {
    const hub = `${base}/${slug}`;
    const publicIds = await publicSetOf(hub);
    check(`${hub}: public set <= ${FREE}`, publicIds.size <= FREE, `size=${publicIds.size}`);
    for (const level of levels) await checkLevelPage(base, slug, level, levels[0], publicIds);
    const hubPreviews = POLICY === "strict" ? 0 : levels.reduce((n, l) => n + (APPROVED_PREVIEWS[`${slug}/${l}`] ?? 0), 0);
    await checkAccessOnly(hub, publicIds, hubPreviews);
    for (const type of ["technical"]) {
      // Type pages show the previews whose question type matches; only assert none in strict.
      if (POLICY === "strict") await checkAccessOnly(`${hub}/${type}`, publicIds, 0);
    }
  }
}

console.log("\npath | questions | fully free | previews | locked | robots | sitemap | html bytes");
for (const s of summary) console.log(`${s.path} | ${s.total} | ${s.free} | ${s.previews} | ${s.locked} | ${s.robots} | ${s.sitemap} | ${s.bytes}`);
console.log(`\n${passed} passed, ${failed} failed`);
if (failed) {
  console.log(failures.map((f) => ` - ${f}`).join("\n"));
  process.exit(1);
}
