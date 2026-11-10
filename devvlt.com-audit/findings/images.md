# Images: devvlt.com

**Score: 85/100**

Sampled: `/`, `/interview`, `/blog` on https://www.devvlt.com (2026-11-04).

## What works
- Every `<img>` is rendered through `next/image` with explicit `width`/`height` (or `fill` plus `sizes`), so image-driven CLS is unlikely.
- Below-the-fold images use `loading="lazy"` and `decoding="async"`.
- Tech icons are SVG (34 of 38 on the homepage), which is the right format for logos.
- All `alt=""` images are decorative (tech logo icons with `aria-hidden="true"`, footer social icons). An empty alt is the correct markup for these.
- Blog card images have descriptive alt text matching the post titles.
- OG images exist and resolve (200, image/jpeg): `og-default.jpg` (~97 KB), `og-blog-list.jpg` (~65 KB).

## Findings

### Medium: `/interview` has no `og:image`
The `/interview` hub page emits no `og:image`, so shares on LinkedIn, X and Slack show no preview card. The homepage and `/blog` have one.
**Fix:** add `openGraph.images` to the `/interview` route's `metadata` export, or inherit a default from the root layout's `metadata.openGraph.images`.

### Low: OG image URLs use the non-www host
`og:image` content is `https://devvlt.com/images/...`, which 308-redirects to `www`. Most scrapers follow the redirect, but some don't.
**Fix:** set `metadataBase` to `https://www.devvlt.com` (this is part of the site-wide host fix in the technical findings).

### Low: The homepage loads 38 image elements
Each icon is a separate `<img>` request (mostly small SVGs). This has little impact because they're lazy-loaded, but you could inline the most common icons as React SVG components or use a sprite.
