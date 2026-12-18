import "server-only";

import { createHash } from "node:crypto";
import { taxonomyKey } from "@/lib/interview/taxonomy";
import { isStrictGuestAccessPolicy } from "@/lib/access/guestAccessPolicy";
import type { QuestionModelKind } from "@/lib/data/questionQuery";

/**
 * Hybrid Quick-Answer previews (server-only). SEO Phase 2A pilot, extended in
 * Phase 2C-1 with per-scope switches and a pending-approval list.
 *
 * Lets anonymous visitors read the `quickAnswer` (and nothing else from the
 * answer) of a small, explicitly reviewed set of questions. Everything else
 * keeps the existing access model (lib/access/freeTier.ts): the category's
 * fully-free questions stay fully free, the rest stay locked, and signed-in
 * users see everything.
 *
 * Why an explicit allowlist: every candidate question in MongoDB still has
 * `reviewStatus: "draft"`, and `reviewStatus` has never gated visibility
 * (docs/QUESTION_CONTENT_MIGRATION.md, "open decisions"). So eligibility is
 * decided here, per question ID, together with a SHA-256 fingerprint of the
 * exact quick-answer text that was reviewed. If the stored quickAnswer is
 * edited, removed, or the question moves level/category, the fingerprint or
 * scope check fails and the question silently falls back to locked until it
 * is re-reviewed and the fingerprint updated here.
 *
 * Only `approved` entries of an enabled scope can ever be served. `pending`
 * entries are proposals awaiting editorial sign-off
 * (docs/SEO_PHASE2C1_EDITORIAL_REVIEW.md): they are never read from the
 * database and never selected, whatever the scope's `enabled` flag says.
 *
 * Switches (any one of them turns previews off; none touches MongoDB):
 * - Everything:   `enabled: false` on QUICK_ANSWER_PREVIEW_PILOT (redeploy), or
 *                 env QUICK_ANSWER_PREVIEW_PILOT=off (restart), or the strict
 *                 guest access policy, env GUEST_ACCESS_POLICY=strict
 *                 (lib/access/guestAccessPolicy.ts).
 * - One scope:    `enabled: false` on that scope (redeploy), or list its `id` in
 *                 env QUICK_ANSWER_PREVIEW_DISABLED_SCOPES, comma-separated
 *                 (restart), e.g. "interview:javascript:medium".
 * - One question: remove its entry from `approved` (redeploy).
 */

export const QUICK_ANSWER_PREVIEW_MAX_PER_SCOPE = 8;

export interface QuickAnswerPreviewApproval {
  /** Question `_id` (24-hex string). */
  id: string;
  /** sha256 of the reviewed quickAnswer, whitespace-collapsed and trimmed (fingerprintQuickAnswer). */
  quickAnswerSha256: string;
  /** Topic the question covers; documents the coverage decision. */
  topic: string;
}

export interface QuickAnswerPreviewScope {
  /** Stable ID used by the per-scope env kill switch: "<model>:<slug>:<level>". */
  id: string;
  model: QuestionModelKind;
  /** Canonical dbCategory from the category registry (compared case-insensitively). */
  dbCategory: string;
  /** Stored level value (compared case-insensitively). */
  level: string;
  /** The level page this scope was approved for (its canonical preview home). */
  path: string;
  /** Per-scope switch. A disabled scope previews nothing and causes no DB read. */
  enabled: boolean;
  /** Editorially approved entries: the only ones that can be served (max 8 are used). */
  approved: readonly QuickAnswerPreviewApproval[];
  /** Proposed entries awaiting editorial approval. Never served. */
  pending?: readonly QuickAnswerPreviewApproval[];
  note: string;
}

export interface QuickAnswerPreviewPilot {
  enabled: boolean;
  reviewedOn: string;
  scopes: readonly QuickAnswerPreviewScope[];
}

export const QUICK_ANSWER_PREVIEW_PILOT: QuickAnswerPreviewPilot = {
  enabled: true,
  reviewedOn: "2026-12-02",
  scopes: [
    {
      id: "interview:react:medium",
      model: "interview",
      dbCategory: "React",
      level: "medium",
      path: "/interview/language-specific/react/medium",
      enabled: true,
      // All 57 React Medium questions are legacy documents (no quickAnswer,
      // no contentVersion). Legacy `answer` text must never be shown as a
      // quick answer, so nothing qualifies until quick answers are written
      // and reviewed.
      approved: [],
      note: "No eligible questions: no React Medium document has a quickAnswer.",
    },
    {
      id: "interview:next:medium",
      model: "interview",
      dbCategory: "Next.js",
      level: "medium",
      path: "/interview/language-specific/next/medium",
      enabled: true,
      // 8 of 20 Next.js Medium quick answers, chosen for accuracy against
      // current Next.js behaviour and for distinct topic coverage. Excluded
      // candidates and reasons: docs/SEO_PHASE2A_HYBRID_PREVIEW_REPORT.md.
      approved: [
        { id: "6b04693f3c4b66606bbf94e0", quickAnswerSha256: "562df8498c33057051fb8be2d143393d06a17dbea0eee15facd1f38d88cee3a4", topic: "server-client-boundary" },
        { id: "6b04693f3c4b66606bbf94e2", quickAnswerSha256: "5430d50eb178e2f1033fc3661f30aebfe6bae552fe8ada99efedc7386e899d5e", topic: "server-action-security" },
        { id: "6b04693f3c4b66606bbf94e4", quickAnswerSha256: "ba2aa7dae1589db16e97a0d9d6f6af4e4bca15f9ddee3ceb832cebfbe423da33", topic: "cache-invalidation" },
        { id: "6b04693f3c4b66606bbf94e6", quickAnswerSha256: "cce5d797aee0bdcd82aa80dfe9c4aecaab8359136817f804fc62b5c4ff9437f3", topic: "streaming-suspense" },
        { id: "6b04693f3c4b66606bbf94e7", quickAnswerSha256: "b1d168a47a39bac43e525bc20e9fed40444ad2ad91288cc90df5d5ac0389196b", topic: "parallel-fetching" },
        { id: "6b04693f3c4b66606bbf94e8", quickAnswerSha256: "70a8d3e1c8d756e1e8f9531f7d951c213a59e94047f2298b11ef7161ca12cffd", topic: "query-parameters" },
        { id: "6b04693f3c4b66606bbf94eb", quickAnswerSha256: "34b29d2129935e2c9e88da3685b72548ac86acbf376f899b36f9a4b2ec6a4fa8", topic: "dynamic-metadata" },
        { id: "6b04693f3c4b66606bbf94f1", quickAnswerSha256: "6d73bfb771947e02a860a02e8ba28d4e570e2f1154d5ee813f8b4f5b40fdb27d", topic: "hydration" },
      ],
      note: "Reviewed pilot allowlist; MongoDB reviewStatus for these records is still 'draft'.",
    },

    // --- SEO Phase 2C-1: editorially approved (activation 2026-12-07) ----------
    // Proposed in docs/SEO_PHASE2C1_EDITORIAL_REVIEW.md; decisions applied in
    // docs/SEO_PHASE2C1_ACTIVATION_REPORT.md. 31 of 32 approved. The Python
    // logging answer (…de6c) was marked Revise: it stays in `pending` (never
    // served or read) until its revised text is saved, re-reviewed and its new
    // fingerprint is approved (activation report §3).
    {
      id: "interview:javascript:medium",
      model: "interview",
      dbCategory: "Javascript",
      level: "medium",
      path: "/interview/language-specific/javascript/medium",
      enabled: true,
      approved: [
        { id: "6b05c89818f08f55fb973ffe", quickAnswerSha256: "b337109cc9907a52edbd39d816bcca1ee0325f0822d6626d72a1e84042096af8", topic: "closures-scope" },
        { id: "6b05c89818f08f55fb973fff", quickAnswerSha256: "73c6021f9229b6279325dfe0ce07475d6c3f4c4ec9c0c5012298f6f07ee7900f", topic: "this-binding" },
        { id: "6b05c89818f08f55fb974001", quickAnswerSha256: "e1d2113965bcd6f100f040ce2b6ac64dadd724d143864a0d6f12355442b8b158", topic: "prototype-chain" },
        { id: "6b05c89818f08f55fb974003", quickAnswerSha256: "dfc3b7961632d288b7d8a35124846b0dda9c274bd07a508c3f9f518bc44f4697", topic: "dom-event-propagation" },
        { id: "6b05c89818f08f55fb974008", quickAnswerSha256: "659a3a360b035d3ad9269fa9753cd6c82c0dbcd42b236a6061c248715ca81e93", topic: "event-loop" },
        { id: "6b05c89818f08f55fb974005", quickAnswerSha256: "3b94fad3936883d5292f89de34dbc66a72b4a52d7e5f676ceb74bc0a66c13c9e", topic: "promise-combinators" },
        { id: "6b05c89818f08f55fb974004", quickAnswerSha256: "3b3db90795223d30db3a7e8d75d770a623cf5b3221e9d25f36df7c70bd996626", topic: "debounce-throttle" },
        { id: "6b05c89818f08f55fb974006", quickAnswerSha256: "9a9e2aaf001bfc334e6fce346ce51938b6711d916979b69c6af5edebbf66a6e3", topic: "fetch-error-handling" },
      ],
      pending: [],
      note: "Phase 2C-1: 8 approved (editorial decision recorded 2026-12-07). MongoDB reviewStatus is still 'draft'.",
    },
    {
      id: "interview:typescript:medium",
      model: "interview",
      dbCategory: "TypeScript",
      level: "medium",
      path: "/interview/language-specific/typescript/medium",
      enabled: true,
      approved: [
        { id: "6afb56d3c22a4ae56efca37a", quickAnswerSha256: "0ff3b93363df7605d886b7241e6bf6082e36f26e655a976d5e6e184b4c2b1886", topic: "structural-typing" },
        { id: "6afb56d3c22a4ae56efca391", quickAnswerSha256: "5a35afebc5b0f95f4f1cbfe861979f15791a97da8d3711a69699bc53bce91069", topic: "exhaustive-unions" },
        { id: "6afb56d3c22a4ae56efca379", quickAnswerSha256: "35bdffbd80b04dd862df2879c7e66dbd174bff4d5a64f9280d289f19e9d6f285", topic: "as-const-satisfies" },
        { id: "6afb56d3c22a4ae56efca384", quickAnswerSha256: "3eae0d9ee7dffbdd70dfa722836cd5d7dc5cf2951901e5c65a0617cc979f0ba6", topic: "keyof-indexed-access" },
        { id: "6afb56d3c22a4ae56efca390", quickAnswerSha256: "dd9c94a396101d2719085ff3483d78ba17c8e393b648db457f12bc7db6c3d4a6", topic: "object-narrowing" },
        { id: "6afb56d3c22a4ae56efca396", quickAnswerSha256: "fa71bf6e9a289d00a7a630d074beeadc26ed0342b610d8c7e880f726ddd6a485", topic: "object-keys-typing" },
        { id: "6afb56d3c22a4ae56efca38b", quickAnswerSha256: "bba4edb71cb9bc347e963718af04b8d602cb77c2554790799495a9ae5bf130b0", topic: "record-index-signature" },
        { id: "6afb56d3c22a4ae56efca395", quickAnswerSha256: "74649c2d5272c3e6e737a958681c1233811d9c0bcd905c6bee04aefcfcc66e42", topic: "async-error-typing" },
      ],
      pending: [],
      note: "Phase 2C-1: 8 approved (editorial decision recorded 2026-12-07). MongoDB reviewStatus is still 'draft'.",
    },
    {
      id: "interview:python:medium",
      model: "interview",
      dbCategory: "Python",
      level: "medium",
      path: "/interview/language-specific/python/medium",
      enabled: true,
      approved: [
        { id: "6b04606cbfcc7d8e90cfde5c", quickAnswerSha256: "28d617c4ba6cf43c47f20bb940f52e4b3fc6cbc1619ac6158b3cf0b8ff099477", topic: "mutable-defaults" },
        { id: "6b04606cbfcc7d8e90cfde5f", quickAnswerSha256: "1c7088aa9b9090b6efb3604fdac4857d3d3438becbfdb620efc331fc6e10b2c4", topic: "decorators" },
        { id: "6b04606cbfcc7d8e90cfde5e", quickAnswerSha256: "a0de948d3edb396b9cd401c36dfa2a6704b8b0d10aa90b0bd209ae623b2852b2", topic: "iterators-generators" },
        { id: "6b04606cbfcc7d8e90cfde66", quickAnswerSha256: "7ed0edca7829c8da02be9a2090bd9a2f7e15a74f8a355447a95c6435927c172f", topic: "concurrency-models" },
        { id: "6b04606cbfcc7d8e90cfde6d", quickAnswerSha256: "c770eda12e4a04a4eed29dac1f31b2bc419522943e11463f2ae85d507dc16449", topic: "sql-injection" },
        { id: "6b04606cbfcc7d8e90cfde63", quickAnswerSha256: "d9449be9ae1a15384dc2224f0f2765b2b6f2a062124ac84fcb44505466f46fd2", topic: "dataclasses" },
        { id: "6b04606cbfcc7d8e90cfde62", quickAnswerSha256: "09a05c60352050c5e067789a4c56da99179af00efdb6ef6fa0a683d49594a9cd", topic: "method-types" },
      ],
      pending: [
        { id: "6b04606cbfcc7d8e90cfde6c", quickAnswerSha256: "438b4ea1a47fae3fd2497b2a7a977dd4f6dbfce471870a718fc8e8e9415368f2", topic: "logging" },
      ],
      note: "Phase 2C-1: 7 approved (editorial decision recorded 2026-12-07); logging (…de6c) marked Revise and stays pending. MongoDB reviewStatus is still 'draft'.",
    },
    {
      id: "interview:node:medium",
      model: "interview",
      dbCategory: "Node",
      level: "medium",
      path: "/interview/language-specific/node/medium",
      enabled: true,
      approved: [
        { id: "6b0464233c4b66606bbf94ad", quickAnswerSha256: "d411b64645930c999143cc164caf7667652cb442f92b7afde75141036debad4e", topic: "scheduling-queues" },
        { id: "6b0464233c4b66606bbf94b9", quickAnswerSha256: "e39948cd41e060bc42fee7ab2c132444d0fbc39b2108de71af8e4bdcda87f709", topic: "cpu-bound-work" },
        { id: "6b0464233c4b66606bbf94b0", quickAnswerSha256: "8be0140d8f851e9cf2a2ab9aaa137ad91c39e48768b8220b360c7ea64160d3e3", topic: "streams-backpressure" },
        { id: "6b0464233c4b66606bbf94b6", quickAnswerSha256: "75b8792cdf32f1b3acd9a63dbcce95015d8cec781a7ef95b6f2ce600674e0b3f", topic: "graceful-shutdown" },
        { id: "6b0464233c4b66606bbf94ba", quickAnswerSha256: "91ddc37144f1a1dcbc9c3e53181a4be32747dfbc0bcf0245bf1598869de0be55", topic: "path-traversal" },
        { id: "6b0464233c4b66606bbf94b5", quickAnswerSha256: "a4e76ccee5d47a5f22425df11385718752584f2b554eb97fa85755d1199621cd", topic: "child-processes" },
        { id: "6b0464233c4b66606bbf94be", quickAnswerSha256: "f7092650c19ba0e0f902840eede63af29a78d3ddefc7b8666b1ecb6fbf4fc15d", topic: "unhandled-rejections" },
        { id: "6b0464233c4b66606bbf94b8", quickAnswerSha256: "0aabff092f343a4c4391cd452f401da3b53d1f8782ff31f225ee81748d1808a3", topic: "async-context" },
      ],
      pending: [],
      note: "Phase 2C-1: 8 approved (editorial decision recorded 2026-12-07). MongoDB reviewStatus is still 'draft'.",
    },
  ],
};

/**
 * Runtime kill switch on top of the code flag. Read per call (server env, not inlined).
 * The strict guest access policy (lib/access/guestAccessPolicy.ts) also turns
 * every preview off, without touching the approval lists below.
 */
export function isQuickAnswerPreviewPilotEnabled(
  pilot: QuickAnswerPreviewPilot = QUICK_ANSWER_PREVIEW_PILOT,
  env: Record<string, string | undefined> = process.env
): boolean {
  if (!pilot.enabled) return false;
  if (isStrictGuestAccessPolicy(env)) return false;
  const flag = env.QUICK_ANSWER_PREVIEW_PILOT?.trim().toLowerCase();
  return !(flag === "off" || flag === "false" || flag === "0" || flag === "disabled");
}

/** Scope IDs switched off at runtime via QUICK_ANSWER_PREVIEW_DISABLED_SCOPES (comma-separated). */
export function getEnvDisabledScopeIds(env: Record<string, string | undefined> = process.env): ReadonlySet<string> {
  const raw = env.QUICK_ANSWER_PREVIEW_DISABLED_SCOPES ?? "";
  return new Set(raw.split(",").map((id) => id.trim().toLowerCase()).filter(Boolean));
}

/** A scope serves previews only when its code flag is on and the env does not disable it. */
export function isQuickAnswerPreviewScopeEnabled(
  scope: QuickAnswerPreviewScope,
  env: Record<string, string | undefined> = process.env
): boolean {
  return scope.enabled && !getEnvDisabledScopeIds(env).has(scope.id.toLowerCase());
}

export function normalizeQuickAnswer(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const text = value.replace(/\s+/g, " ").trim();
  return text.length > 0 ? text : null;
}

export function fingerprintQuickAnswer(value: string): string {
  return createHash("sha256").update(value.replace(/\s+/g, " ").trim(), "utf8").digest("hex");
}

/** Enabled scopes of the pilot that apply to a category (empty when the pilot is off or the category has none). */
export function getPilotScopes(
  model: QuestionModelKind,
  dbCategory: string,
  pilot: QuickAnswerPreviewPilot = QUICK_ANSWER_PREVIEW_PILOT,
  enabled: boolean = isQuickAnswerPreviewPilotEnabled(pilot),
  env: Record<string, string | undefined> = process.env
): QuickAnswerPreviewScope[] {
  if (!enabled) return [];
  const key = taxonomyKey(dbCategory);
  return pilot.scopes.filter(
    (scope) => scope.model === model && taxonomyKey(scope.dbCategory) === key && isQuickAnswerPreviewScopeEnabled(scope, env)
  );
}

/**
 * Question IDs the pilot could ever preview for a category (used to narrow the
 * DB read). Approved entries of enabled scopes only: pending IDs are never read.
 */
export function getPilotCandidateIds(
  model: QuestionModelKind,
  dbCategory: string,
  pilot: QuickAnswerPreviewPilot = QUICK_ANSWER_PREVIEW_PILOT,
  enabled: boolean = isQuickAnswerPreviewPilotEnabled(pilot),
  env: Record<string, string | undefined> = process.env
): string[] {
  return getPilotScopes(model, dbCategory, pilot, enabled, env).flatMap((scope) => scope.approved.map((a) => a.id));
}

export interface PreviewCandidate {
  _id?: unknown;
  level?: unknown;
  quickAnswer?: unknown;
}

/** Question ID -> the exact, verified quick-answer text a guest may read. */
export type GuestQuickAnswerPreviews = ReadonlyMap<string, string>;

export const NO_QUICK_ANSWER_PREVIEWS: GuestQuickAnswerPreviews = new Map();

/**
 * The category's guest quick-answer previews.
 *
 * `categoryQuestions` must be drawn from the whole category (same filter as
 * the main category page), so every route of the category — main page,
 * level and type filter pages, search, Load More — shares one canonical set;
 * there is never a separate selection per type filter.
 *
 * A question is previewed only when ALL of these hold:
 * - the pilot is enabled and this model + category has an enabled scope
 *   (code flag and env QUICK_ANSWER_PREVIEW_DISABLED_SCOPES);
 * - its ID is on that scope's `approved` list (order = allowlist order);
 *   `pending` entries are never considered;
 * - it is still in this category and at the scope's level;
 * - it has a non-empty quickAnswer whose fingerprint matches the reviewed one
 *   (legacy `answer` text is never used);
 * - it is not already fully public (those keep full access, never downgraded).
 * At most QUICK_ANSWER_PREVIEW_MAX_PER_SCOPE per scope.
 */
export function selectGuestQuickAnswerPreviews(
  categoryQuestions: readonly PreviewCandidate[],
  model: QuestionModelKind,
  dbCategory: string,
  {
    fullyPublicIds = [],
    pilot = QUICK_ANSWER_PREVIEW_PILOT,
    env = process.env,
    enabled = isQuickAnswerPreviewPilotEnabled(pilot, env),
  }: {
    fullyPublicIds?: readonly string[] | ReadonlySet<string>;
    pilot?: QuickAnswerPreviewPilot;
    enabled?: boolean;
    env?: Record<string, string | undefined>;
  } = {}
): GuestQuickAnswerPreviews {
  const scopes = getPilotScopes(model, dbCategory, pilot, enabled, env);
  if (scopes.length === 0) return NO_QUICK_ANSWER_PREVIEWS;

  const publicSet: ReadonlySet<string> =
    fullyPublicIds instanceof Set ? fullyPublicIds : new Set(fullyPublicIds as readonly string[]);
  const byId = new Map<string, PreviewCandidate>();
  for (const q of categoryQuestions) {
    if (q._id != null) byId.set(String(q._id), q);
  }

  const previews = new Map<string, string>();
  for (const scope of scopes) {
    const levelKey = taxonomyKey(scope.level);
    let taken = 0;
    for (const approval of scope.approved) {
      if (taken >= QUICK_ANSWER_PREVIEW_MAX_PER_SCOPE) break;
      if (previews.has(approval.id) || publicSet.has(approval.id)) continue;
      const question = byId.get(approval.id);
      if (!question || taxonomyKey(question.level) !== levelKey) continue;
      const text = normalizeQuickAnswer(question.quickAnswer);
      if (!text || fingerprintQuickAnswer(text) !== approval.quickAnswerSha256) continue;
      // Serve the stored text (markdown/line breaks intact) that matched the fingerprint.
      previews.set(approval.id, String(question.quickAnswer).trim());
      taken++;
    }
  }
  return previews;
}
