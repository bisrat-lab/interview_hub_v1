#!/usr/bin/env node
/**
 * Phase 0 security regression checks (dependency-free, Node 18+).
 *
 * Runs black-box HTTP checks against a running production build:
 *   - protected routes reject anonymous and spoofed-crawler requests
 *   - public pages stay public (including for real crawler user agents)
 *   - third-party webhooks reach their signature-verifying handlers
 *   - guest pages never ship locked answers (HTML, RSC payload, JSON-LD)
 *   - privileged server actions reject direct invocation by action ID
 *
 * Usage:
 *   node scripts/security/phase0-security-check.mjs \
 *     --base http://localhost:3100 --next-dir .next
 *
 * Optional authenticated checks (copy the `__session` cookie from a browser
 * signed in as each account; never commit these values):
 *   USER_COOKIE='__session=...'  ADMIN_COOKIE='__session=...'  node ...
 *
 * The script only performs read requests and server-action calls that are
 * expected to be rejected before any database write. The one exception is
 * the free-editorial read, which performs a read-only lookup.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createHmac, randomUUID } from "node:crypto";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, all) => {
    if (cur.startsWith("--")) acc.push([cur.slice(2), all[i + 1]]);
    return acc;
  }, [])
);
// Prefer 127.0.0.1 over "localhost": Next forwards server actions to their
// owning worker using the request host, and some sandboxes cannot resolve it.
const BASE = (args.base || process.env.BASE_URL || "http://127.0.0.1:3100").replace(/\/$/, "");
const TIMEOUT_MS = Number(process.env.REQUEST_TIMEOUT_MS || 180000);
const NEXT_DIR = args["next-dir"] || ".next";
const USER_COOKIE = process.env.USER_COOKIE || "";
const ADMIN_COOKIE = process.env.ADMIN_COOKIE || "";

const GOOGLEBOT = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
const BROWSER = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const FAKE_OBJECT_ID = "000000000000000000000000";
const GUEST_FREE_QUESTION_COUNT = 8; // mirrors lib/access/freeTier.ts

let passed = 0;
let failed = 0;
let skipped = 0;
const failures = [];

function record(ok, name, detail = "") {
  if (ok) {
    passed++;
    console.log(`  PASS  ${name}${detail ? `  (${detail})` : ""}`);
  } else {
    failed++;
    failures.push(`${name}${detail ? `: ${detail}` : ""}`);
    console.log(`  FAIL  ${name}${detail ? `  (${detail})` : ""}`);
  }
}

function skip(name, why) {
  skipped++;
  console.log(`  SKIP  ${name}  (${why})`);
}

async function request(path, { method = "GET", ua = BROWSER, cookie = "", headers = {}, body, timeoutMs = TIMEOUT_MS } = {}) {
  try {
    const res = await fetch(BASE + path, {
      method,
      redirect: "manual",
      headers: { "user-agent": ua, ...(cookie ? { cookie } : {}), ...headers },
      body,
      signal: AbortSignal.timeout(timeoutMs),
    });
    const text = await res.text();
    return { status: res.status, location: res.headers.get("location") || "", text };
  } catch (err) {
    // Network errors/timeouts are reported as status 0 so checks fail visibly.
    return { status: 0, location: "", text: "", error: String(err?.cause?.code || err?.name || err) };
  }
}

const ADMIN_MARKERS = ["DevVlt Admin Dashboard", "DevVlt Admin"];

// ---------------------------------------------------------------------------
// Server action IDs (from the build output) — what an attacker can scrape.
// ---------------------------------------------------------------------------
function loadActionIds() {
  const ids = {};
  const chunksDir = join(NEXT_DIR, "static", "chunks");
  if (!existsSync(chunksDir)) return ids;
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else if (full.endsWith(".js")) {
        const src = readFileSync(full, "utf8");
        const re = /\("([0-9a-f]{40,})",\w+\.callServer,void 0,\w+\.findSourceMapURL,"([A-Za-z_$][\w$]*)"\)/g;
        let m;
        while ((m = re.exec(src))) ids[m[2]] = m[1];
      }
    }
  };
  walk(chunksDir);
  return ids;
}

async function callAction(id, actionArgs, cookie = "", path = "/") {
  return request(path, {
    method: "POST",
    cookie,
    headers: {
      "next-action": id,
      accept: "text/x-component",
      "content-type": "text/plain;charset=UTF-8",
      origin: BASE,
    },
    body: JSON.stringify(actionArgs),
  });
}

// ---------------------------------------------------------------------------
// RSC / HTML answer-leak analysis
// ---------------------------------------------------------------------------
function decodeFlight(html) {
  // Concatenate self.__next_f.push([1,"..."]) string chunks and unescape them.
  let out = "";
  const re = /self\.__next_f\.push\(\[1,"((?:[^"\\]|\\.)*)"\]\)/g;
  let m;
  while ((m = re.exec(html))) {
    try {
      out += JSON.parse(`"${m[1]}"`);
    } catch {
      /* ignore malformed chunk */
    }
  }
  return out;
}

function analyzeQuestionPayload(html) {
  const flight = decodeFlight(html);
  const answers = [...flight.matchAll(/"answer":"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
  const nonEmptyAnswers = answers.filter((a) => a.length > 0).length;
  const locked = (flight.match(/"isLocked":true/g) || []).length;

  // Every object flagged isLocked must carry no answer content of any kind.
  let lockedWithContent = 0;
  for (const m of flight.matchAll(/"isLocked":true/g)) {
    const start = flight.lastIndexOf('{"_id"', m.index);
    const objectText = flight.slice(start, m.index);
    // React serializes undefined as "$undefined"; anything else is content.
    const hasContent = (key) => new RegExp(`"${key}":"(?!\\$undefined")[^"]`).test(objectText);
    // Structured (v2) content: string fields and list fields must also be absent.
    const STRING_KEYS = ["answer", "codeExample", "description", "quickAnswer", "detailedExplanation",
      "codeLanguage", "codeExplanation", "realWorldExample"];
    const LIST_KEYS = ["commonMistakes", "followUpQuestions", "references"];
    const hasList = (key) => new RegExp(`"${key}":\\[(?!\\])`).test(objectText);
    // SEO Phase 2A quick-answer previews may carry quickAnswer, and nothing else.
    const isPreview = objectText.includes('"quickAnswerPreview":true');
    const stringKeys = isPreview ? STRING_KEYS.filter((k) => k !== "quickAnswer") : STRING_KEYS;
    if (stringKeys.some(hasContent) || LIST_KEYS.some(hasList)) {
      lockedWithContent++;
    }
  }

  // FAQPage JSON-LD Question entries (in the raw HTML script tags).
  const faqQuestions = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((m) => {
      try {
        return JSON.parse(m[1]);
      } catch {
        return null;
      }
    })
    .filter((j) => j && j["@type"] === "FAQPage")
    .reduce((n, j) => n + (Array.isArray(j.mainEntity) ? j.mainEntity.length : 0), 0);

  // IDs of question objects that ship a non-empty answer (unlocked for this viewer).
  const unlockedIds = new Set();
  const starts = [...flight.matchAll(/\{"_id":"([0-9a-f]{24})"/g)];
  starts.forEach((m, i) => {
    const objectText = flight.slice(m.index, i + 1 < starts.length ? starts[i + 1].index : undefined);
    if (!objectText.includes('"isLocked":true') && /"answer":"[^"]/.test(objectText)) unlockedIds.add(m[1]);
  });

  // Quick-answer previews: id -> keys present in the serialized object.
  const previews = new Map();
  for (const m of flight.matchAll(/"quickAnswerPreview":true/g)) {
    const start = flight.lastIndexOf('{"_id"', m.index);
    const end = flight.indexOf('"isLocked":true', m.index);
    const objectText = flight.slice(start, end === -1 ? undefined : end + '"isLocked":true'.length);
    const id = (objectText.match(/^\{"_id":"([0-9a-f]{24})"/) || [])[1];
    const keys = [...objectText.matchAll(/[{,]"(\w+)":/g)].map((k) => k[1]);
    if (id) previews.set(id, keys);
  }

  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("\n");

  return { totalAnswers: answers.length, nonEmptyAnswers, locked, lockedWithContent, faqQuestions, unlockedIds, previews, jsonLd };
}

// ---------------------------------------------------------------------------
async function main() {
  console.log(`Phase 0 security checks against ${BASE}\n`);

  // 1. Protected routes: anonymous + spoofed crawler UAs must be rejected identically.
  console.log("1) Protected routes (anonymous, fake Googlebot, fake Bingbot)");
  const protectedPaths = ["/admin", "/admin/posts", "/admin/users", "/admin/interview/new", "/hub", "/profile", "/billing", "/ai/job-prep"];
  for (const path of protectedPaths) {
    for (const [label, ua] of [["anonymous", BROWSER], ["fake Googlebot", GOOGLEBOT], ["fake Bingbot", "Mozilla/5.0 (compatible; bingbot/2.0)"]]) {
      const r = await request(path, { ua });
      const leakedAdmin = r.status === 200 && ADMIN_MARKERS.some((m) => r.text.includes(m));
      const ok = r.status !== 200 && !leakedAdmin;
      record(ok, `${label} ${path} rejected`, `status ${r.status}${r.location ? ` -> ${r.location.slice(0, 60)}` : ""}`);
    }
  }

  // 2. Protected API endpoints.
  console.log("\n2) Protected API endpoints (anonymous + fake Googlebot)");
  const apiChecks = [
    ["GET", `/api/interview/report/${FAKE_OBJECT_ID}`],
    ["GET", `/api/interview/session/${FAKE_OBJECT_ID}`],
    ["POST", "/api/interview/start"],
    ["POST", "/api/interview/answer"],
    ["POST", "/api/interview/end"],
    ["POST", "/api/stripe/checkout"],
    ["POST", "/api/stripe/portal"],
  ];
  for (const [method, path] of apiChecks) {
    for (const [label, ua] of [["anonymous", BROWSER], ["fake Googlebot", GOOGLEBOT]]) {
      const r = await request(path, { method, ua, headers: { "content-type": "application/json" }, body: method === "POST" ? "{}" : undefined });
      record(r.status !== 200, `${label} ${method} ${path} rejected`, `status ${r.status}`);
    }
  }

  // 3. Public pages stay public (no regression for visitors or real crawlers).
  console.log("\n3) Public pages remain accessible");
  const publicPaths = ["/", "/interview", "/interview/language-specific/javascript", "/interview/language-specific/javascript/easy", "/interview/by-profession/frontend", "/code-challenge", "/blog", "/pricing", "/robots.txt", "/sitemap.xml"];
  for (const path of publicPaths) {
    for (const [label, ua] of [["browser", BROWSER], ["Googlebot", GOOGLEBOT]]) {
      const r = await request(path, { ua });
      record(r.status === 200, `${label} ${path} is 200`, `status ${r.status}`);
    }
  }

  // 4. Webhooks.
  //    Clerk: public, and the handler must verify the Svix signature over the
  //    raw body. Valid events use an event type the handler ignores
  //    ("session.created"), so no database writes happen.
  //    Stripe: intentionally closed in this release (middleware -> 404).
  console.log("\n4) Webhooks");
  {
    const r = await request("/api/webhooks/clerk", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
    record(r.status === 400, "Clerk webhook: unsigned POST rejected by handler", `status ${r.status}`);
  }
  const secret = process.env.CLERK_WEBHOOK_SECRET || "";
  if (!secret.startsWith("whsec_")) {
    skip("Clerk webhook signature checks", "CLERK_WEBHOOK_SECRET not set (run with node --env-file=.env.local)");
  } else {
    const sign = (key, id, ts, body) =>
      "v1," + createHmac("sha256", Buffer.from(key.slice("whsec_".length), "base64")).update(`${id}.${ts}.${body}`).digest("base64");
    const send = (body, { key = secret, ts = Math.floor(Date.now() / 1000), sigBody = body } = {}) => {
      const id = `msg_${randomUUID()}`;
      return request("/api/webhooks/clerk", {
        method: "POST",
        headers: { "content-type": "application/json", "svix-id": id, "svix-timestamp": String(ts), "svix-signature": sign(key, id, ts, sigBody) },
        body,
      });
    };
    const ignored = JSON.stringify({ type: "session.created", object: "event", data: { id: "sess_phase0_probe", object: "session" } });
    // Raw JSON with an escaped character: only verifies if the handler checks the raw bytes.
    const escaped = '{"type":"session.created","object":"event","data":{"id":"sess_phase0_probe","object":"session","note":"a\\u0026b"}}';
    const wrongKey = "whsec_" + Buffer.from("not-the-real-secret-0123456789ab").toString("base64");

    let r = await send(ignored);
    record(r.status === 200, "Clerk webhook: valid signature accepted (ignored event type)", `status ${r.status}`);
    r = await send(escaped);
    record(r.status === 200, "Clerk webhook: raw-body verification (escaped JSON accepted)", `status ${r.status}`);
    r = await send(ignored.replace("sess_phase0_probe", "sess_tampered"), { sigBody: ignored });
    record(r.status === 400, "Clerk webhook: tampered body rejected", `status ${r.status}`);
    r = await send(ignored, { key: wrongKey });
    record(r.status === 400, "Clerk webhook: wrong signing secret rejected", `status ${r.status}`);
    r = await send(ignored, { ts: Math.floor(Date.now() / 1000) - 3600 });
    record(r.status === 400, "Clerk webhook: stale timestamp (replay) rejected", `status ${r.status}`);
  }
  {
    const r = await request("/api/stripe/webhook", { method: "POST", headers: { "content-type": "application/json", "stripe-signature": "t=1,v1=00" }, body: "{}" });
    record(r.status === 404, "Stripe webhook: closed in this release (middleware 404)", `status ${r.status}`);
  }

  // 5. Guest pages never ship locked answers.
  console.log("\n5) Premium answer leakage (guest)");
  const questionPages = [
    "/interview/language-specific/javascript",
    "/interview/language-specific/javascript/easy",
    "/interview/language-specific/react",
    // Newly in the sitemap (SEO Phase 0); stored under the legacy "Node.js" value.
    "/interview/language-specific/node",
    "/interview/language-specific/node/medium",
    "/interview/language-specific/next",
    "/interview/by-profession/frontend",
    "/interview/by-profession/frontend/senior",
    "/interview/by-profession/backend",
    "/interview/difficulty/easy",
    "/interview/type/technical",
  ];
  for (const path of questionPages) {
    for (const [label, ua] of [["guest", BROWSER], ["Googlebot", GOOGLEBOT]]) {
      const r = await request(path, { ua });
      if (r.status !== 200) {
        record(false, `${label} ${path} loads`, `status ${r.status}`);
        continue;
      }
      const a = analyzeQuestionPayload(r.text);
      const detail = `answers=${a.nonEmptyAnswers}/${a.totalAnswers} locked=${a.locked} faq=${a.faqQuestions}`;
      record(a.nonEmptyAnswers <= GUEST_FREE_QUESTION_COUNT, `${label} ${path}: <= ${GUEST_FREE_QUESTION_COUNT} answers in payload`, detail);
      record(a.lockedWithContent === 0, `${label} ${path}: locked questions carry no answer/code/description`, detail);
      record(a.faqQuestions <= GUEST_FREE_QUESTION_COUNT, `${label} ${path}: FAQ JSON-LD limited to free questions`, detail);
    }
  }

  // 5b. One category, one set of free answers: filter pages never unlock
  // questions the main category page keeps locked.
  console.log("\n5b) Guest free-answer consistency across routes");
  for (const [main, filters] of [
    ["/interview/language-specific/javascript", ["easy", "medium", "hard", "technical", "behavioral"]],
    ["/interview/by-profession/frontend", ["junior", "mid", "senior", "technical", "behavioral"]],
  ]) {
    const mainPage = await request(main, { ua: BROWSER });
    if (mainPage.status !== 200) {
      record(false, `${main} loads`, `status ${mainPage.status}`);
      continue;
    }
    const publicIds = analyzeQuestionPayload(mainPage.text).unlockedIds;
    record(publicIds.size <= GUEST_FREE_QUESTION_COUNT, `${main}: <= ${GUEST_FREE_QUESTION_COUNT} public IDs`, `public=${publicIds.size}`);
    const union = new Set(publicIds);
    for (const f of filters) {
      const r = await request(`${main}/${f}`, { ua: BROWSER });
      if (r.status !== 200) continue; // filter may not exist for this category
      const extra = [...analyzeQuestionPayload(r.text).unlockedIds].filter((id) => !publicIds.has(id));
      extra.forEach((id) => union.add(id));
      record(extra.length === 0, `${main}/${f}: unlocks only the category's public IDs`, extra.length ? `extra=${extra.join(",")}` : "");
    }
    record(union.size === publicIds.size, `${main}: all routes together expose the same public set`, `union=${union.size} public=${publicIds.size}`);
  }

  // 5c. Quick-answer previews (lib/access/quickAnswerPreview.ts): Phase 2A
  // pilot (Next.js Medium) + Phase 2C-1 scopes (JS/TS/Python/Node Medium,
  // activated 2026-12-07; Python logging still pending, so 7). Expected counts
  // can be overridden for verification builds, e.g. for a rollback check with
  // QUICK_ANSWER_PREVIEW_DISABLED_SCOPES set on the server:
  //   EXPECT_PREVIEWS="javascript/medium=8,next/medium=0"
  console.log("\n5c) Quick-answer previews (Next.js Medium pilot + Phase 2C-1 scopes)");
  {
    const PREVIEW_KEYS = ["_id", "question", "category", "level", "type", "likes", "quickAnswer", "answer", "quickAnswerPreview", "isLocked"];
    const LS = "/interview/language-specific";
    const expected = {
      "next/medium": 8,
      "react/medium": 0,
      "javascript/medium": 8, // Phase 2C-1: approved
      "typescript/medium": 8, // Phase 2C-1: approved
      "python/medium": 7, // Phase 2C-1: approved; logging (…de6c) pending revision
      "node/medium": 8, // Phase 2C-1: approved
    };
    for (const pair of (process.env.EXPECT_PREVIEWS || "").split(",").map((s) => s.trim()).filter(Boolean)) {
      const [key, n] = pair.split("=");
      expected[key.trim()] = Number(n);
    }
    console.log(`   expected previews: ${Object.entries(expected).map(([k, n]) => `${k}=${n}`).join(" ")}`);

    const categories = [...new Set(Object.keys(expected).map((k) => k.split("/")[0]))];
    // Type filter segments are limited to lib/seo/categories.ts QUESTION_TYPES (technical, behavioral).
    const extra = [`${LS}/next/technical`, `${LS}/next/easy`, `${LS}/javascript/technical`, `${LS}/python/hard`, `${LS}/node/technical`];
    const paths = [...Object.keys(expected).map((k) => `${LS}/${k}`), ...categories.map((c) => `${LS}/${c}`), ...extra];
    const pages = {};
    for (const path of paths) {
      const [browser, bot] = [await request(path, { ua: BROWSER }), await request(path, { ua: GOOGLEBOT })];
      if (browser.status !== 200 || bot.status !== 200) {
        record(false, `${path} loads`, `status ${browser.status}/${bot.status}`);
        continue;
      }
      const a = analyzeQuestionPayload(browser.text);
      const b = analyzeQuestionPayload(bot.text);
      pages[path] = { a, html: browser.text };
      record(a.previews.size <= GUEST_FREE_QUESTION_COUNT, `${path}: <= ${GUEST_FREE_QUESTION_COUNT} quick-answer previews`, `previews=${a.previews.size}`);
      record(
        // Only allow-listed keys (likes is absent on documents without it); quickAnswer + flags required.
        [...a.previews.values()].every((keys) => keys.every((k) => PREVIEW_KEYS.includes(k)) &&
          ["_id", "question", "quickAnswer", "quickAnswerPreview", "isLocked"].every((k) => keys.includes(k))),
        `${path}: preview objects carry only title/metadata + quickAnswer`
      );
      record(a.lockedWithContent === 0, `${path}: locked/preview objects carry no protected fields`);
      record(
        JSON.stringify([...a.previews.keys()].sort()) === JSON.stringify([...b.previews.keys()].sort()) &&
          JSON.stringify([...a.unlockedIds].sort()) === JSON.stringify([...b.unlockedIds].sort()),
        `${path}: spoofed Googlebot gets exactly the guest access`,
        `guest=${a.previews.size}/${a.unlockedIds.size} bot=${b.previews.size}/${b.unlockedIds.size}`
      );
      record(!/"quickAnswerPreview"/.test(a.jsonLd) && !/detailedExplanation|codeExample/.test(a.jsonLd), `${path}: JSON-LD has no preview/protected fields`);
    }

    for (const [key, n] of Object.entries(expected)) {
      const levelPath = `${LS}/${key}`;
      const page = pages[levelPath];
      if (!page) continue;
      const ids = [...page.a.previews.keys()].sort();
      const sections = (page.html.match(/Quick interview answer/g) || []).length;
      record(ids.length === n, `${levelPath}: ${n} quick-answer previews`, `previews=${ids.length}`);
      // Medium pages hold no fully free questions, so every quick-answer section is a preview.
      record(sections === n, `${levelPath}: ${n} quick answers in server HTML`, `sections=${sections}`);
      record(page.a.faqQuestions === 0, `${levelPath}: no FAQPage built from previews`, `faq=${page.a.faqQuestions}`);
      record(/Full explanation available with a free account/.test(page.html) === n > 0, `${levelPath}: free-account note ${n > 0 ? "rendered" : "absent"}`);
      // The category hub and its other routes share the one canonical set.
      const category = key.split("/")[0];
      const hub = pages[`${LS}/${category}`];
      if (hub) {
        record(JSON.stringify([...hub.a.previews.keys()].sort()) === JSON.stringify(ids), `${LS}/${category}: same canonical preview set as ${key}`);
        record(new RegExp(`href="${levelPath}"`).test(hub.html), `${LS}/${category}: links to ${levelPath}`);
        record(/free quick answers/.test(hub.html) === n > 0, `${LS}/${category}: level-link badge ${n > 0 ? "shown" : "absent"}`);
      }
      for (const path of extra.filter((p) => p.startsWith(`${LS}/${category}/`))) {
        if (!pages[path]) continue;
        const other = [...pages[path].a.previews.keys()];
        record(other.every((id) => ids.includes(id)), `${path}: previews are a subset of the canonical set`, `previews=${other.length}`);
      }
    }

    if (USER_COOKIE) {
      for (const [key, n] of Object.entries(expected)) {
        if (n === 0) continue;
        const path = `${LS}/${key}`;
        const r = await request(path, { cookie: USER_COOKIE });
        const a = analyzeQuestionPayload(r.text);
        record(r.status === 200 && a.locked === 0 && a.previews.size === 0 && /"detailedExplanation":"[^$]/.test(decodeFlight(r.text)),
          `signed-in ${path}: full answers, nothing locked`, `status ${r.status} locked=${a.locked}`);
      }
    } else {
      skip("signed-in quick-answer pages", "USER_COOKIE not set");
    }
  }

  // 6. Direct server-action invocation (anonymous + spoofed crawler).
  console.log("\n6) Direct server-action invocation");
  const ids = loadActionIds();
  const need = ["deleteUserPost", "updateStatus", "createInterview", "createProfessionInterview", "createBlog", "createUserInterview", "getPrimaryEditorialSolution"];
  const missing = need.filter((n) => !ids[n]);
  if (missing.length) {
    skip("server-action checks", `action IDs not found in ${NEXT_DIR} for: ${missing.join(", ")}`);
  } else {
    // Unique probe title: afterwards we verify it was never persisted.
    const PROBE = `Security regression probe ${Date.now()} - what is the event loop?`;
    const validQuestion = {
      question: PROBE,
      answer: "The event loop schedules callbacks from the task and microtask queues.",
      category: "javascript",
      level: "easy",
      type: "technical",
      interview: "language",
      createdBy: FAKE_OBJECT_ID,
      likes: 999999,
      status: "Approved",
    };
    // [action, args, target path, expectation]
    // Target paths: actions owned by a PUBLIC page are posted there, so the
    // request passes middleware and exercises the in-action guard directly.
    // Actions owned only by protected pages are posted to their owning route,
    // where middleware rejects them before the action runs. Non-execution is
    // additionally verified via the probe question below.
    const BLOG_SLUG_PATH = "/blog/the-ultimate-guide-to-using-chatgpt-like-a-pro-in-2025";
    // Middleware must answer unauthorized Server Action calls on protected
    // routes immediately with 401/403 (no hang, no success payload).
    const rejected = () => (r) => !/"success":true/.test(r.text) && (r.status === 401 || r.status === 403);
    const guardMessage = (re) => (r) => re.test(r.text) && !/"success":true/.test(r.text);
    const actionCases = [
      ["deleteUserPost", [FAKE_OBJECT_ID], "/admin/posts", rejected()],
      ["updateStatus", [FAKE_OBJECT_ID, "Approved"], "/admin/posts", rejected()],
      ["createInterview", [validQuestion], "/admin/interview/new", rejected()],
      ["createProfessionInterview", [validQuestion], "/admin/interview/new", rejected()],
      ["createUserInterview", [validQuestion], "/hub", rejected()],
      // createBlog is bundled into the public /blog/[slug] page: guard must hold.
      ["createBlog", [{ title: "Security regression test post", content: "test" }], BLOG_SLUG_PATH, guardMessage(/do not have permission/)],
      ["getPrimaryEditorialSolution", ["fibonacci-number", "javascript"], "/code-challenge", guardMessage(/Sign in to view the editorial/)],
      ["getPrimaryEditorialSolution", [{ $ne: null }, "javascript"], "/code-challenge", guardMessage(/Invalid request/)],
    ];
    // Likes are bundled into public question pages. The action throws
    // "User not authenticated" before any write; production masks the message,
    // so assert an error response (5xx + RSC error row) and no success payload.
    const authError = () => (r) => r.status >= 500 && /\n1:E\{/.test(r.text) && !/"success":true/.test(r.text);
    for (const name of ["updateLike", "updateRoleLike"]) {
      if (ids[name]) actionCases.push([name, [FAKE_OBJECT_ID], "/interview/language-specific/javascript/easy", authError()]);
      else skip(`anonymous ${name}`, `action ID not found in ${NEXT_DIR}`);
    }
    // AI-credit and account actions. Each checks the session before any credit
    // lookup, OpenAI call or write; on their owning (protected) routes the
    // middleware also answers 401 first. getUserCreditsAction is bundled on
    // public pages, so its in-action guard is exercised directly via "/".
    const creditCases = [
      ["generateJobPrep", [{ jobDescription: "probe", jobRole: "probe", yearsOfExperience: 1 }], "/ai/job-prep/history", rejected()],
      ["deleteJobPrepSession", [FAKE_OBJECT_ID], "/ai/job-prep/history", rejected()],
      ["getBillingDataAction", [], "/billing", rejected()],
      ["deleteResume", [FAKE_OBJECT_ID], "/profile/resumes", rejected()],
      ["getUserCreditsAction", [], "/", guardMessage(/must be logged in/)],
    ];
    for (const c of creditCases) {
      if (ids[c[0]]) actionCases.push(c);
      else skip(`anonymous ${c[0]}`, `action ID not found in ${NEXT_DIR}`);
    }
    for (const [name, actionArgs, path, check] of actionCases) {
      for (const [label, ua] of [["anonymous", BROWSER], ["fake Googlebot", GOOGLEBOT]]) {
        const r = await request(path, {
          method: "POST",
          ua,
          headers: { "next-action": ids[name], accept: "text/x-component", "content-type": "text/plain;charset=UTF-8", origin: BASE },
          body: JSON.stringify(actionArgs),
          timeoutMs: 15000,
        });
        record(check(r), `${label} ${name}(${JSON.stringify(actionArgs).slice(0, 40)}…) via ${path} rejected`, `status ${r.status}${r.error ? ` ${r.error}` : ""}`);
      }
    }
    // Forwarding path: admin action posted to a public route ("/"). Next.js
    // forwards it to the owning admin route, where middleware rejects it.
    // Must respond (no hang) and never succeed.
    for (const name of ["deleteUserPost", "createInterview"]) {
      const r = await request("/", {
        method: "POST",
        headers: { "next-action": ids[name], accept: "text/x-component", "content-type": "text/plain;charset=UTF-8", origin: BASE },
        body: JSON.stringify(name === "deleteUserPost" ? [FAKE_OBJECT_ID] : [validQuestion]),
        timeoutMs: 20000,
      });
      record(r.status !== 0 && !/"success":true/.test(r.text), `anonymous ${name} via / (forwarded) rejected without hanging`, `status ${r.status}${r.error ? ` ${r.error}` : ""}`);
    }
    // The probe question must not have been created by any of the calls above.
    const easy = await request("/interview/language-specific/javascript/easy");
    record(easy.status === 200 && !easy.text.includes(PROBE), "probe question was never persisted (createInterview did not execute)", `status ${easy.status}`);
    // Free editorial still works for guests (read-only lookup).
    const free = await callAction(ids.getPrimaryEditorialSolution, ["reverse-string", "javascript"], "", "/code-challenge");
    record(/"success":true/.test(free.text), "anonymous free editorial (reverse-string) allowed", `status ${free.status}`);
  }

  // 7. Optional authenticated checks.
  console.log("\n7) Authenticated checks");
  if (!USER_COOKIE) {
    skip("signed-in user checks", "set USER_COOKIE to run");
  } else {
    const admin = await request("/admin", { cookie: USER_COOKIE });
    record(admin.status !== 200, "ordinary user /admin rejected", `status ${admin.status}`);
    const page = await request("/interview/language-specific/javascript", { cookie: USER_COOKIE });
    const a = analyzeQuestionPayload(page.text);
    record(page.status === 200 && a.locked === 0, "ordinary user sees all answers (no locked questions)", `locked=${a.locked} answers=${a.nonEmptyAnswers}`);
    if (ids.deleteUserPost) {
      const r = await callAction(ids.deleteUserPost, [FAKE_OBJECT_ID], USER_COOKIE);
      record(/do not have permission/.test(r.text), "ordinary user deleteUserPost rejected", `status ${r.status}`);
    }
  }
  if (!ADMIN_COOKIE) {
    skip("administrator checks", "set ADMIN_COOKIE to run");
  } else {
    const admin = await request("/admin", { cookie: ADMIN_COOKIE });
    record(admin.status === 200, "administrator /admin allowed", `status ${admin.status}`);
    if (ids.updateStatus) {
      const r = await callAction(ids.updateStatus, [FAKE_OBJECT_ID, "Approved"], ADMIN_COOKIE);
      record(/Post not found/.test(r.text), "administrator updateStatus authorized (reaches lookup)", `status ${r.status}`);
    }
  }

  console.log(`\nResult: ${passed} passed, ${failed} failed, ${skipped} skipped`);
  if (failures.length) {
    console.log("\nFailures:");
    for (const f of failures) console.log(`  - ${f}`);
  }
  process.exit(failed ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
