# SEO Phase 2C-1: Editorial Decision Record

| | |
|---|---|
| Decision date | 2026-12-07 |
| Scope | Medium-level quick answers for JavaScript, TypeScript, Python and Node.js, as proposed in `docs/SEO_PHASE2C1_EDITORIAL_REVIEW.md` (sheet dated 2026-12-02) |
| Outcome | **31 approved**, **1 revise (not approved)**, 0 rejected. Next.js Medium (8, Phase 2A) unchanged. |
| Provenance | Decisions given by the project owner in the project working conversation on 2026-12-07 (the Phase 2C-1 activation instruction) and restated in the release-preparation instruction of the same date. The file named in that instruction, `DevVlt_Phase2C1_Editorial_Decisions.md`, was not found in the repository or the owner's local Desktop, Downloads or Documents folders. This document is the repository record of those decisions. |
| Reviewer / signature | **Not recorded.** No reviewer name or signature was given, and none is invented here. The approvals are recorded as *approved in the project conversation, pending any required formal sign-off*. |
| Formal sign-off | ☐ Pending. Reviewer: ________  Date: ________  (complete if your process requires a named reviewer) |
| Implemented in | `lib/access/quickAnswerPreview.ts` (approved lists and pending list), activation report `docs/SEO_PHASE2C1_ACTIVATION_REPORT.md` |
| MongoDB `reviewStatus` | Still `draft` for every entry. Visibility is controlled by the allowlist plus fingerprint, not by this field. No database changes were made. |

## What an approval covers

An approval covers **exactly the text whose SHA-256 fingerprint is listed** (the `quickAnswer` with whitespace collapsed and trimmed, as computed by `fingerprintQuickAnswer`). That text was verified on 2026-12-07 in three ways: the sheet's printed text hashes to these fingerprints (32/32), the stored MongoDB text hashes to them (31/31 approved, plus the logging entry), and the shipped config contains them (generated from config and cross-checked against the sheet when this record was written). If the stored text changes, the question automatically stops being served until it is re-reviewed and a new fingerprint is recorded here.

Approval covers the **quick answer only**. Detailed explanations, code examples and other answer fields stay registered-only.

## Decisions

### JavaScript Medium (`interview:javascript:medium`)

| # | Question ID | Question | Type | Topic | Fingerprint (SHA-256) | Status |
|---|---|---|---|---|---|---|
| 1 | `6b05c89818f08f55fb973ffe` | What is a closure, and when is it useful? | Conceptual | closures-scope | `b337109cc9907a52edbd39d816bcca1ee0325f0822d6626d72a1e84042096af8` | **Approved** |
| 2 | `6b05c89818f08f55fb973fff` | How does this get its value in JavaScript? | Conceptual | this-binding | `73c6021f9229b6279325dfe0ce07475d6c3f4c4ec9c0c5012298f6f07ee7900f` | **Approved** |
| 3 | `6b05c89818f08f55fb974001` | What is prototypal inheritance in JavaScript? | Conceptual | prototype-chain | `e1d2113965bcd6f100f040ce2b6ac64dadd724d143864a0d6f12355442b8b158` | **Approved** |
| 4 | `6b05c89818f08f55fb974003` | How do event bubbling, capturing, and delegation work? | Conceptual | dom-event-propagation | `dfc3b7961632d288b7d8a35124846b0dda9c274bd07a508c3f9f518bc44f4697` | **Approved** |
| 5 | `6b05c89818f08f55fb974008` | What does the event loop do with tasks and microtasks? | Code Understanding | event-loop | `659a3a360b035d3ad9269fa9753cd6c82c0dbcd42b236a6061c248715ca81e93` | **Approved** |
| 6 | `6b05c89818f08f55fb974005` | How do Promise.all, allSettled, race, and any differ? | Comparison | promise-combinators | `3b94fad3936883d5292f89de34dbc66a72b4a52d7e5f676ceb74bc0a66c13c9e` | **Approved** |
| 7 | `6b05c89818f08f55fb974004` | What is the difference between debounce and throttle? | Comparison | debounce-throttle | `3b3db90795223d30db3a7e8d75d770a623cf5b3221e9d25f36df7c70bd996626` | **Approved** |
| 8 | `6b05c89818f08f55fb974006` | How would you handle errors when using fetch? | Scenario | fetch-error-handling | `9a9e2aaf001bfc334e6fce346ce51938b6711d916979b69c6af5edebbf66a6e3` | **Approved** |

### TypeScript Medium (`interview:typescript:medium`)

| # | Question ID | Question | Type | Topic | Fingerprint (SHA-256) | Status |
|---|---|---|---|---|---|---|
| 1 | `6afb56d3c22a4ae56efca37a` | How does TypeScript structural typing work, and what is excess property checking? | conceptual | structural-typing | `0ff3b93363df7605d886b7241e6bf6082e36f26e655a976d5e6e184b4c2b1886` | **Approved** |
| 2 | `6afb56d3c22a4ae56efca391` | How do discriminated unions make exhaustive switch statements safer? | scenario | exhaustive-unions | `5a35afebc5b0f95f4f1cbfe861979f15791a97da8d3711a69699bc53bce91069` | **Approved** |
| 3 | `6afb56d3c22a4ae56efca379` | What is the difference between as const and the satisfies operator? | comparison | as-const-satisfies | `35bdffbd80b04dd862df2879c7e66dbd174bff4d5a64f9280d289f19e9d6f285` | **Approved** |
| 4 | `6afb56d3c22a4ae56efca384` | How do keyof and indexed access types help build a type-safe property getter? | conceptual | keyof-indexed-access | `3eae0d9ee7dffbdd70dfa722836cd5d7dc5cf2951901e5c65a0617cc979f0ba6` | **Approved** |
| 5 | `6afb56d3c22a4ae56efca390` | Why is checking typeof value === "object" not enough to safely read object properties? | comparison | object-narrowing | `dd9c94a396101d2719085ff3483d78ba17c8e393b648db457f12bc7db6c3d4a6` | **Approved** |
| 6 | `6afb56d3c22a4ae56efca396` | Why does Object.keys(obj) usually return string[] rather than (keyof T)[]? | debugging | object-keys-typing | `fa71bf6e9a289d00a7a630d074beeadc26ed0342b610d8c7e880f726ddd6a485` | **Approved** |
| 7 | `6afb56d3c22a4ae56efca38b` | What is Record<K, V>, and when is it better than an index signature? | conceptual | record-index-signature | `bba4edb71cb9bc347e963718af04b8d602cb77c2554790799495a9ae5bf130b0` | **Approved** |
| 8 | `6afb56d3c22a4ae56efca395` | How would you type an asynchronous service function and its errors? | scenario | async-error-typing | `74649c2d5272c3e6e737a958681c1233811d9c0bcd905c6bee04aefcfcc66e42` | **Approved** |

### Python Medium (`interview:python:medium`)

| # | Question ID | Question | Type | Topic | Fingerprint (SHA-256) | Status |
|---|---|---|---|---|---|---|
| 1 | `6b04606cbfcc7d8e90cfde5c` | Why are mutable default arguments dangerous? | Debugging | mutable-defaults | `28d617c4ba6cf43c47f20bb940f52e4b3fc6cbc1619ac6158b3cf0b8ff099477` | **Approved** |
| 2 | `6b04606cbfcc7d8e90cfde5f` | How do decorators wrap functions in Python? | Coding | decorators | `1c7088aa9b9090b6efb3604fdac4857d3d3438becbfdb620efc331fc6e10b2c4` | **Approved** |
| 3 | `6b04606cbfcc7d8e90cfde5e` | How do iterables, iterators, and generators differ? | Comparison | iterators-generators | `a0de948d3edb396b9cd401c36dfa2a6704b8b0d10aa90b0bd209ae623b2852b2` | **Approved** |
| 4 | `6b04606cbfcc7d8e90cfde66` | What is the difference between a thread, a process, and an asyncio task? | Comparison | concurrency-models | `7ed0edca7829c8da02be9a2090bd9a2f7e15a74f8a355447a95c6435927c172f` | **Approved** |
| 5 | `6b04606cbfcc7d8e90cfde6d` | How do you prevent SQL injection when using Python database code? | Scenario | sql-injection | `c770eda12e4a04a4eed29dac1f31b2bc419522943e11463f2ae85d507dc16449` | **Approved** |
| 6 | `6b04606cbfcc7d8e90cfde63` | What are dataclasses, and what problem do they solve? | Conceptual | dataclasses | `d9449be9ae1a15384dc2224f0f2765b2b6f2a062124ac84fcb44505466f46fd2` | **Approved** |
| 7 | `6b04606cbfcc7d8e90cfde62` | How do instance methods, class methods, and static methods differ? | Comparison | method-types | `09a05c60352050c5e067789a4c56da99179af00efdb6ef6fa0a683d49594a9cd` | **Approved** |
| 8 | `6b04606cbfcc7d8e90cfde6c` | How do you use logging instead of print for production diagnostics? | Best Practices | logging | `438b4ea1a47fae3fd2497b2a7a977dd4f6dbfce471870a718fc8e8e9415368f2` | **Revise — not approved** |

### Node.js Medium (`interview:node:medium`)

| # | Question ID | Question | Type | Topic | Fingerprint (SHA-256) | Status |
|---|---|---|---|---|---|---|
| 1 | `6b0464233c4b66606bbf94ad` | How do process.nextTick, queueMicrotask, and setImmediate differ? | Comparison | scheduling-queues | `d411b64645930c999143cc164caf7667652cb442f92b7afde75141036debad4e` | **Approved** |
| 2 | `6b0464233c4b66606bbf94b9` | How would you avoid blocking the event loop with CPU-heavy work? | Scenario | cpu-bound-work | `e39948cd41e060bc42fee7ab2c132444d0fbc39b2108de71af8e4bdcda87f709` | **Approved** |
| 3 | `6b0464233c4b66606bbf94b0` | How do streams handle backpressure, and why use pipeline? | Coding | streams-backpressure | `8be0140d8f851e9cf2a2ab9aaa137ad91c39e48768b8220b360c7ea64160d3e3` | **Approved** |
| 4 | `6b0464233c4b66606bbf94b6` | How would you implement graceful shutdown for an HTTP server? | Scenario | graceful-shutdown | `75b8792cdf32f1b3acd9a63dbcce95015d8cec781a7ef95b6f2ce600674e0b3f` | **Approved** |
| 5 | `6b0464233c4b66606bbf94ba` | How do you prevent path traversal when serving files? | Scenario | path-traversal | `91ddc37144f1a1dcbc9c3e53181a4be32747dfbc0bcf0245bf1598869de0be55` | **Approved** |
| 6 | `6b0464233c4b66606bbf94b5` | How do child_process.exec and spawn differ? | Comparison | child-processes | `a4e76ccee5d47a5f22425df11385718752584f2b554eb97fa85755d1199621cd` | **Approved** |
| 7 | `6b0464233c4b66606bbf94be` | How do you handle an unhandled promise rejection? | Debugging | unhandled-rejections | `f7092650c19ba0e0f902840eede63af29a78d3ddefc7b8666b1ecb6fbf4fc15d` | **Approved** |
| 8 | `6b0464233c4b66606bbf94b8` | What is AsyncLocalStorage used for? | Conceptual | async-context | `0aabff092f343a4c4391cd452f401da3b53d1f8782ff31f225ee81748d1808a3` | **Approved** |

### Next.js Medium (`interview:next:medium`), unchanged from Phase 2A

| # | Question ID | Fingerprint (SHA-256) | Status |
|---|---|---|---|
| 1 | `6b04693f3c4b66606bbf94e0` | `562df8498c33057051fb8be2d143393d06a17dbea0eee15facd1f38d88cee3a4` | Approved in Phase 2A (unchanged) |
| 2 | `6b04693f3c4b66606bbf94e2` | `5430d50eb178e2f1033fc3661f30aebfe6bae552fe8ada99efedc7386e899d5e` | Approved in Phase 2A (unchanged) |
| 3 | `6b04693f3c4b66606bbf94e4` | `ba2aa7dae1589db16e97a0d9d6f6af4e4bca15f9ddee3ceb832cebfbe423da33` | Approved in Phase 2A (unchanged) |
| 4 | `6b04693f3c4b66606bbf94e6` | `cce5d797aee0bdcd82aa80dfe9c4aecaab8359136817f804fc62b5c4ff9437f3` | Approved in Phase 2A (unchanged) |
| 5 | `6b04693f3c4b66606bbf94e7` | `b1d168a47a39bac43e525bc20e9fed40444ad2ad91288cc90df5d5ac0389196b` | Approved in Phase 2A (unchanged) |
| 6 | `6b04693f3c4b66606bbf94e8` | `70a8d3e1c8d756e1e8f9531f7d951c213a59e94047f2298b11ef7161ca12cffd` | Approved in Phase 2A (unchanged) |
| 7 | `6b04693f3c4b66606bbf94eb` | `34b29d2129935e2c9e88da3685b72548ac86acbf376f899b36f9a4b2ec6a4fa8` | Approved in Phase 2A (unchanged) |
| 8 | `6b04693f3c4b66606bbf94f1` | `6d73bfb771947e02a860a02e8ba28d4e570e2f1154d5ee813f8b4f5b40fdb27d` | Approved in Phase 2A (unchanged) |
## Python logging: Revise (not approved)

- **Question:** How do you use logging instead of print for production diagnostics? (`6b04606cbfcc7d8e90cfde6c`)
- **Decision:** Revise. **Not approved.** It is kept in `pending` with the fingerprint of the original text, so it is never read from the database or shown to guests.
- **Original text fingerprint (not approved):** `438b4ea1a47fae3fd2497b2a7a977dd4f6dbfce471870a718fc8e8e9415368f2`
- **Proposed revision** (not yet saved, not yet approved): "Python's logging module records diagnostic messages with severity levels, timestamps, and configurable handlers. Unlike print, it can send messages to files or centralized logging systems and filter them by level. I log useful context without exposing passwords or tokens, and I use logger.exception() inside exception handlers when I need a traceback."
- **Proposed revision fingerprint:** `9d91843dea9b245916781758dd8eabd32b22ef74c08a9aeea80f77354ae2838a`. Recorded for traceability only. **This is not an approval.**
- **Next steps:** save the revised text with `scripts/content/revise-python-logging-quick-answer.mjs` (procedure: activation report §3), re-review the stored text, then record a separate approval below with its fingerprint.

## Change log

| Date | Change | Source |
|---|---|---|
| 2026-12-02 | 32 candidates proposed, all Pending Approval | `docs/SEO_PHASE2C1_EDITORIAL_REVIEW.md` |
| 2026-12-07 | 31 approved, Python logging Revise | Project owner, project conversation (see Provenance) |
| | *Python logging revision approval: not yet recorded* | |
