# Structured Question Content — Migration Plan (v1 → v2)

**Status: PROPOSAL — not executed. Production writes require separate approval of this exact plan.**

Collection: `interview_hub.interviewquestions` (model `lib/models/InterviewQuestion.model.ts`).

## 1. Observed production shape (read-only aggregation, 2026-11-12)

| Fact | Value |
|---|---|
| Documents | 693 (java 100, html 100, javascript 100, react 100, node 98, python 97, css 76, git 20, `node.js` 2) |
| `answer` | string on all 693; avg 226 chars, max 444. 495 contain inline backticks, 220 contain `-`/`*` bullets, 27 contain `**bold**`, 21 contain literal HTML tags (rendered as text), 0 contain ``` fences |
| `codeExample` | present on 669, non-empty on 646; never fenced |
| `description` | non-empty on all 693; short editorial note ("Tests ES6 syntax…"), never equal to `answer`; **not rendered** and still not rendered |
| `createdAt` / `updatedAt` | stored as **strings** on 573 / 568 docs (imported data); 5 have a Date `updatedAt`; ~120 have none |
| `createdBy` | stored as **string**, not ObjectId, on all 693 |
| v2 fields | none present |

Consequences:
- Saving a hydrated Mongoose document would cast `createdBy`/timestamps and bump `updatedAt`. **All pilot writes must use a raw `updateOne` with `$set` of v2 fields only, `timestamps: false`.**
- No migration is needed for the site to work: v2 fields are optional and legacy documents render through the legacy path.

## 2. Compatibility strategy (already implemented, no data change)

- New fields are optional with **no defaults** (arrays use `default: undefined`) so reads and saves never add keys to legacy documents.
- `answer` and `codeExample` remain the source of truth for legacy content and are never rewritten.
- Rendering (`lib/interview/questionContent.ts → resolveQuestionContent`):
  - no `quickAnswer` → generic **Answer** section = `answer` (legacy behaviour);
  - `quickAnswer` → **Quick Interview Answer**; **Detailed Explanation** = `detailedExplanation`, falling back to `answer`; any section repeating another is dropped.
- FAQ JSON-LD uses `quickAnswer ?? answer` (whatever is visible first). Output for legacy documents is unchanged.
- Guest redaction is an allow-list; v2 content never reaches locked viewers.

## 3. Versioned enhancement procedure (for the 40-question pilot, after approval)

Content is **authored**, never derived by splitting existing answers.

1. **Select**: an explicit list of `_id`s (≤ 10 per batch). No query-based bulk updates.
2. **Snapshot**: `mongoexport` the selected documents to `backups/question-content/<batch-id>.json` (full documents) and record a SHA-256 of each document's legacy fields (`question, answer, codeExample, description, likes, createdBy, createdAt, updatedAt, category, level, type`).
3. **Validate** each payload with `structuredQuestionFieldsSchema` + `refineStructuredQuestion` (`lib/validations.ts`), plus `answer` from the stored document for the duplication check. Reject the batch on any failure.
4. **Dry run**: print a per-document diff (new keys only) for reviewer sign-off.
5. **Write** (per document, raw driver, guarded):
   ```js
   db.interviewquestions.updateOne(
     { _id: ObjectId(id), contentVersion: { $exists: false } },   // idempotent guard
     { $set: { ...validatedV2Fields, contentVersion: 2, reviewStatus: "in_review" } }
   )
   ```
   Never `$set` or `$unset` a legacy field. Do not touch `likes`, `_id`, `createdBy`, `createdAt`, `updatedAt`.
6. **Verify**: re-hash the legacy fields (must match step 2), render the category page as guest and signed-in, and run `npm run test:unit` plus `scripts/security/phase0-security-check.mjs`.
7. **Approve**: set `reviewStatus: "approved"` after editorial review. (`reviewStatus` currently has no effect on visibility; see open decisions.)

## 4. Rollback

Because legacy fields are never modified, rollback is removal of v2 keys only:

```js
db.interviewquestions.updateMany(
  { _id: { $in: batchIds }, contentVersion: 2 },
  { $unset: { quickAnswer: "", detailedExplanation: "", codeLanguage: "", codeExplanation: "",
              realWorldExample: "", commonMistakes: "", followUpQuestions: "", tags: "",
              references: "", contentVersion: "", reviewStatus: "" } }
)
```

Then compare the legacy-field hashes with the step-2 snapshot. If anything differs (it should not), restore that document from the export with `mongoimport --mode=upsert`. **Code rollback ordering matters:** the pre-v2 redaction only stripped `answer`, `description` and `codeExample`, so running the old code against v2 data would send `quickAnswer`, `commonMistakes`, … for locked questions to guests. Always run the data rollback above **before** reverting the app, or keep the allow-list `lib/interview/redaction.ts` when reverting.

## 5. Sample documents

The full before/after pair lives in `scripts/tests/fixtures/questions.mjs` and is exercised by the unit tests.

**Before (legacy, unchanged shape):**
```json
{ "_id": "…", "question": "What is a closure in JavaScript?",
  "answer": "A closure is a function that remembers the variables …",
  "description": "Core JavaScript scoping question.",
  "codeExample": "function createCounter() { … }",
  "category": "javascript", "level": "medium", "type": "Technical",
  "createdBy": "65a0…", "likes": 48, "createdAt": "2024-06-04T10:00:00.000Z", "updatedAt": "2024-06-04T10:00:00.000Z" }
```

**After (v2; every key above byte-identical, new keys added):**
```json
{ "…all legacy fields unchanged…": "",
  "quickAnswer": "A closure is a function bundled with references to the variables of the scope it was defined in, …",
  "detailedExplanation": "Every function in JavaScript captures its **lexical environment** …",
  "codeLanguage": "javascript",
  "codeExplanation": "`count` lives in `createCounter`'s scope …",
  "realWorldExample": "A React `useState` setter or a debounced search handler relies on closures …",
  "commonMistakes": ["Saying closures copy variables …", "Forgetting the classic `var`-in-a-loop bug …", "Ignoring memory …"],
  "followUpQuestions": ["How would you fix a loop that schedules `setTimeout` callbacks with `var i`?", "…", "…"],
  "tags": ["closures", "scope", "functions"],
  "references": [{ "title": "MDN: Closures", "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures" }],
  "contentVersion": 2, "reviewStatus": "in_review" }
```

## 6. Open decisions (need approval)

1. Should `reviewStatus` gate public rendering of v2 sections (e.g. only `approved` content shows)? Not implemented, because access behaviour must not change without sign-off.
2. Authoring path: the admin create form does not yet expose v2 fields (the server action validates them). The pilot needs either form fields or the scripted procedure above, plus an admin **edit** action (none exists today).
3. Normalising the 2 `node.js` vs 98 `node` category values and string-typed `createdAt`/`createdBy`. Out of scope here and not required for v2.
