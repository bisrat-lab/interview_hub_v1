# Adding a New Language / Technology

Adding a technology means editing **one file**:

**`constants/languageCategories.ts` → the `LANGUAGE_REGISTRY` array**

Everything else reads from that array:

| What | Where it comes from |
| --- | --- |
| Route `/interview/language-specific/<slug>` and its filter pages (`/easy`, `/medium`, `/hard`, `/<type>`) | `lib/seo/categories.ts` → `LANGUAGE_CATEGORIES` |
| MongoDB query (`category` match, legacy values) | `lib/data/questionQuery.ts` |
| Static params, sitemap, title, description, canonical URL, 308 redirects | `LANGUAGE_CATEGORIES` |
| Card in the `/interview/language-specific` grid (with live question count) | `components/InterviewCard.tsx` |
| Landing page technology list, FAQ, and auth-page counts | `constants/index.ts` → `tech` |

## 1. Import the questions

Insert into `interview_hub` → `interviewquestions` with a consistent `category`, e.g.:

```json
{ "category": "TypeScript", "level": "easy", "type": "Conceptual", "question": "...", "answer": "..." }
```

- `level` must be `easy`, `medium` or `hard` (lowercase is the convention).
- `category` matching is **case-insensitive but otherwise exact**. `"Next"` does
  not match `"Next.js"`, and `"TS"` does not match `"TypeScript"`. Use one spelling for all documents.

## 2. Add a registry entry

Example for TypeScript:

```ts
{
  slug: "typescript",                 // URL: /interview/language-specific/typescript
  name: "TypeScript",                 // H1, <title>, breadcrumbs, cards
  dbCategory: "TypeScript",           // exact MongoDB `category` value
  icon: "/icons/tech/typescript.svg", // file in /public
  description: "Practice TypeScript interview questions on types, generics and type safety.",
  cardDescription: "Master TypeScript interviews! ...", // optional: longer text for the grid
  blurb: "Types, generics, narrowing, and tooling.",   // optional: landing one-liner
  seoDescription: "...",              // optional: overrides the default meta description
  aliases: ["ts"],                    // optional: extra URLs that 308 to the slug
  legacyDbValues: ["TS"],             // optional: other stored spellings to include
  showOnLanding: true,                // optional, default true
  showInBrowse: true,                 // optional, default true
},
```

Rules:
- **`slug`**: lowercase with hyphens (`c-sharp`, not `C#`). Never change a live slug, because it is the public URL.
  Case and space variants (`/TypeScript`) redirect automatically, so you don't need aliases for them.
- **`dbCategory`**: copy the `category` value exactly as stored in MongoDB.
- If some documents use another spelling, list it in `legacyDbValues`. Don't rewrite production data for this.
- Put the icon file at `public/icons/tech/<name>.svg`.

The Next.js entry is a working example: the URL slug is `next`, the stored value is `Next.js`,
the legacy value is `Next`, and the aliases `next.js`/`nextjs` redirect to `/next`.

## 3. Verify

```bash
npm run test:unit   # registry test checks every entry is routable and its query matches its dbCategory
npx tsc --noEmit
npm run build       # the new slug appears under /interview/language-specific/[category]
npm run start
```

Then check:
1. `http://localhost:3000/interview/language-specific/<slug>` shows "N questions" equal to the MongoDB count:
   `db.interviewquestions.countDocuments({ category: "<dbCategory>" })`.
2. `/interview/language-specific` shows the new card with that count.
3. `/interview/language-specific/<slug>/easy` works.
4. `/sitemap.xml` lists the slug. A category with 0 questions is rendered with `noindex` and left out of the sitemap.
5. In a private window (guest), only the first 8 questions (easiest first) are unlocked.

## 4. Deployment and caching

- **New technology (registry edit): a deploy is required.** Routes, static params and the sitemap are generated at build time.
- **New questions for an existing technology: no deploy needed.** Category pages and the grid
  revalidate every hour (`revalidate = 3600`). To see them sooner, redeploy.
- Nothing needs a manual cache purge.

## 5. Optional extras (not required)

- `lib/seo/internal-links.ts` → `topicRelationships`: "related topics" links.
- `lib/seo/seo-content.ts` → `languageSpecificTips`: per-language interview tips text.
- `app/(root)/interview/language-specific/page.tsx`: the hero copy ("11 Programming Languages", "1,500+") is hand-written.

No other manual steps are needed.
