#!/usr/bin/env node
/**
 * Phase 1 technical-SEO checks (dependency-free, read-only HTTP GETs).
 *
 *   node scripts/seo/phase1-seo-check.mjs --base http://localhost:3100
 *   node scripts/seo/phase1-seo-check.mjs --base https://<preview>.vercel.app
 *
 * Verifies: robots.txt rules, sitemap hygiene, that every sitemap URL is
 * 200 + indexable + self-canonical on https://www.devvlt.com, 404s for
 * invalid slugs, 308s for legacy slug forms, noindex on empty-but-valid pages,
 * title hygiene/uniqueness, and that internal interview links are canonical.
 */
const args = process.argv.slice(2);
const BASE = (args[args.indexOf("--base") + 1] || "http://localhost:3100").replace(/\/$/, "");
const CANONICAL_HOST = "https://www.devvlt.com";

let passed = 0;
let failed = 0;
const failures = [];
function check(name, ok, detail = "") {
  if (ok) {
    passed++;
  } else {
    failed++;
    failures.push(`${name}${detail ? ` :: ${detail}` : ""}`);
  }
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${!ok && detail ? `  (${detail})` : ""}`);
}

async function get(path, { follow = false } = {}) {
  const res = await fetch(BASE + path, {
    redirect: follow ? "follow" : "manual",
    headers: { "user-agent": "devvlt-phase1-seo-check" },
  });
  const text = res.status >= 300 && res.status < 400 ? "" : await res.text();
  return { status: res.status, location: res.headers.get("location"), text };
}

function decodeEntities(s) {
  return s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}
const head = (html) => html.split("</head>")[0] || html;
function metaContent(html, name) {
  const re = new RegExp(`<meta[^>]+name="${name}"[^>]*>`, "gi");
  return [...head(html).matchAll(re)].map((m) => (m[0].match(/content="([^"]*)"/) || [])[1]);
}
function canonicalOf(html) {
  const m = head(html).match(/<link[^>]+rel="canonical"[^>]*>/i);
  return m ? decodeEntities((m[0].match(/href="([^"]*)"/) || [])[1] || "") : null;
}
function ogUrlOf(html) {
  const m = head(html).match(/<meta[^>]+property="og:url"[^>]*>/i);
  return m ? decodeEntities((m[0].match(/content="([^"]*)"/) || [])[1] || "") : null;
}
function titleOf(html) {
  const m = head(html).match(/<title>([^<]*)<\/title>/i);
  return m ? decodeEntities(m[1]) : null;
}
function hrefsOf(html) {
  return [...html.matchAll(/<a[^>]+href="([^"]+)"/gi)].map((m) => decodeEntities(m[1]));
}
const pathOf = (url) => url.replace(CANONICAL_HOST, "") || "/";

// ---------------------------------------------------------------- robots.txt
console.log("\n## robots.txt");
{
  const { status, text } = await get("/robots.txt");
  check("robots.txt 200", status === 200, `got ${status}`);
  check("Sitemap line on www host", text.includes(`Sitemap: ${CANONICAL_HOST}/sitemap.xml`));
  check("no non-www host in robots.txt", !/https:\/\/devvlt\.com/.test(text));
  // Crawler policy (SEO Phase 0, 2026-12-02; see lib/seo/robotsPolicy.ts).
  const groups = text.split(/\n\s*\n/);
  const groupOf = (bot) =>
    groups.find((g) => new RegExp(`^User-Agent: ${bot.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "im").test(g)) || "";
  // Training crawlers / tokens: Disallow: / site-wide.
  for (const bot of ["GPTBot", "ClaudeBot", "CCBot", "Google-Extended"]) {
    check(`training agent ${bot} Disallow: /`, /^Disallow: \/$/m.test(groupOf(bot)));
  }
  // Search and user-requested fetchers: allowed, private paths still disallowed.
  for (const bot of ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot"]) {
    const g = groupOf(bot);
    check(`search agent ${bot} allowed on /`, /^Allow: \/$/m.test(g) && !/^Disallow: \/$/m.test(g));
    check(`search agent ${bot} disallows /admin and /api`, /^Disallow: \/admin$/m.test(g) && /^Disallow: \/api$/m.test(g));
  }
  check("retired anthropic-ai / Claude-Web groups removed", !/User-Agent: (anthropic-ai|Claude-Web)/i.test(text));
  const star = groups.find((g) => /User-Agent: \*/i.test(g)) || "";
  for (const p of ["/admin", "/api", "/hub", "/ai", "/profile", "/billing", "/sign-in", "/sign-up", "/interview/by-profession/new"]) {
    check(`* disallows ${p}`, new RegExp(`Disallow: ${p.replace(/\//g, "\\/")}\\n`).test(star + "\n"));
  }
  for (const p of ["/", "/interview", "/blog"]) {
    check(`* does not disallow ${p}`, !new RegExp(`Disallow: ${p.replace(/\//g, "\\/")}\\n`).test(star + "\n"));
  }
}

// --------------------------------------------------------------- sitemap.xml
console.log("\n## sitemap.xml");
const sitemap = await get("/sitemap.xml");
check("sitemap.xml 200", sitemap.status === 200, `got ${sitemap.status}`);
const urlBlocks = [...sitemap.text.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
const locs = urlBlocks.map((b) => decodeEntities((b.match(/<loc>([^<]*)<\/loc>/) || [])[1] || ""));
const lastmods = urlBlocks.map((b) => (b.match(/<lastmod>([^<]*)<\/lastmod>/) || [])[1]).filter(Boolean);
console.log(`     ${locs.length} URLs, ${lastmods.length} with lastmod`);
check("sitemap has URLs", locs.length > 10, `${locs.length}`);
check("every <loc> on https://www.devvlt.com", locs.every((l) => l === CANONICAL_HOST || l.startsWith(CANONICAL_HOST + "/")), locs.find((l) => !l.startsWith(CANONICAL_HOST)));
check("no spaces/uppercase/%20 in <loc> paths", locs.every((l) => !/[A-Z\s]|%20/.test(pathOf(l))), locs.find((l) => /[A-Z\s]|%20/.test(pathOf(l))));
check("no duplicate <loc>", new Set(locs).size === locs.length);
check("no <changefreq>/<priority>", !/<changefreq>|<priority>/.test(sitemap.text));
check("no private paths in sitemap", locs.every((l) => !/\/(admin|api|hub|ai|profile|billing|sign-in|sign-up)(\/|$)|\/new$/.test(pathOf(l))));
{
  const now = Date.now();
  const fresh = lastmods.filter((d) => now - new Date(d).getTime() < 10 * 60 * 1000);
  check("no lastmod is generation time (\"now\")", fresh.length === 0, `${fresh.length} within 10 min of now`);
  check("lastmod values are valid dates", lastmods.every((d) => !isNaN(new Date(d).getTime())));
  const interviewWithLastmod = urlBlocks.filter((b) => /\/interview\//.test(b) && /<lastmod>/.test(b)).length;
  check("interview URLs carry data-derived lastmod", interviewWithLastmod > 0, `${interviewWithLastmod}`);
}

// -------------------------------- every sitemap URL: 200, index, self-canonical
console.log("\n## sitemap URLs: status, robots, canonical, title");
const pages = new Map(); // path -> html
const titles = new Map();
for (const loc of locs) {
  const path = pathOf(loc);
  const r = await get(path);
  pages.set(path, r.text);
  const robots = metaContent(r.text, "robots");
  const canonical = canonicalOf(r.text);
  const title = titleOf(r.text);
  const ok200 = r.status === 200;
  const okIndex = robots.length <= 1 && !(robots[0] || "").includes("noindex");
  const okCanon = canonical === loc;
  const og = ogUrlOf(r.text);
  const okOg = og === null || og === loc || og === loc + "/";
  const t = title || "";
  const okTitle = !!title && !/DevVlt\s*\|\s*DevVlt|\(20\d\d\)|%20/.test(t) && (t.match(/DevVlt/g) || []).length <= 1;
  check(`${path}`, ok200 && okIndex && okCanon && okOg && okTitle,
    [!ok200 && `status ${r.status}`, !okIndex && `robots=${robots.join("|")}`, !okCanon && `canonical=${canonical}`, !okOg && `og:url=${og}`, !okTitle && `title=${title}`].filter(Boolean).join("; "));
  if (title) titles.set(title, [...(titles.get(title) || []), path]);
}
const dupTitles = [...titles.entries()].filter(([, ps]) => ps.length > 1);
check("titles unique across sitemap URLs", dupTitles.length === 0, dupTitles.map(([t, ps]) => `"${t}": ${ps.join(", ")}`).join(" / "));

// ------------------------------------------------------- invalid slugs -> 404
console.log("\n## invalid slugs return 404 + noindex");
for (const path of [
  "/interview/language-specific/zzzz",
  "/interview/language-specific/zzzz/easy",
  "/interview/language-specific/html/zzzz",
  "/interview/language-specific/html/junior", // profession level on a language page
  "/interview/by-profession/zzzz",
  "/interview/by-profession/mobile/zzzz",
  "/interview/by-profession/frontend/easy", // language level on a profession page
  "/interview/difficulty/zzzz",
  "/interview/type/zzzz",
]) {
  const r = await get(path);
  const robots = metaContent(r.text, "robots");
  check(`${path} -> 404`, r.status === 404 && robots.length === 1 && robots[0].includes("noindex"), `status ${r.status}, robots=${robots.join("|")}`);
}

// Known pre-existing issue (not fixed in Phase 1, needs a middleware matcher
// change): any unknown path ending in ".js" skips clerkMiddleware and 500s.
{
  const r = await get("/interview/language-specific/zzzz.js");
  console.log(`INFO  /interview/language-specific/zzzz.js -> ${r.status} (known: .js paths bypass clerkMiddleware)`);
}

// ---------------------------------------------------- legacy forms -> 308
console.log("\n## legacy slug forms 308 to the canonical URL");
for (const [from, to] of [
  ["/interview/language-specific/HTML", "/interview/language-specific/html"],
  ["/interview/language-specific/Javascript", "/interview/language-specific/javascript"],
  ["/interview/language-specific/data%20analytics", "/interview/language-specific/data-analytics"],
  ["/interview/language-specific/data%20analytics/easy", "/interview/language-specific/data-analytics/easy"],
  ["/interview/language-specific/node.js", "/interview/language-specific/node"],
  ["/interview/language-specific/node.js/easy", "/interview/language-specific/node/easy"],
  ["/interview/language-specific/html/Easy", "/interview/language-specific/html/easy"],
  ["/interview/by-profession/Data%20Analytics", "/interview/by-profession/data-analytics"],
  ["/interview/by-profession/Data%20Analytics/junior", "/interview/by-profession/data-analytics/junior"],
  ["/interview/by-profession/Frontend", "/interview/by-profession/frontend"],
  ["/interview/difficulty/Easy", "/interview/difficulty/easy"],
  ["/interview/type/Technical", "/interview/type/technical"],
]) {
  const r = await get(from);
  const loc = r.location ? r.location.replace(/^https?:\/\/[^/]+/, "") : null;
  check(`${from} -> 308 ${to}`, r.status === 308 && loc === to, `status ${r.status}, location ${r.location}`);
}

// ---------------------------- valid-but-empty / thin pages: 200 + noindex,follow
// Fixtures must be genuinely below MIN_INDEXABLE_QUESTIONS (5). Verified
// 2026-12-02 (read-only counts): git/hard 3; type/behavioral 1;
// html/behavioral, mobile and data-analytics 0. next, angular, sql and backend were
// thin when this list was written; they now hold 50 questions each and are
// asserted as indexable content pages below instead.
console.log("\n## valid but empty/thin pages: 200, noindex, not in sitemap");
for (const path of [
  "/interview/language-specific/data-analytics",
  "/interview/language-specific/git/hard",
  "/interview/language-specific/html/behavioral",
  "/interview/by-profession/mobile/senior",
  "/interview/by-profession/data-analytics",
  "/interview/type/behavioral",
]) {
  const r = await get(path);
  const robots = metaContent(r.text, "robots");
  const ld = (r.text.match(/"@type":"FAQPage","mainEntity":\[\]/g) || []).length;
  check(`${path} 200 noindex,follow`, r.status === 200 && robots.length === 1 && robots[0] === "noindex, follow", `status ${r.status}, robots=${robots.join("|")}`);
  check(`${path} not in sitemap`, !locs.includes(CANONICAL_HOST + path));
  check(`${path} no empty FAQPage JSON-LD`, ld === 0);
}

// ------------------- content pages that graduated from thin: indexable + real content
// Not just "index, follow": the guest HTML must carry readable answers, so an
// accidental noindex OR an accidental gate that strips all answers both fail.
console.log("\n## indexable content pages (formerly thin): 200, index, in sitemap, answers visible");
for (const path of [
  "/interview/language-specific/next",
  "/interview/language-specific/angular",
  "/interview/language-specific/sql",
  "/interview/by-profession/backend",
]) {
  const r = await get(path);
  const robots = metaContent(r.text, "robots");
  const articles = (r.text.match(/<article\b/g) || []).length;
  const answers = (r.text.match(/Quick interview answer/g) || []).length;
  const emptyFaq = (r.text.match(/"@type":"FAQPage","mainEntity":\[\]/g) || []).length;
  check(`${path} 200 index,follow`, r.status === 200 && robots.length === 1 && robots[0] === "index, follow", `status ${r.status}, robots=${robots.join("|")}`);
  check(`${path} self-canonical`, canonicalOf(r.text) === CANONICAL_HOST + path, `canonical=${canonicalOf(r.text)}`);
  check(`${path} in sitemap`, locs.includes(CANONICAL_HOST + path));
  check(`${path} >= 5 questions rendered`, articles >= 5, `articles=${articles}`);
  check(`${path} guest sees free answers`, answers >= 1, `quick answers=${answers}`);
  check(`${path} no empty FAQPage JSON-LD`, emptyFaq === 0);
}

// ------------------------------------------- SEO Phase 2A quick-answer pilot
// Phase 2C-1 scopes (JS/TS/Python/Node Medium) activated 2026-12-07; Python
// logging is pending revision, so Python expects 7. Override for verification
// builds (e.g. rollback checks):
//   EXPECT_PREVIEWS="javascript/medium=8,next/medium=0"
console.log("\n## quick-answer preview pages (Phase 2A pilot + Phase 2C-1 scopes)");
const PREVIEW_EXPECTED = {
  "next/medium": 8,
  "react/medium": 0,
  "javascript/medium": 8,
  "typescript/medium": 8,
  "python/medium": 7,
  "node/medium": 8,
};
for (const pair of (process.env.EXPECT_PREVIEWS || "").split(",").map((s) => s.trim()).filter(Boolean)) {
  const [key, n] = pair.split("=");
  PREVIEW_EXPECTED[key.trim()] = Number(n);
}
for (const [path, expectedPreviews] of Object.entries(PREVIEW_EXPECTED).map(([k, n]) => [`/interview/language-specific/${k}`, n])) {
  const r = await get(path);
  const robots = metaContent(r.text, "robots");
  const description = metaContent(r.text, "description")[0] || "";
  const h1s = (r.text.match(/<h1\b/g) || []).length;
  const quick = (r.text.match(/Quick interview answer/g) || []).length;
  const note = (r.text.match(/Full explanation available with a free account/g) || []).length;
  check(`${path} 200`, r.status === 200, `status ${r.status}`);
  check(`${path} one robots meta (indexability gate unchanged)`, robots.length === 1, `robots=${robots.join("|")}`);
  check(`${path} self-canonical`, canonicalOf(r.text) === CANONICAL_HOST + path, `canonical=${canonicalOf(r.text)}`);
  check(`${path} single h1`, h1s === 1, `h1=${h1s}`);
  check(`${path} BreadcrumbList JSON-LD`, /"@type":"BreadcrumbList"/.test(r.text));
  check(`${path} no FAQPage from previews`, !/"@type":"FAQPage"/.test(r.text) || expectedPreviews === 0);
  check(`${path} ${expectedPreviews} quick answers in server HTML`, quick === expectedPreviews && note === expectedPreviews, `quick=${quick} note=${note}`);
  check(
    `${path} description matches guest access`,
    expectedPreviews > 0
      ? description.includes(`Read ${expectedPreviews} quick answers free`)
      : description.includes("Get detailed answers") && !description.includes("quick answers free"),
    description
  );
}

// Category hubs link to their level pages (the canonical home of previews).
console.log("\n## category hub -> level links (Phase 2C-1)");
for (const slug of [...new Set(Object.keys(PREVIEW_EXPECTED).map((k) => k.split("/")[0]))]) {
  const hub = `/interview/language-specific/${slug}`;
  const r = await get(hub);
  const robots = metaContent(r.text, "robots");
  check(`${hub} 200`, r.status === 200, `status ${r.status}`);
  check(`${hub} self-canonical`, canonicalOf(r.text) === CANONICAL_HOST + hub, `canonical=${canonicalOf(r.text)}`);
  check(`${hub} robots unchanged (index, follow)`, robots.length === 1 && robots[0] === "index, follow", `robots=${robots.join("|")}`);
  check(`${hub} single h1`, (r.text.match(/<h1\b/g) || []).length === 1);
  check(`${hub} "Browse by level" nav`, /questions by level"/.test(r.text));
  for (const level of ["easy", "medium", "hard"]) {
    const levelPath = `${hub}/${level}`;
    check(`${hub} links to ${levelPath}`, r.text.includes(`href="${levelPath}"`));
    if (PREVIEW_EXPECTED[`${slug}/${level}`] !== undefined) {
      check(`${levelPath} in sitemap`, locs.includes(CANONICAL_HOST + levelPath));
    }
  }
}

// ------------------------------------------- previously valuable URLs preserved
console.log("\n## valuable URLs preserved");
for (const path of [
  "/interview/language-specific/python",
  "/interview/language-specific/javascript/easy",
  "/interview/by-profession/sp",
  "/interview/by-profession/mulesoft/technical",
]) {
  const r = await get(path);
  const robots = metaContent(r.text, "robots");
  check(`${path} 200 + index`, r.status === 200 && robots[0] === "index, follow", `status ${r.status}, robots=${robots.join("|")}`);
  check(`${path} in sitemap`, locs.includes(CANONICAL_HOST + path));
}
{
  const r = await get("/interview/language-specific/python");
  const h1 = ((r.text.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "").replace(/<!--.*?-->/g, "").trim();
  check("python H1 uses display name", h1 === "Python Interview Questions", h1);
  const sp = await get("/interview/by-profession/sp");
  check("sp title uses display name", titleOf(sp.text) === "SharePoint Developer Interview Questions | DevVlt", titleOf(sp.text));
  const js = await get("/interview/language-specific/javascript");
  check("javascript title", titleOf(js.text) === "JavaScript Interview Questions | DevVlt", titleOf(js.text));
}

// ------------------------------------------------------------ 404 page robots
console.log("\n## 404 page");
{
  const r = await get("/zz-junk-123");
  const robots = metaContent(r.text, "robots");
  check("unknown path 404 with exactly one robots meta", r.status === 404 && robots.length === 1 && robots[0].includes("noindex"), `status ${r.status}, robots=${robots.join("|")}`);
}

// -------------------------------------------------------------- internal links
console.log("\n## internal links");
for (const extra of ["/interview", "/interview/language-specific", "/interview/by-profession", "/"]) {
  if (!pages.has(extra)) pages.set(extra, (await get(extra)).text);
}
const links = new Set();
let nonWwwAbsolute = 0;
for (const html of pages.values()) {
  for (const href of hrefsOf(html)) {
    if (/^https?:\/\/devvlt\.com/.test(href)) nonWwwAbsolute++;
    const p = href.replace(CANONICAL_HOST, "");
    if (p.startsWith("/interview/")) links.add(p.split("#")[0].split("?")[0]);
  }
}
check("no absolute links to non-www host", nonWwwAbsolute === 0, `${nonWwwAbsolute}`);
const badForm = [...links].filter((l) => /[A-Z\s]|%20/.test(l));
check("interview links use canonical lowercase slugs", badForm.length === 0, badForm.join(", "));
const broken = [];
for (const l of links) {
  // Auth-gated create forms: not crawlable (robots Disallow), status depends on Clerk.
  if (/\/new$/.test(l)) continue;
  const r = await get(l);
  if (r.status !== 200) broken.push(`${l} (${r.status})`);
}
console.log(`     checked ${links.size} distinct internal /interview links`);
check("internal /interview links resolve 200 (no redirect/404)", broken.length === 0, broken.join(", "));

console.log(`\n${passed} passed, ${failed} failed`);
if (failed) {
  console.log("\nFailures:\n- " + failures.join("\n- "));
  process.exit(1);
}
