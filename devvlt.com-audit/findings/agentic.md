# Agent readiness: https://www.devvlt.com (checked 2026-11-04)

## Lighthouse Agentic Browsing
Not measured: PSI returned HTTP 429 (daily quota, no API key) for mobile and desktop. Configure a Google API key (/seo google setup) and re-run. No X/N reported.
Predicted from static checks: llms-txt and ard-schema would FAIL because the catch-all returns 200 HTML (not a real 404).

## Agent-UX heuristic (separate from Lighthouse; status complete)
- Homepage: 100/100 (1101 a11y nodes, 63 interactive, 0 unnamed; 9 buttons, 57 links, 16 landmarks)
- /interview/language-specific/javascript/easy: 97/100 (1 interactive node without an accessible name, -3; 1 input without aria)

## Findings
- P1: Catch-all returns 200 HTML for unknown paths (probe /claude-seo-404-probe-*). /llms.txt (41 KB HTML, no H1, no links), /.well-known/ai-catalog.json, api-catalog, oauth-protected-resource, oauth-authorization-server, agent-card.json and ucp all return 200 HTML. Fix: return real 404 for unknown paths (Next.js notFound()/status 404 in app/not-found), or publish real files. Lighthouse counts both llms-txt and ard-schema as failed on a 200.
- P1: Agent access policy is inconsistent (see below). OpenAI/Google/CCBot are blocked but ClaudeBot, Claude-User, PerplexityBot and Perplexity-User fall through to the `*` group (allowed). Decide deliberately and add named groups.
- P1: ChatGPT-User blocked in robots.txt. OpenAI documents that robots.txt may not apply to user-triggered fetches, so this is a weak control; it may still cause refusals in ChatGPT. Protect private paths via auth, not robots.txt.
- P1 (user-reported, not re-verified by me): Clerk dev instance in production with a 307 handshake to intense-imp-38.clerk.accounts.dev for cookieless non-bot browsers. Cookieless agent browsers will bounce through a third-party domain. Fix: switch to a Clerk production instance with a custom domain. Note my cookieless fetch got 200 with 1385 words server-rendered, so the page is readable by fetchers that are classified as bots.
- P2: No Content-Signal line in robots.txt (optional preference, draft). Example: Content-Signal: search=yes, ai-input=yes, ai-train=no.
- P2: sitemap is declared at devvlt.com (non-www) while the audited host is www; confirm the canonical host.
- Opportunity (not defects): no Markdown delivery (no Accept: text/markdown, no alternate link, /index.md is a soft 404), no WebMCP (0 registerTool, 0 forms found on home), no ai-catalog.json.
- Pass: primary content present without JS; robots.txt reachable with 7 groups.

## Access policy (robots.txt; preferences, not enforcement)
- Training: GPTBot blocked, CCBot blocked, Google-Extended blocked (control token), ClaudeBot allowed (star), Applebot-Extended allowed. User states anthropic-ai and Claude-Web are also blocked (not in the tool's token list).
- Search: OAI-SearchBot, Claude-SearchBot, PerplexityBot allowed.
- User-triggered: ChatGPT-User blocked (robots may not apply); Claude-User allowed (honours robots); Perplexity-User allowed (generally ignores robots); Google-Agent allowed (generally ignores robots).

## WAF / bot treatment of agent UAs
Not tested. --ua-matrix requires explicit user authorization for UA testing, which the orchestrator did not state as granted. Re-run with authorization to compare ChatGPT-User, Claude-User, PerplexityBot and a headless browser, and to confirm the Clerk 307 behavior.

## Standards status (facts checked 2026-09-23)
- WebMCP: W3C Community Group draft; Chrome origin trial M149 to M156; WebKit opposes, Mozilla neutral.
- Content-Signal: Cloudflare policy; IETF draft expired 2026-04-04; a preference only.
- ai-catalog.json (ARD 1.0): spec checked by Lighthouse 13.5 ard-schema.
- Web Bot Auth: draft-ietf-webbotauth-httpsig-protocol-00 (2026-09-01).
- No ranking, citation or traffic effect is promised by any item here.
