# SEO Phase 2C-1: Editorial Review Sheet (Medium quick answers)

> **Status update 2026-12-07:** decisions recorded in `docs/SEO_PHASE2C1_EDITORIAL_DECISIONS.md`. 31 entries approved and enabled, and Python logging (…de6c) marked Revise, so it is not approved and not public. Approval was given in the project conversation, pending any required formal sign-off. The per-entry fields below are left as originally issued and are not signed.

Date: 2026-12-02 · **Every entry below is Pending Approval.** Nothing on this sheet is public.

This sheet proposes 8 quick answers each for **JavaScript, TypeScript, Python and Node.js Medium** (32 in total). The existing Next.js Medium pilot (8, approved in Phase 2A) is unchanged and not repeated here.

**How to use it**
1. For each entry, read the question and quick answer and set the decision to **Approve**, **Revise** or **Reject**.
2. *Approve:* the exact text shown is approved. The fingerprint pins that text. Any later edit in MongoDB silently returns the question to locked until it is re-reviewed.
3. *Revise:* note the change. The text must be edited in the admin UI (not part of this milestone), the fingerprint recomputed, and the entry reviewed again.
4. *Reject:* name an alternate from the list under each technology, or leave the scope with fewer than 8.
5. Hand the completed sheet to engineering. The enable steps are in `docs/SEO_PHASE2C1_IMPLEMENTATION_REPORT.md` §11.

**What “Assistant assessment” means.** It is an automated technical read made while preparing this sheet. It is **not** editorial approval, and the MongoDB `reviewStatus` of every entry is still `draft`.

**Selection rules applied:** Medium level, v2 content, non-empty `quickAnswer`, not one of the category's 8 fully free questions, not a behavioral template, not on the Phase 2B “needs edit” list; at most one question per topic; at least three question types per technology; no duplicate titles across the proposed sets.

Source: read-only MongoDB export, 2026-12-02. Fingerprint = SHA-256 of the quick answer with whitespace collapsed and trimmed (`fingerprintQuickAnswer`).

---

## JavaScript Medium

Scope `interview:javascript:medium` · page `/interview/language-specific/javascript/medium` · 20 Medium questions, 8 proposed.

| # | Topic | Type | Question | ID | Assistant assessment | Editor decision |
|---|---|---|---|---|---|---|
| 1 | closures-scope | Conceptual | What is a closure, and when is it useful? | `6b05c89818f08f55fb973ffe` | Accurate | **Pending Approval** |
| 2 | this-binding | Conceptual | How does this get its value in JavaScript? | `6b05c89818f08f55fb973fff` | Accurate | **Pending Approval** |
| 3 | prototype-chain | Conceptual | What is prototypal inheritance in JavaScript? | `6b05c89818f08f55fb974001` | Accurate | **Pending Approval** |
| 4 | dom-event-propagation | Conceptual | How do event bubbling, capturing, and delegation work? | `6b05c89818f08f55fb974003` | Accurate | **Pending Approval** |
| 5 | event-loop | Code Understanding | What does the event loop do with tasks and microtasks? | `6b05c89818f08f55fb974008` | Accurate | **Pending Approval** |
| 6 | promise-combinators | Comparison | How do Promise.all, allSettled, race, and any differ? | `6b05c89818f08f55fb974005` | Accurate | **Pending Approval** |
| 7 | debounce-throttle | Comparison | What is the difference between debounce and throttle? | `6b05c89818f08f55fb974004` | Accurate | **Pending Approval** |
| 8 | fetch-error-handling | Scenario | How would you handle errors when using fetch? | `6b05c89818f08f55fb974006` | Accurate | **Pending Approval** |

Alternates if any entry is rejected: …4000 shallow vs deep copy, …400f UI request races, …4011 validating API data.

### JavaScript 1. What is a closure, and when is it useful?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b05c89818f08f55fb973ffe`  ·  **Category / level:** JavaScript / medium  ·  **Type:** Conceptual  ·  **Words:** 55
- **Primary topic:** closures-scope  ·  **Tags:** closures, closure, it, useful, javascript, language-features
- **Fingerprint (SHA-256):** `b337109cc9907a52edbd39d816bcca1ee0325f0822d6626d72a1e84042096af8`
- **Technical accuracy (assistant):** Accurate. Correct definition (function + lexical environment), survives the outer call, and flags accidental retention of large objects.
- **Why selected:** The most-asked JavaScript concept; the only scope/closure item in the set.
- **Topic diversity:** Same title exists in Python Medium; the Python one is deliberately not proposed, to avoid duplicate public answers.

**Quick interview answer (exact stored text):**

> A closure is a function together with access to variables from its surrounding lexical scope. It can keep using those variables even after the outer function has returned. I use closures to preserve private state, create configured callbacks, and build reusable functions. I also watch for closures that accidentally retain large objects longer than needed.

### JavaScript 2. How does this get its value in JavaScript?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b05c89818f08f55fb973fff`  ·  **Category / level:** JavaScript / medium  ·  **Type:** Conceptual  ·  **Words:** 56
- **Primary topic:** this-binding  ·  **Tags:** this, get, its, value, javascript, language-features
- **Fingerprint (SHA-256):** `73c6021f9229b6279325dfe0ce07475d6c3f4c4ec9c0c5012298f6f07ee7900f`
- **Technical accuracy (assistant):** Accurate. Call-site binding, explicit binding with call/apply/bind, lexical `this` for arrow functions, and the method-extraction pitfall. "Usually" is a correct hedge for method calls.
- **Why selected:** Core runtime-semantics question, distinct from closures.
- **Topic diversity:** Only function-context item.

**Quick interview answer (exact stored text):**

> For a normal function, this depends mainly on how the function is called. Calling it as an object method usually uses that object; calling it with call, apply, or bind can set it explicitly. An arrow function inherits this from its surrounding scope. I avoid extracting methods without considering whether their this binding will be lost.

### JavaScript 3. What is prototypal inheritance in JavaScript?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b05c89818f08f55fb974001`  ·  **Category / level:** JavaScript / medium  ·  **Type:** Conceptual  ·  **Words:** 53
- **Primary topic:** prototype-chain  ·  **Tags:** inheritance-and-the-prototype-chain, prototypal, inheritance, javascript, language-features
- **Fingerprint (SHA-256):** `e1d2113965bcd6f100f040ce2b6ac64dadd724d143864a0d6f12355442b8b158`
- **Technical accuracy (assistant):** Accurate. Property lookup walks the prototype chain; classes are syntax over prototypes; own-property checks mentioned.
- **Why selected:** Object model fundamentals.
- **Topic diversity:** Chosen over “classes vs constructor functions” (…4002), which overlaps.

**Quick interview answer (exact stored text):**

> JavaScript objects can inherit properties and methods through a prototype chain. When a property is not found on an object, JavaScript looks up its prototype chain. Classes provide syntax for working with this underlying system. I use shared prototype methods to avoid duplicating behavior on every instance and check own properties when needed.

### JavaScript 4. How do event bubbling, capturing, and delegation work?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b05c89818f08f55fb974003`  ·  **Category / level:** JavaScript / medium  ·  **Type:** Conceptual  ·  **Words:** 58
- **Primary topic:** dom-event-propagation  ·  **Tags:** introduction, event, bubbling, capturing, delegation, javascript
- **Fingerprint (SHA-256):** `dfc3b7961632d288b7d8a35124846b0dda9c274bd07a508c3f9f518bc44f4697`
- **Technical accuracy (assistant):** Accurate. Capture → target → bubble, correctly qualified (“when it supports bubbling”: not every event bubbles); delegation and the `closest` caveat are correct.
- **Why selected:** The only browser/DOM question in the set.
- **Topic diversity:** Adds a browser topic to an otherwise language-core set.

**Quick interview answer (exact stored text):**

> A browser event can travel through capturing, reach the target, and then bubble back up when it supports bubbling. Event delegation attaches one listener to a parent and checks which child triggered the event. This works well for dynamically added items and reduces listener management. I use closest carefully so I do not react to unrelated nested elements.

### JavaScript 5. What does the event loop do with tasks and microtasks?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b05c89818f08f55fb974008`  ·  **Category / level:** JavaScript / medium  ·  **Type:** Code Understanding  ·  **Words:** 54
- **Primary topic:** event-loop  ·  **Tags:** execution-model, event, loop, tasks, microtasks, javascript
- **Fingerprint (SHA-256):** `659a3a360b035d3ad9269fa9753cd6c82c0dbcd42b236a6061c248715ca81e93`
- **Technical accuracy (assistant):** Accurate, with an appropriate hedge (“typical browser scheduling”). Microtasks drain before the next task; timers schedule tasks; the promise-before-setTimeout(0) example is correct.
- **Why selected:** Classic interview question; the only Code Understanding item.
- **Topic diversity:** Distinct from …4005 (scheduling vs combinators).

**Quick interview answer (exact stored text):**

> The event loop coordinates JavaScript execution with scheduled work. After the current synchronous code finishes, promise reactions and other microtasks run before the next task in typical browser scheduling. Timers schedule tasks rather than running immediately. I use this model to explain why a resolved promise callback can log before a zero-delay timer callback.

### JavaScript 6. How do Promise.all, allSettled, race, and any differ?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b05c89818f08f55fb974005`  ·  **Category / level:** JavaScript / medium  ·  **Type:** Comparison  ·  **Words:** 57
- **Primary topic:** promise-combinators  ·  **Tags:** promise, all, allsettled, race, javascript, language-features
- **Fingerprint (SHA-256):** `3b94fad3936883d5292f89de34dbc66a72b4a52d7e5f676ceb74bc0a66c13c9e`
- **Technical accuracy (assistant):** Accurate for all four: `all` rejects on first rejection, `allSettled` reports all, `race` settles with the first settled, `any` rejects with `AggregateError` only if all reject.
- **Why selected:** High-frequency async question with a precise, checkable answer.
- **Topic diversity:** Async coverage is split deliberately: combinators here, scheduling in …4008, HTTP errors in …4006.

**Quick interview answer (exact stored text):**

> Promise.all waits for all inputs to fulfill but rejects if one rejects. allSettled waits for every input and reports each outcome. race settles with the first settled input, whether it fulfills or rejects. any fulfills with the first fulfillment, or rejects with an AggregateError if all inputs reject. I pick based on the failure behavior I need.

### JavaScript 7. What is the difference between debounce and throttle?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b05c89818f08f55fb974004`  ·  **Category / level:** JavaScript / medium  ·  **Type:** Comparison  ·  **Words:** 58
- **Primary topic:** debounce-throttle  ·  **Tags:** execution-model, debounce, throttle, javascript, language-features
- **Fingerprint (SHA-256):** `3b3db90795223d30db3a7e8d75d770a623cf5b3221e9d25f36df7c70bd996626`
- **Technical accuracy (assistant):** Accurate definitions and fitting examples (search input vs scroll/pointer).
- **Why selected:** Very common practical interview question.
- **Topic diversity:** Only rate-limiting/performance item.

**Quick interview answer (exact stored text):**

> Debouncing runs a function after activity has stopped for a chosen delay. Throttling limits how often it runs during ongoing activity. I debounce search input to avoid unnecessary requests while typing. I throttle frequent scroll or pointer updates when regular progress matters. The best choice depends on whether I need the final value or updates during the action.

### JavaScript 8. How would you handle errors when using fetch?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b05c89818f08f55fb974006`  ·  **Category / level:** JavaScript / medium  ·  **Type:** Scenario  ·  **Words:** 48
- **Primary topic:** fetch-error-handling  ·  **Tags:** using-promises, handle, errors, fetch, javascript, language-features
- **Fingerprint (SHA-256):** `9a9e2aaf001bfc334e6fce346ce51938b6711d916979b69c6af5edebbf66a6e3`
- **Technical accuracy (assistant):** Accurate. Key fact is correct: `fetch` does not reject on 404/500; check `response.ok`; validate data; timeouts/cancellation.
- **Why selected:** Practical scenario that catches a real, common bug.
- **Topic diversity:** Only network/HTTP scenario.

**Quick interview answer (exact stored text):**

> I use try/catch for network failures and explicitly check response.ok because fetch does not reject merely because the server returns a 404 or 500 status. I also validate the returned data and handle timeouts or cancellation when appropriate. This separates transport failures, HTTP errors, and unexpected response content.

---

## TypeScript Medium

Scope `interview:typescript:medium` · page `/interview/language-specific/typescript/medium` · 16 Medium questions, 8 proposed.

| # | Topic | Type | Question | ID | Assistant assessment | Editor decision |
|---|---|---|---|---|---|---|
| 1 | structural-typing | conceptual | How does TypeScript structural typing work, and what is excess property checking? | `6afb56d3c22a4ae56efca37a` | Accurate | **Pending Approval** |
| 2 | exhaustive-unions | scenario | How do discriminated unions make exhaustive switch statements safer? | `6afb56d3c22a4ae56efca391` | Accurate | **Pending Approval** |
| 3 | as-const-satisfies | comparison | What is the difference between as const and the satisfies operator? | `6afb56d3c22a4ae56efca379` | Accurate | **Pending Approval** |
| 4 | keyof-indexed-access | conceptual | How do keyof and indexed access types help build a type-safe property getter? | `6afb56d3c22a4ae56efca384` | Accurate | **Pending Approval** |
| 5 | object-narrowing | comparison | Why is checking typeof value === "object" not enough to safely read object properties? | `6afb56d3c22a4ae56efca390` | Accurate | **Pending Approval** |
| 6 | object-keys-typing | debugging | Why does Object.keys(obj) usually return string[] rather than (keyof T)[]? | `6afb56d3c22a4ae56efca396` | Accurate | **Pending Approval** |
| 7 | record-index-signature | conceptual | What is Record<K, V>, and when is it better than an index signature? | `6afb56d3c22a4ae56efca38b` | Accurate | **Pending Approval** |
| 8 | async-error-typing | scenario | How would you type an asynchronous service function and its errors? | `6afb56d3c22a4ae56efca395` | Accurate | **Pending Approval** |

Alternates if any entry is rejected: …a37c typed API success/failure union, …a383 generic constraints, …a37f declaration merging.

### TypeScript 1. How does TypeScript structural typing work, and what is excess property checking?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6afb56d3c22a4ae56efca37a`  ·  **Category / level:** TypeScript / medium  ·  **Type:** conceptual  ·  **Words:** 58
- **Primary topic:** structural-typing  ·  **Tags:** typescript, types, structural-typing, excess-properties, assignability
- **Fingerprint (SHA-256):** `0ff3b93363df7605d886b7241e6bf6082e36f26e655a976d5e6e184b4c2b1886`
- **Technical accuracy (assistant):** Accurate. Structural compatibility, and excess-property checks apply only to fresh object literals; correctly notes TypeScript is not exact-object typed.
- **Why selected:** Explains a behaviour that surprises many developers.
- **Topic diversity:** Only assignability item.

**Quick interview answer (exact stored text):**

> TypeScript usually compares types by their structure, not by their names. An object can satisfy an interface when it has the required compatible members. However, a fresh object literal passed directly to a typed location gets an extra check for unexpected properties. That extra check catches likely typos; it does not turn TypeScript into an exact-object type system.

### TypeScript 2. How do discriminated unions make exhaustive switch statements safer?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6afb56d3c22a4ae56efca391`  ·  **Category / level:** TypeScript / medium  ·  **Type:** scenario  ·  **Words:** 53
- **Primary topic:** exhaustive-unions  ·  **Tags:** typescript, narrowing, discriminated-union, never, exhaustiveness
- **Fingerprint (SHA-256):** `5a35afebc5b0f95f4f1cbfe861979f15791a97da8d3711a69699bc53bce91069`
- **Technical accuracy (assistant):** Accurate. Discriminant narrowing plus a `never` check in `default` gives a compile-time error when a variant is added.
- **Why selected:** Widely used pattern in real codebases.
- **Topic diversity:** Chosen over the API-result union (…a37c) to avoid two discriminated-union answers.

**Quick interview answer (exact stored text):**

> A discriminated union gives each variant a shared field with a different literal value, such as status. A switch on that field narrows each branch to the correct variant. I add a never check in the default branch so adding a new state can produce a compile-time error until all cases are handled.

### TypeScript 3. What is the difference between as const and the satisfies operator?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6afb56d3c22a4ae56efca379`  ·  **Category / level:** TypeScript / medium  ·  **Type:** comparison  ·  **Words:** 56
- **Primary topic:** as-const-satisfies  ·  **Tags:** typescript, types, as-const, satisfies, inference
- **Fingerprint (SHA-256):** `35bdffbd80b04dd862df2879c7e66dbd174bff4d5a64f9280d289f19e9d6f285`
- **Technical accuracy (assistant):** Accurate. `as const` infers literal + readonly; `satisfies` checks against a type without replacing the inferred type. (`satisfies` needs TypeScript 4.9+.)
- **Why selected:** Modern, frequently asked distinction.
- **Topic diversity:** Only inference item.

**Quick interview answer (exact stored text):**

> As const asks TypeScript to infer narrow literal types and readonly properties for a literal expression. Satisfies checks that an expression matches a type without simply replacing the expression’s inferred type with that target type. I use as const for fixed configuration values and satisfies when I want to verify a shape while retaining helpful inference.

### TypeScript 4. How do keyof and indexed access types help build a type-safe property getter?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6afb56d3c22a4ae56efca384`  ·  **Category / level:** TypeScript / medium  ·  **Type:** conceptual  ·  **Words:** 51
- **Primary topic:** keyof-indexed-access  ·  **Tags:** typescript, generics, keyof, indexed-access, getter
- **Fingerprint (SHA-256):** `3eae0d9ee7dffbdd70dfa722836cd5d7dc5cf2951901e5c65a0617cc979f0ba6`
- **Technical accuracy (assistant):** Accurate. `keyof T` gives the key union, and `T[K]` gives the matching value type for a type-safe getter.
- **Why selected:** Core type-operator question.
- **Topic diversity:** Chosen over generic constraints (…a383) to avoid two generics answers.

**Quick interview answer (exact stored text):**

> Keyof creates a union of an object type’s property keys. An indexed access type such as T[K] gives the type of the value at one of those keys. Together they let a reusable getter accept only valid keys and return the matching property type instead of a broad union or any.

### TypeScript 5. Why is checking typeof value === "object" not enough to safely read object properties?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6afb56d3c22a4ae56efca390`  ·  **Category / level:** TypeScript / medium  ·  **Type:** comparison  ·  **Words:** 47
- **Primary topic:** object-narrowing  ·  **Tags:** typescript, narrowing, object-guards, null, validation
- **Fingerprint (SHA-256):** `dd9c94a396101d2719085ff3483d78ba17c8e393b648db457f12bc7db6c3d4a6`
- **Technical accuracy (assistant):** Accurate. `typeof null === "object"`, arrays are objects, so check for null and then the specific property.
- **Why selected:** Classic runtime/type-safety pitfall.
- **Topic diversity:** Runtime-guard angle; distinct from …a396 (key typing).

**Quick interview answer (exact stored text):**

> In JavaScript, typeof null is "object", so that check does not exclude null. Also, an object could be an array or any object shape, not necessarily one with the property you need. I first reject null, then check the specific property and its type before using it.

### TypeScript 6. Why does Object.keys(obj) usually return string[] rather than (keyof T)[]?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6afb56d3c22a4ae56efca396`  ·  **Category / level:** TypeScript / medium  ·  **Type:** debugging  ·  **Words:** 54
- **Primary topic:** object-keys-typing  ·  **Tags:** typescript, real-world-scenarios, object-keys, keyof, debugging
- **Fingerprint (SHA-256):** `fa71bf6e9a289d00a7a630d074beeadc26ed0342b610d8c7e880f726ddd6a485`
- **Technical accuracy (assistant):** Accurate. Runtime keys are strings, and structural typing allows extra properties, so TypeScript doesn't promise `(keyof T)[]`; advises against blanket casts.
- **Why selected:** Frequently asked “why does TypeScript do this?” question.
- **Topic diversity:** Only debugging-style item.

**Quick interview answer (exact stored text):**

> Object.keys returns an array of strings at runtime, and a TypeScript object may contain extra properties beyond its declared type. Therefore, TypeScript generally does not promise that those strings are exactly keyof T. I avoid unsafe blanket casts and either use known keys, validate them, or design an API with a controlled key list.

### TypeScript 7. What is Record<K, V>, and when is it better than an index signature?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6afb56d3c22a4ae56efca38b`  ·  **Category / level:** TypeScript / medium  ·  **Type:** conceptual  ·  **Words:** 49
- **Primary topic:** record-index-signature  ·  **Tags:** typescript, utility-types, record, index-signature, mapping
- **Fingerprint (SHA-256):** `bba4edb71cb9bc347e963718af04b8d602cb77c2554790799495a9ae5bf130b0`
- **Technical accuracy (assistant):** Accurate. `Record<K, V>` is most useful when K is a finite union (all keys required); index signatures suit open-ended dictionaries.
- **Why selected:** Common utility-type question.
- **Topic diversity:** Only utility-type item.

**Quick interview answer (exact stored text):**

> Record<K, V> describes an object whose keys come from K and whose values match V. It is especially helpful when K is a finite union of required keys. An index signature is often better for open-ended dictionaries. I choose based on whether I know exactly which keys must exist.

### TypeScript 8. How would you type an asynchronous service function and its errors?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6afb56d3c22a4ae56efca395`  ·  **Category / level:** TypeScript / medium  ·  **Type:** scenario  ·  **Words:** 54
- **Primary topic:** async-error-typing  ·  **Tags:** typescript, real-world-scenarios, async, promise, errors
- **Fingerprint (SHA-256):** `74649c2d5272c3e6e737a958681c1233811d9c0bcd905c6bee04aefcfcc66e42`
- **Technical accuracy (assistant):** Accurate. Promise<T> for success; caught errors treated as `unknown` and narrowed (matches `useUnknownInCatchVariables` under `strict`); typed Result as an alternative.
- **Why selected:** Practical scenario question.
- **Topic diversity:** Only async/error item.

**Quick interview answer (exact stored text):**

> I would declare the input and successful return value explicitly, usually as Promise<T>. Because JavaScript promises can reject with many kinds of values, I would treat a caught error as unknown and narrow it before reading its message. For expected business failures, a typed Result object can sometimes be easier to handle than exceptions.

---

## Python Medium

Scope `interview:python:medium` · page `/interview/language-specific/python/medium` · 20 Medium questions, 8 proposed.

| # | Topic | Type | Question | ID | Assistant assessment | Editor decision |
|---|---|---|---|---|---|---|
| 1 | mutable-defaults | Debugging | Why are mutable default arguments dangerous? | `6b04606cbfcc7d8e90cfde5c` | Accurate | **Pending Approval** |
| 2 | decorators | Coding | How do decorators wrap functions in Python? | `6b04606cbfcc7d8e90cfde5f` | Accurate | **Pending Approval** |
| 3 | iterators-generators | Comparison | How do iterables, iterators, and generators differ? | `6b04606cbfcc7d8e90cfde5e` | Accurate | **Pending Approval** |
| 4 | concurrency-models | Comparison | What is the difference between a thread, a process, and an asyncio task? | `6b04606cbfcc7d8e90cfde66` | Accurate | **Pending Approval** |
| 5 | sql-injection | Scenario | How do you prevent SQL injection when using Python database code? | `6b04606cbfcc7d8e90cfde6d` | Accurate | **Pending Approval** |
| 6 | dataclasses | Conceptual | What are dataclasses, and what problem do they solve? | `6b04606cbfcc7d8e90cfde63` | Accurate | **Pending Approval** |
| 7 | method-types | Comparison | How do instance methods, class methods, and static methods differ? | `6b04606cbfcc7d8e90cfde62` | Accurate | **Pending Approval** |
| 8 | logging | Best Practices | How do you use logging instead of print for production diagnostics? | `6b04606cbfcc7d8e90cfde6c` | Accurate (optional edit) | **Pending Approval** |

Alternates if any entry is rejected: …de68 avoiding a blocked asyncio loop, …de61 positional/keyword-only parameters, …de64 MRO.

### Python 1. Why are mutable default arguments dangerous?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b04606cbfcc7d8e90cfde5c`  ·  **Category / level:** Python / medium  ·  **Type:** Debugging  ·  **Words:** 52
- **Primary topic:** mutable-defaults  ·  **Tags:** mutable-defaults, functions, shared-state
- **Fingerprint (SHA-256):** `28d617c4ba6cf43c47f20bb940f52e4b3fc6cbc1619ac6158b3cf0b8ff099477`
- **Technical accuracy (assistant):** Accurate. Defaults are evaluated once at definition time; use `None` and create a fresh object inside.
- **Why selected:** The single most common Python gotcha.
- **Topic diversity:** Only debugging item.

**Quick interview answer (exact stored text):**

> Default argument expressions are evaluated when the function is defined, not on every call. If the default is a list or dictionary and we modify it, later calls can see the previous changes. I use None as the default and create a fresh collection inside the function unless shared state is intentional.

### Python 2. How do decorators wrap functions in Python?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b04606cbfcc7d8e90cfde5f`  ·  **Category / level:** Python / medium  ·  **Type:** Coding  ·  **Words:** 45
- **Primary topic:** decorators  ·  **Tags:** decorators, wrappers, functools
- **Fingerprint (SHA-256):** `1c7088aa9b9090b6efb3604fdac4857d3d3438becbfdb620efc331fc6e10b2c4`
- **Technical accuracy (assistant):** Accurate. A decorator returns a replacement callable; `functools.wraps` preserves metadata.
- **Why selected:** High-frequency question.
- **Topic diversity:** Only metaprogramming item.

**Quick interview answer (exact stored text):**

> A decorator receives a function or other callable and returns a replacement or modified callable. It lets us add behavior such as logging, timing, or authorization without rewriting each function body. I use functools.wraps in wrappers so the original function’s name and metadata remain available.

### Python 3. How do iterables, iterators, and generators differ?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b04606cbfcc7d8e90cfde5e`  ·  **Category / level:** Python / medium  ·  **Type:** Comparison  ·  **Words:** 57
- **Primary topic:** iterators-generators  ·  **Tags:** iterables, iterators, generators
- **Fingerprint (SHA-256):** `a0de948d3edb396b9cd401c36dfa2a6704b8b0d10aa90b0bd209ae623b2852b2`
- **Technical accuracy (assistant):** Accurate. Iterable → `iter()`, iterator → `next()`/StopIteration, generators via `yield` or generator expressions.
- **Why selected:** Core protocol question.
- **Topic diversity:** Only iteration item.

**Quick interview answer (exact stored text):**

> An iterable can provide an iterator, usually through iter(). An iterator produces items one at a time with next() and signals the end with StopIteration. A generator is a convenient kind of iterator created by a function that uses yield or by a generator expression. Generators are useful for processing large streams without building every result first.

### Python 4. What is the difference between a thread, a process, and an asyncio task?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b04606cbfcc7d8e90cfde66`  ·  **Category / level:** Python / medium  ·  **Type:** Comparison  ·  **Words:** 52
- **Primary topic:** concurrency-models  ·  **Tags:** asyncio, threading, multiprocessing
- **Fingerprint (SHA-256):** `7ed0edca7829c8da02be9a2090bd9a2f7e15a74f8a355447a95c6435927c172f`
- **Technical accuracy (assistant):** Accurate. Thread vs process memory model; asyncio is cooperative; processes for CPU-bound work, hedged for runtime (free-threaded builds).
- **Why selected:** Important senior-leaning concept at Medium level.
- **Topic diversity:** Chosen over “avoid blocking the event loop” (…de68) to keep one concurrency answer.

**Quick interview answer (exact stored text):**

> A thread runs within a process and shares its memory. A process has its own address space. An asyncio task schedules a coroutine cooperatively on an event loop. I usually choose asyncio or threads for many I/O operations and processes for CPU-heavy Python work, considering overhead and the Python runtime being used.

### Python 5. How do you prevent SQL injection when using Python database code?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b04606cbfcc7d8e90cfde6d`  ·  **Category / level:** Python / medium  ·  **Type:** Scenario  ·  **Words:** 45
- **Primary topic:** sql-injection  ·  **Tags:** sql-injection, parameterized-queries, database-security
- **Fingerprint (SHA-256):** `c770eda12e4a04a4eed29dac1f31b2bc419522943e11463f2ae85d507dc16449`
- **Technical accuracy (assistant):** Accurate. Parameterized queries; parameters cover values, not identifiers; allowlists for identifiers.
- **Why selected:** Security question with a precise answer.
- **Topic diversity:** Only security item. A similar topic exists in SQL Medium, which is not part of this wave.

**Quick interview answer (exact stored text):**

> Use parameterized SQL queries so the database driver treats values as data, not executable SQL. Never build SQL by concatenating untrusted strings into a statement. Parameters usually work for values, not identifiers such as table names, so identifiers need trusted allowlists or driver-specific safe composition.

### Python 6. What are dataclasses, and what problem do they solve?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b04606cbfcc7d8e90cfde63`  ·  **Category / level:** Python / medium  ·  **Type:** Conceptual  ·  **Words:** 49
- **Primary topic:** dataclasses  ·  **Tags:** dataclasses, default-factory, data-modeling
- **Fingerprint (SHA-256):** `d9449be9ae1a15384dc2224f0f2765b2b6f2a062124ac84fcb44505466f46fd2`
- **Technical accuracy (assistant):** Accurate. Generated `__init__`/`__repr__` (and `__eq__`); `default_factory` for mutable defaults; annotations are not enforced at runtime.
- **Why selected:** Modern Python data modeling.
- **Topic diversity:** Only data-modeling item.

**Quick interview answer (exact stored text):**

> A dataclass generates common methods such as an initializer and representation from annotated fields. It reduces boilerplate for objects that mainly hold structured data. I use dataclasses for internal records, and default_factory for mutable defaults. I still validate untrusted input because dataclass annotations are not automatically enforced at runtime.

### Python 7. How do instance methods, class methods, and static methods differ?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b04606cbfcc7d8e90cfde62`  ·  **Category / level:** Python / medium  ·  **Type:** Comparison  ·  **Words:** 52
- **Primary topic:** method-types  ·  **Tags:** class-methods, static-methods, oop
- **Fingerprint (SHA-256):** `09a05c60352050c5e067789a4c56da99179af00efdb6ef6fa0a683d49594a9cd`
- **Technical accuracy (assistant):** Accurate. self vs cls vs neither; alternate constructors for classmethods.
- **Why selected:** Common OOP question.
- **Topic diversity:** Only OOP item (MRO …de64 held as an alternate).

**Quick interview answer (exact stored text):**

> An instance method receives self and works with a particular object. A class method receives cls and is useful for alternate constructors or class-level behavior. A static method receives neither automatically and is a function placed in the class namespace. I choose the simplest method type that matches the data it needs.

### Python 8. How do you use logging instead of print for production diagnostics?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b04606cbfcc7d8e90cfde6c`  ·  **Category / level:** Python / medium  ·  **Type:** Best Practices  ·  **Words:** 48
- **Primary topic:** logging  ·  **Tags:** logging, observability, production-debugging
- **Fingerprint (SHA-256):** `438b4ea1a47fae3fd2497b2a7a977dd4f6dbfce471870a718fc8e8e9415368f2`
- **Technical accuracy (assistant):** Accurate. Levels, handlers and routing; avoid logging secrets. Optional clarity edit: “I reserve exceptions for failures that need stack traces” likely means “I use `logger.exception` for failures that need stack traces”.
- **Why selected:** Production-practice question.
- **Topic diversity:** Only observability item.

**Quick interview answer (exact stored text):**

> The logging module records messages with severity levels, timestamps, and configurable handlers. Unlike print, it can route diagnostic events to files or log systems and filter messages by level. I log useful context without leaking passwords or tokens, and I reserve exceptions for failures that need stack traces.

---

## Node.js Medium

Scope `interview:node:medium` · page `/interview/language-specific/node/medium` · 20 Medium questions, 8 proposed.

| # | Topic | Type | Question | ID | Assistant assessment | Editor decision |
|---|---|---|---|---|---|---|
| 1 | scheduling-queues | Comparison | How do process.nextTick, queueMicrotask, and setImmediate differ? | `6b0464233c4b66606bbf94ad` | Accurate | **Pending Approval** |
| 2 | cpu-bound-work | Scenario | How would you avoid blocking the event loop with CPU-heavy work? | `6b0464233c4b66606bbf94b9` | Accurate | **Pending Approval** |
| 3 | streams-backpressure | Coding | How do streams handle backpressure, and why use pipeline? | `6b0464233c4b66606bbf94b0` | Accurate | **Pending Approval** |
| 4 | graceful-shutdown | Scenario | How would you implement graceful shutdown for an HTTP server? | `6b0464233c4b66606bbf94b6` | Accurate | **Pending Approval** |
| 5 | path-traversal | Scenario | How do you prevent path traversal when serving files? | `6b0464233c4b66606bbf94ba` | Accurate | **Pending Approval** |
| 6 | child-processes | Comparison | How do child_process.exec and spawn differ? | `6b0464233c4b66606bbf94b5` | Accurate | **Pending Approval** |
| 7 | unhandled-rejections | Debugging | How do you handle an unhandled promise rejection? | `6b0464233c4b66606bbf94be` | Accurate | **Pending Approval** |
| 8 | async-context | Conceptual | What is AsyncLocalStorage used for? | `6b0464233c4b66606bbf94b8` | Accurate | **Pending Approval** |

Alternates if any entry is rejected: …94af fetch timeouts, …94bc slow endpoint investigation, …94b3 EventEmitter leak warning.

### Node.js 1. How do process.nextTick, queueMicrotask, and setImmediate differ?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b0464233c4b66606bbf94ad`  ·  **Category / level:** Node.js / medium  ·  **Type:** Comparison  ·  **Words:** 52
- **Primary topic:** scheduling-queues  ·  **Tags:** nodejs, microtasks, medium
- **Fingerprint (SHA-256):** `d411b64645930c999143cc164caf7667652cb442f92b7afde75141036debad4e`
- **Technical accuracy (assistant):** Accurate, and correctly hedged: relative ordering of nextTick and microtasks depends on context (CJS vs ESM), so don't rely on it; recursive nextTick can starve I/O.
- **Why selected:** Classic Node.js event-loop question.
- **Topic diversity:** Only scheduling item.

**Quick interview answer (exact stored text):**

> process.nextTick schedules a callback in Node.js’s special next-tick queue, while queueMicrotask schedules a standard microtask. setImmediate schedules a callback for the check phase of the event loop. Their ordering depends on context and module mode, so I avoid relying on surprising ordering tricks. Excessive recursive next-tick work can also starve I/O callbacks.

### Node.js 2. How would you avoid blocking the event loop with CPU-heavy work?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b0464233c4b66606bbf94b9`  ·  **Category / level:** Node.js / medium  ·  **Type:** Scenario  ·  **Words:** 62
- **Primary topic:** cpu-bound-work  ·  **Tags:** nodejs, event-loop-blocking, medium
- **Fingerprint (SHA-256):** `e39948cd41e060bc42fee7ab2c132444d0fbc39b2108de71af8e4bdcda87f709`
- **Technical accuracy (assistant):** Accurate. Measure event-loop delay; `async` doesn't move CPU work off the thread; worker pools; regex/JSON costs.
- **Why selected:** Key Node.js performance concept.
- **Topic diversity:** Chosen over worker threads (…94b4) and cluster vs workers (…94bf), which overlap.

**Quick interview answer (exact stored text):**

> I first measure event-loop delay and identify the synchronous function consuming time. Then I reduce unnecessary computation, break up work when reasonable, or offload substantial CPU jobs to a worker pool or separate service. Making a function async does not move its CPU work off the main thread. I also check expensive regular expressions and large JSON operations under realistic input sizes.

### Node.js 3. How do streams handle backpressure, and why use pipeline?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b0464233c4b66606bbf94b0`  ·  **Category / level:** Node.js / medium  ·  **Type:** Coding  ·  **Words:** 58
- **Primary topic:** streams-backpressure  ·  **Tags:** nodejs, backpressure, medium
- **Fingerprint (SHA-256):** `8be0140d8f851e9cf2a2ab9aaa137ad91c39e48768b8220b360c7ea64160d3e3`
- **Technical accuracy (assistant):** Accurate. Backpressure explained; `pipeline` coordinates errors and completion.
- **Why selected:** Core Node.js I/O concept.
- **Topic diversity:** Only streams item.

**Quick interview answer (exact stored text):**

> Backpressure means a writable destination can tell a producer to slow down when it cannot consume data quickly enough. Without it, buffers can grow and memory usage may rise. Node.js streams implement flow control, and pipeline connects stages while coordinating completion and errors. I prefer pipeline for file transformations and large transfers because it handles common lifecycle problems.

### Node.js 4. How would you implement graceful shutdown for an HTTP server?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b0464233c4b66606bbf94b6`  ·  **Category / level:** Node.js / medium  ·  **Type:** Scenario  ·  **Words:** 62
- **Primary topic:** graceful-shutdown  ·  **Tags:** nodejs, graceful-shutdown, medium
- **Fingerprint (SHA-256):** `75b8792cdf32f1b3acd9a63dbcce95015d8cec781a7ef95b6f2ce600674e0b3f`
- **Technical accuracy (assistant):** Accurate. Stop accepting new connections, bounded drain, close pools, forced deadline, readiness probes.
- **Why selected:** Practical production scenario.
- **Topic diversity:** Only lifecycle/operations item.

**Quick interview answer (exact stored text):**

> Graceful shutdown means stopping new work and allowing in-flight operations to finish before the process exits. On a termination signal, I stop accepting new connections, give active requests a bounded period to complete, and close resources such as database pools. I also plan for a forced termination deadline because shutdown cannot wait forever. Readiness probes should stop directing new traffic during shutdown.

### Node.js 5. How do you prevent path traversal when serving files?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b0464233c4b66606bbf94ba`  ·  **Category / level:** Node.js / medium  ·  **Type:** Scenario  ·  **Words:** 60
- **Primary topic:** path-traversal  ·  **Tags:** nodejs, path-traversal, medium
- **Fingerprint (SHA-256):** `91ddc37144f1a1dcbc9c3e53181a4be32747dfbc0bcf0245bf1598869de0be55`
- **Technical accuracy (assistant):** Accurate. Resolve under a root and verify containment, account for symlinks; normalization alone is insufficient.
- **Why selected:** Security scenario with clear guidance.
- **Topic diversity:** Only file-serving security item.

**Quick interview answer (exact stored text):**

> I treat every user-controlled path as untrusted. I map requests to a limited set of allowed files or resolve them under a designated root and verify they remain inside it. I also account for symlinks, which can point outside an approved directory. String replacement and path normalization alone are not complete defenses. The service should run with minimal filesystem permissions.

### Node.js 6. How do child_process.exec and spawn differ?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b0464233c4b66606bbf94b5`  ·  **Category / level:** Node.js / medium  ·  **Type:** Comparison  ·  **Words:** 56
- **Primary topic:** child-processes  ·  **Tags:** nodejs, child-processes, medium
- **Fingerprint (SHA-256):** `a4e76ccee5d47a5f22425df11385718752584f2b554eb97fa85755d1199621cd`
- **Technical accuracy (assistant):** Accurate. `exec` uses a shell and buffers output; `spawn` takes argument arrays and streams output; shell interpolation is an injection risk.
- **Why selected:** Common comparison with a security angle.
- **Topic diversity:** Process-management item; distinct from path traversal (…94ba).

**Quick interview answer (exact stored text):**

> exec runs a command through a shell by default and buffers its output, which is convenient for small trusted commands. spawn starts a process with argument arrays and streams its output, which suits large or long-running tasks. I prefer passing validated arguments without a shell when possible. Shell interpolation with user input can create command-injection vulnerabilities.

### Node.js 7. How do you handle an unhandled promise rejection?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b0464233c4b66606bbf94be`  ·  **Category / level:** Node.js / medium  ·  **Type:** Debugging  ·  **Words:** 66
- **Primary topic:** unhandled-rejections  ·  **Tags:** nodejs, unhandled-rejections, medium
- **Fingerprint (SHA-256):** `f7092650c19ba0e0f902840eede63af29a78d3ddefc7b8666b1ecb6fbf4fc15d`
- **Technical accuracy (assistant):** Accurate. Fix at the call site; a process-level handler is not a substitute; supervised restart for unknown state.
- **Why selected:** Common debugging question.
- **Topic diversity:** Only error-handling item.

**Quick interview answer (exact stored text):**

> I first fix the missing error handling at the async call site by awaiting, returning, or attaching a rejection handler. I also make sure top-level tasks have a clear failure policy. Relying on a process-level unhandledRejection listener is not a substitute for correct control flow. For serious unexpected failures, I log the issue and use a supervised restart strategy rather than continuing in an unknown state.

### Node.js 8. What is AsyncLocalStorage used for?

- **Review status:** Pending Approval  ·  Editor decision: ☐ Approve ☐ Revise ☐ Reject  ·  Reviewer: ______  ·  Date: ______
- **Question ID:** `6b0464233c4b66606bbf94b8`  ·  **Category / level:** Node.js / medium  ·  **Type:** Conceptual  ·  **Words:** 59
- **Primary topic:** async-context  ·  **Tags:** nodejs, async-context, medium
- **Fingerprint (SHA-256):** `0aabff092f343a4c4391cd452f401da3b53d1f8782ff31f225ee81748d1808a3`
- **Technical accuracy (assistant):** Accurate. Request-scoped context (correlation IDs, tracing) without threading arguments; correct limits.
- **Why selected:** Modern Node.js API.
- **Topic diversity:** Only context-propagation item.

**Quick interview answer (exact stored text):**

> AsyncLocalStorage preserves request-related context across many asynchronous operations without passing it through every function argument. It is useful for correlation IDs, tracing, and request-scoped logging. I create a context at the request boundary and read it in downstream code. I do not use it as a replacement for explicit business arguments or assume it works across unrelated processes automatically.

---

## Not proposed, and why

- **Behavioral templates:** none exist in these four categories. They occur only in role sets, which are out of scope.
- **Duplicate title:** Python …de60 “What is a closure, and when is it useful?” duplicates the JavaScript …3ffe title. Only the JavaScript one is proposed.
- **Topic overlap:** the remaining Medium questions were left out to keep one question per topic (see the alternates above). This is not a quality judgement; Phase 2B found all of them accurate.
- **Next.js Medium:** unchanged (8 approved in Phase 2A). Its three flagged drafts (…94ea, …94ee, …94e5) remain excluded.
