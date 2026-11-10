# GEO / AI Search Readiness: www.devvlt.com

Audit date: 2026-11-04. Pages fetched raw (no JS) with bot and browser user agents: `/`, `/interview/language-specific/javascript`, `/interview/language-specific/javascript/easy`, `/blog`, and one blog post.

## AI Search Readiness Score: 34 / 100

| Dimension | Weight | Score | Weighted |
|---|---|---|---|
| Citability | 25% | 25 | 6.3 |
| Structural Readability | 20% | 40 | 8.0 |
| Multi-Modal Content | 15% | 30 | 4.5 |
| Authority & Brand Signals | 20% | 20 | 4.0 |
| Technical Accessibility | 20% | 55 | 11.0 |
| **Total** | | | **34** |

Platform estimates: Google AI Overviews 38, ChatGPT Search 25, Perplexity 35, Bing Copilot 35.

## AI Crawler Access (robots.txt)

The `*` group allows `/`, `/interview/*`, `/blog/*`, and `/code-challenge`. It blocks `/admin`, `/api`, `/ai`, `/hub`, `/profile`, `/billing`, `/sign-in` and `/sign-up`.

| Crawler | Type | What it governs | Status |
|---|---|---|---|
| OAI-SearchBot | Search/retrieval | Inclusion and citation in ChatGPT Search | Allowed (via `*`) |
| ChatGPT-User | User-triggered fetcher | Fetches a page live when a ChatGPT user asks for it or clicks a link | Blocked |
| GPTBot | Training | OpenAI model training only. Has no effect on ChatGPT Search | Blocked |
| Claude-SearchBot | Search/retrieval | Claude search citability | Allowed (via `*`) |
| Claude-User | User-triggered fetcher | Live fetch when a Claude user asks | Allowed (via `*`) |
| ClaudeBot | Training | Anthropic training | Allowed. Inconsistent with the opt-out intent |
| anthropic-ai, Claude-Web | Old, deprecated tokens | Nothing current | Blocked. Has no effect today |
| PerplexityBot | Search/retrieval | Perplexity index and citations | Allowed |
| Perplexity-User | User-triggered fetcher | Live fetch | Allowed |
| Googlebot | Search | Google Search and AI Overviews/AI Mode inclusion | Allowed |
| Google-Extended | Training and grounding token | Gemini/Vertex training and grounding, plus training of the models behind Search gen-AI. Does not affect Google Search or AI Overviews inclusion | Blocked |
| Bingbot | Search | Bing and Copilot grounding | Allowed |
| Applebot / Applebot-Extended | Search / training | Siri and Spotlight / Apple Intelligence training | Both allowed |
| CCBot | Training (Common Crawl) | Open datasets | Blocked |
| cohere-ai, Meta-ExternalAgent, Bytespider | Training | Training | Allowed. Not listed |

Tradeoff: training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended) can be blocked without losing search citations. Search and retrieval crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot) decide whether pages get indexed and cited, so they must stay allowed. User-triggered fetchers (ChatGPT-User, Claude-User, Perplexity-User) fetch a page live when a user pastes or clicks a link. Blocking ChatGPT-User stops ChatGPT from opening devvlt links in conversations. OpenAI says robots.txt may not apply to user-initiated requests, so the block is unreliable as well as harmful. The current file blocks two deprecated Anthropic tokens but not ClaudeBot, Anthropic's actual training crawler.

Recommended policy:
```
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: CCBot
User-agent: Applebot-Extended
User-agent: cohere-ai
User-agent: Meta-ExternalAgent
User-agent: Bytespider
Disallow: /

User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
Allow: /
Disallow: /admin
Disallow: /api
Disallow: /ai
Disallow: /hub
Disallow: /profile
Disallow: /billing
```
Remove the `anthropic-ai` and `Claude-Web` lines. Change the Sitemap line to the www host. Note that a crawler matching a named group ignores the `*` group, so private paths have to be repeated in each named group. Google-Extended can stay blocked, but it also removes Gemini app grounding. Decide that as a business choice.

## llms.txt / RSL

- `/llms.txt`: 404 (missing). `/llms-full.txt`: 404. RSL `/license.xml`: 404, and robots.txt has no `License:` directive.

## Findings (by severity)

### Critical
1. **Interview answers are not in the visible server-rendered HTML.** On `/interview/language-specific/javascript` and `/javascript/easy`, the boilerplate-stripped text is only 107 and 127 words: question titles, "Question Locked" labels, and a signup CTA. Answer text appears only inside the RSC flight payload (`self.__next_f` scripts) and in FAQPage JSON-LD. AI crawlers that don't run JavaScript and only read visible text get no answers to cite. *Fix:* render at least the free-preview answers as visible HTML in the server component (`<article>` with an `<h2>` question and a `<p>` answer). Don't render them only after a client-side accordion click. `<details>` with the content in the DOM is fine.
2. **No per-question URLs.** None of the 150 sitemap URLs are single-question pages, and topic pages link to no question detail pages. An AI engine can only cite a listing page that holds many questions. *Fix:* add `/interview/<topic>/<slug>` pages with one question, one answer, a code example and a canonical. List them in the sitemap.
3. **Blog post canonical points to the homepage.** `/blog/the-ultimate-guide-to-using-chatgpt-for-tech-resume-optimization-in-2025` has `<link rel="canonical" href="https://devvlt.com"/>`. This tells search engines, and the AI search built on their indexes, to drop the post in favour of `/`. *Fix:* set the canonical to the post's own URL in the blog `generateMetadata`.

### High
4. **FAQPage JSON-LD doesn't match the visible content.** The `/easy` page's FAQPage has 10 answers that aren't visible, which breaks Google's structured-data guidelines. FAQ rich results are also limited to government and health sites. *Fix:* only mark up Q&A that is visible, or use `QAPage`/`Quiz` markup on single-question pages.
5. **Answers are too short and written in the first person.** The FAQ answers are 28-38 words, against a heuristic of about 130-170 words for a self-contained passage, and they read like a candidate talking ("I use `map` for conversions"). *Fix:* for each question, open with a direct 40-60 word definition. Follow it with the why, a code example, pitfalls and a "how to answer in an interview" note, for about 130-170 words of standalone prose.
6. **"Locked" answers ship to every client.** The RSC payload has about 100 `answer` fields, including answers for questions marked "Question Locked". This is a content-gating leak, and it also sends unclear signals about what is public. *Fix:* decide which content is public. Server-render public answers. Leave gated answers out of the payload completely.
7. **Organization entity is empty.** `"sameAs":[]`. A LinkedIn company page exists (linkedin.com/company/devvlt, title "DevVlt | LinkedIn") but isn't linked. github.com/devvlt and x.com/devvlt return 404. There's no `/about` page (404). *Fix:* fill in `sameAs` (LinkedIn, plus GitHub, YouTube and X once created), add `/about` with founders and a mission statement, and add `founder`, `foundingDate` and `contactPoint`.
8. **ChatGPT-User is blocked** (see the policy above).

### Medium
9. **Canonicals and schema URLs use the non-www host.** `https://devvlt.com/...` returns a 308 redirect to `https://www.devvlt.com/...`, so every canonical points at a redirect. The robots Sitemap line and JSON-LD `url`/`item` values use non-www too. *Fix:* pick one host (www, since that's what's live) and use it in `metadataBase`, the sitemap, robots and schema.
10. **Sitemap URLs contain spaces.** For example `/interview/language-specific/data analytics` and `/by-profession/Data Analytics/...` are invalid unencoded URLs with mixed case. *Fix:* use slugs such as `data-analytics`.
11. **Thin or placeholder role pages may be in the sitemap.** The homepage FAQ says Backend, Full-Stack and DevOps are "coming soon", but those URLs (plus junior/mid/senior/technical/behavioral variants) are listed. *Fix:* noindex them or leave them out of the sitemap until they have content.
12. **Weak authorship and freshness signals.** Blog author is "DevVlt Team" with `rel=author` pointing to the homepage. `dateModified` equals `datePublished` (2025-04-05), titles say "(2025)", and the blog has only 2 posts. Question records show `createdAt` 2025-02-26 but no visible dates. *Fix:* use named authors with Person pages and credentials, add visible updated dates, and change "2025" in titles to the current year when content is refreshed.
13. **Headings don't follow the question structure.** On topic pages the questions aren't `<h2>`/`<h3>` elements. The only H2/H3s are the CTA and footer. The H1 is lowercase ("javascript Interview Questions"), and titles repeat the brand ("... - DevVlt | DevVlt"). *Fix:* make each question an `<h2>`/`<h3>` phrased as a question, and fix the title template.
14. **Clerk development instance in production.** Requests from browser user agents get a 307 chain through `intense-imp-38.clerk.accounts.dev` (`dev-browser-missing`). Bot user agents (OAI-SearchBot, PerplexityBot, Claude-SearchBot, Googlebot, bingbot) got a 200 in testing, so crawler access works today. But dev instances have rate limits and aren't meant for production, and AI fetchers that use browser-like user agents may hit the redirect. *Fix:* switch to Clerk production keys on a custom domain.

### Low
15. No `llms.txt`. *Fix:* add `/llms.txt` that lists the topic hubs, the role hubs, the code-challenge page, the best blog posts and a short brand description. Its effect on citations is unproven, but it costs little.
16. Little multi-modal content. No code examples are visible on question pages (the `codeExample` fields are empty in the payload), and there are no videos or diagrams. *Fix:* add code blocks per answer, and a YouTube channel with walkthrough videos (YouTube mentions correlate most strongly with AI citations).

## Brand Mention Signals
- Wikipedia: 0 search hits for "devvlt". No entity.
- YouTube: search for "devvlt" returns "No results found".
- Reddit: couldn't verify (API blocked the unauthenticated request). Treat as not established.
- LinkedIn: company page exists. Not linked in `sameAs`.
- GitHub and X: no `devvlt` profiles (404).
- Entity clarity: the brand appears as "DevVlt" and "Developer Vault" (alternateName). The Organization description claims "#1 Developer Interview Vault", which is unsupported and can hurt trust.

## What works
- Next.js SSR/RSC: pages return 200 HTML to all tested bot user agents (`is_spa: false`).
- Search and retrieval crawlers for OpenAI, Anthropic, Perplexity, Google and Bing are allowed.
- The homepage FAQ (8 questions) is visible HTML with direct, self-contained answers.
- BreadcrumbList, WebSite/SearchAction and Article schema are present.
- Blog posts are fully server-rendered (about 1,040 words) with question-style H2s.

## Top 5 changes
| # | Change | Impact | Effort |
|---|---|---|---|
| 1 | Server-render visible answers and add per-question URLs, each with a 130-170 word answer block and a code example | Very high | Medium-High (2-4 days) |
| 2 | Fix the blog canonical bug and use the www host for all canonicals, schema and the sitemap | High | Low (1-2 h) |
| 3 | Rewrite robots.txt: unblock ChatGPT-User, add ClaudeBot/Applebot-Extended if the training opt-out is wanted, remove deprecated tokens | High (ChatGPT) | Low (15 min) |
| 4 | Build the entity: fill `sameAs`, add `/about` and named author pages, start YouTube/Reddit/GitHub presence | High | Medium (ongoing) |
| 5 | Align schema with visible content (FAQPage to visible-only or QAPage), fix headings, sitemap slugs, thin pages; add llms.txt | Medium | Low-Medium (1 day) |

## Structured findings (audit-data.json, category "AI Search Readiness")
```json
{
  "category": "AI Search Readiness",
  "score": 34,
  "dimensions": {"citability": 25, "structural_readability": 40, "multimodal": 30, "authority_brand": 20, "technical_accessibility": 55},
  "platform_scores": {"google_aio": 38, "chatgpt": 25, "perplexity": 35, "bing_copilot": 35},
  "llms_txt": "missing",
  "rsl": "missing",
  "crawlers": {"OAI-SearchBot": "allowed", "ChatGPT-User": "blocked", "GPTBot": "blocked", "Claude-SearchBot": "allowed", "Claude-User": "allowed", "ClaudeBot": "allowed", "PerplexityBot": "allowed", "Googlebot": "allowed", "Google-Extended": "blocked", "Bingbot": "allowed", "Applebot-Extended": "allowed", "CCBot": "blocked"},
  "findings": [
    {"id": "geo-answers-not-visible", "severity": "critical", "title": "Interview answers absent from visible SSR HTML (only RSC payload/JSON-LD)"},
    {"id": "geo-no-question-urls", "severity": "critical", "title": "No per-question URLs to cite"},
    {"id": "geo-blog-canonical-home", "severity": "critical", "title": "Blog post canonical points to homepage"},
    {"id": "geo-faq-schema-mismatch", "severity": "high", "title": "FAQPage JSON-LD marks up non-visible answers"},
    {"id": "geo-short-answers", "severity": "high", "title": "Answers 28-38 words, first-person, not self-contained"},
    {"id": "geo-locked-answers-leak", "severity": "high", "title": "Locked answers shipped in RSC payload"},
    {"id": "geo-empty-sameas", "severity": "high", "title": "Organization sameAs empty; no About page"},
    {"id": "geo-chatgpt-user-blocked", "severity": "high", "title": "ChatGPT-User blocked in robots.txt"},
    {"id": "geo-nonwww-canonical", "severity": "medium", "title": "Canonicals/schema/sitemap on non-www which 308-redirects"},
    {"id": "geo-sitemap-spaces", "severity": "medium", "title": "Sitemap URLs contain spaces/mixed case"},
    {"id": "geo-thin-role-pages", "severity": "medium", "title": "'Coming soon' role pages listed in sitemap"},
    {"id": "geo-weak-authorship", "severity": "medium", "title": "Generic author, stale dates, 2 blog posts"},
    {"id": "geo-headings", "severity": "medium", "title": "Questions not marked up as headings; lowercase H1; duplicate brand in title"},
    {"id": "geo-clerk-dev-instance", "severity": "medium", "title": "Clerk development instance in production (browser UA handshake redirects)"},
    {"id": "geo-llms-txt-missing", "severity": "low", "title": "llms.txt missing"},
    {"id": "geo-multimodal", "severity": "low", "title": "No visible code examples/video"}
  ]
}
```
