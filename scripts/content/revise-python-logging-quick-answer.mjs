#!/usr/bin/env node
/**
 * SEO Phase 2C-1 — controlled revision of ONE quick answer:
 * Python Medium "How do you use logging instead of print for production
 * diagnostics?" (6b04606cbfcc7d8e90cfde6c), editorial decision: Revise.
 *
 * Dry run by default (read-only). Writing requires BOTH flags:
 *   --apply --confirm 6b04606cbfcc7d8e90cfde6c
 * and is meant to be run by an authorized operator, first against staging,
 * then production, with MONGODB_URL pointing at the intended database.
 *
 *   node --env-file=.env.local scripts/content/revise-python-logging-quick-answer.mjs            # dry run
 *   node --env-file=.env.local scripts/content/revise-python-logging-quick-answer.mjs --apply --confirm 6b04606cbfcc7d8e90cfde6c
 *
 * Safety:
 * - Touches only this _id, and only the `quickAnswer` field (reviewStatus,
 *   answer and all other fields are left as they are).
 * - Refuses to write unless the stored text still matches the originally
 *   reviewed fingerprint (nobody edited it in the meantime), and the update
 *   filter includes the old text (no lost update if it changes mid-run).
 * - Re-checks the content rules from lib/validations.ts (length, not equal to
 *   `answer`, `detailedExplanation` not equal to it).
 * - Writes a JSON backup of the full document before the update.
 * - Idempotent: if the revised text is already stored it reports that and exits.
 *
 * This does NOT make the answer public. It stays in `pending` in
 * lib/access/quickAnswerPreview.ts until an editor re-reviews the saved text
 * and the new fingerprint printed here is moved into `approved`.
 */
import { MongoClient, ObjectId } from "mongodb";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const QUESTION_ID = "6b04606cbfcc7d8e90cfde6c";
const ORIGINAL_SHA256 = "438b4ea1a47fae3fd2497b2a7a977dd4f6dbfce471870a718fc8e8e9415368f2";
const REVISED_TEXT =
  "Python's logging module records diagnostic messages with severity levels, timestamps, and configurable handlers. Unlike print, it can send messages to files or centralized logging systems and filter them by level. I log useful context without exposing passwords or tokens, and I use logger.exception() inside exception handlers when I need a traceback.";
const REVISED_SHA256 = "9d91843dea9b245916781758dd8eabd32b22ef74c08a9aeea80f77354ae2838a";

const norm = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const sha = (s) => createHash("sha256").update(norm(s), "utf8").digest("hex");

const args = process.argv.slice(2);
const apply = args.includes("--apply");
const confirm = args[args.indexOf("--confirm") + 1];

function fail(msg) {
  console.error(`ABORT: ${msg}`);
  process.exit(1);
}

if (sha(REVISED_TEXT) !== REVISED_SHA256) fail("revised text in this script does not match its recorded fingerprint");
if (REVISED_TEXT.length > 1200) fail("revised text exceeds the 1200-character quickAnswer limit");
if (apply && confirm !== QUESTION_ID) fail(`--apply requires --confirm ${QUESTION_ID}`);
if (!process.env.MONGODB_URL) fail("MONGODB_URL is not set");

const client = await new MongoClient(process.env.MONGODB_URL).connect();
try {
  const col = client.db("interview_hub").collection("interviewquestions");
  const doc = await col.findOne({ _id: new ObjectId(QUESTION_ID) });
  if (!doc) fail(`question ${QUESTION_ID} not found`);
  console.log(`Database host: ${new URL(process.env.MONGODB_URL.replace(/^mongodb(\+srv)?:/, "http:")).host}`);
  console.log(`Question: ${doc.question}`);
  console.log(`Category/level: ${doc.category} / ${doc.level}  reviewStatus=${doc.reviewStatus}  contentVersion=${doc.contentVersion}`);
  console.log(`Stored fingerprint:  ${sha(doc.quickAnswer)}`);
  console.log(`Revised fingerprint: ${REVISED_SHA256}`);

  if (sha(doc.quickAnswer) === REVISED_SHA256) {
    console.log("Already revised: stored text matches the revised text. Nothing to do.");
    process.exit(0);
  }
  if (String(doc.category).toLowerCase() !== "python" || String(doc.level).toLowerCase() !== "medium") {
    fail("question is no longer Python / medium");
  }
  if (sha(doc.quickAnswer) !== ORIGINAL_SHA256) {
    fail("stored quickAnswer no longer matches the originally reviewed text; re-review before changing it");
  }
  if (norm(REVISED_TEXT).toLowerCase() === norm(doc.answer).toLowerCase()) fail("revised text repeats the full answer");
  if (norm(doc.detailedExplanation).toLowerCase() === norm(REVISED_TEXT).toLowerCase()) fail("detailedExplanation would repeat the quick answer");

  console.log(`\nCurrent:\n  ${doc.quickAnswer}\nRevised:\n  ${REVISED_TEXT}\n`);
  if (!apply) {
    console.log("Dry run only. No changes made. Re-run with --apply --confirm " + QUESTION_ID + " to write.");
    process.exit(0);
  }

  const dir = path.resolve("backups");
  mkdirSync(dir, { recursive: true });
  const backup = path.join(dir, `quickAnswer-${QUESTION_ID}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  writeFileSync(backup, JSON.stringify(doc, null, 2));
  console.log(`Backup written: ${backup}`);

  const res = await col.updateOne(
    { _id: doc._id, quickAnswer: doc.quickAnswer },
    { $set: { quickAnswer: REVISED_TEXT } }
  );
  if (res.modifiedCount !== 1) fail(`update did not apply (matched=${res.matchedCount}); the document changed during the run`);

  const after = await col.findOne({ _id: doc._id }, { projection: { quickAnswer: 1 } });
  if (sha(after.quickAnswer) !== REVISED_SHA256) fail("post-write fingerprint mismatch");
  console.log(`Updated. New stored fingerprint: ${sha(after.quickAnswer)}`);
  console.log("The question stays locked for guests until the editor re-reviews this text and the fingerprint is approved.");
} finally {
  await client.close();
}
