# Schema audit: www.devvlt.com  (score 52/100)
Emitters: lib/seo/structured-data.ts (generators), components/seo/StructuredData.tsx, app/(root)/page.tsx, blog/page.tsx, blog/[slug]/page.tsx, interview/{language-specific,by-profession}/[x]/[filter]/page.tsx, difficulty/[level], type/[type], contact/page.tsx. app/layout.tsx sets metadataBase/canonical to https://devvlt.com.

## Detected
- Home: Organization, WebSite+SearchAction, FAQPage (3 blocks)
- /blog: ItemList of BlogPosting. Post: Article + BreadcrumbList
- /interview/language-specific/react/easy: FAQPage + BreadcrumbList
- No JSON-LD: /pricing, /interview, /code-challenge, /interview/by-profession/frontend, /by-profession/mulesoft, /language-specific/react, /language-specific/git, /by-profession/frontend/easy

## Findings
1. CRITICAL: Host mismatch. https://devvlt.com 308-redirects to https://www.devvlt.com, yet every schema URL (Organization, WebSite, Article, Breadcrumb, canonical, metadataBase) uses non-www. Fix: pick one host (www, since it is live), set metadataBase and all hardcoded URLs from one SITE_URL constant (e.g. process.env.NEXT_PUBLIC_SITE_URL), or remove the redirect.
2. CRITICAL (related): Blog posts and /pricing-level pages inherit canonical "https://devvlt.com" (homepage) from app/layout.tsx; blog post canonical points at the homepage. Add alternates.canonical in generateMetadata for blog/[slug], /blog, /interview, /code-challenge, profession pages. (/pricing is fine.)
3. HIGH: Missing schema on /pricing, /interview, /code-challenge, category hubs (language-specific/[category], by-profession/[role]) and no BreadcrumbList on them.
4. MEDIUM: Article should be BlogPosting; dateModified == datePublished (use updatedAt); author is Person "DevVlt Team" (a team is not a person: use Organization or a real Person with url); description is a 150-char raw cut of HTML-stripped content (mid-word); image is a Firebase URL (OK, but ensure >=1200px wide); logo is https://devvlt.com/logo.png (verify it resolves and is square-ish, non-redirecting). Missing mainEntityOfPage, wordCount.
5. MEDIUM: Organization has empty sameAs [] (empty array is noise; omit or fill with real profiles), no contactPoint.
6. MEDIUM: SearchAction target /interview?search= : confirm the page actually reads the `search` param; Google no longer shows sitelinks search box, so low value. Keep only if functional.
7. INFO: FAQPage on home and on every question-list page (generateFAQSchema). Google retired FAQ rich results for all sites (May 2026); no SERP benefit, AI/GEO benefit unconfirmed. Not an error, but the question pages emit up to full answers (large payload, duplicate of visible content). Home FAQ matches visible content (verify). Consider removing from question pages to reduce payload; do NOT use for user Q&A (use QAPage).
8. INFO: generateItemListSchema exists with ListItem->Question using "text" (invalid on ListItem item usage in Google context, not rich-result eligible); unused on tested pages. Replace with ListItem{url,name}.
9. LOW: Sitemap contains URLs with spaces ("data analytics", "Data Analytics"): invalid URLs; also /by-profession/sp. Slug them and 301.
10. LOW: Breadcrumb inconsistencies: home item "https://devvlt.com" vs "https://devvlt.com/"; last item should include name only (fine).
No deprecated types (HowTo, SpecialAnnouncement) found. @context is https everywhere. Dates ISO 8601 OK. No placeholder text.

## Recommended JSON-LD (replace host with chosen canonical host)
### Home: merge into @graph with stable @id
{"@context":"https://schema.org","@graph":[
{"@type":"Organization","@id":"https://www.devvlt.com/#org","name":"DevVlt","alternateName":"Developer Vault","url":"https://www.devvlt.com/","logo":{"@type":"ImageObject","url":"https://www.devvlt.com/logo.png","width":512,"height":512},"sameAs":["https://www.linkedin.com/company/REAL_HANDLE"]},
{"@type":"WebSite","@id":"https://www.devvlt.com/#website","url":"https://www.devvlt.com/","name":"DevVlt","publisher":{"@id":"https://www.devvlt.com/#org"},"inLanguage":"en"}]}
(Fill sameAs with real profiles or delete the property.)

### /pricing: SoftwareApplication with Offers (prices seen on page: $0, $9/month, $29; confirm tiers and names against the page before shipping)
{"@context":"https://schema.org","@type":"SoftwareApplication","name":"DevVlt","applicationCategory":"EducationalApplication","operatingSystem":"Web","url":"https://www.devvlt.com/pricing","offers":[
{"@type":"Offer","name":"Free","price":"0","priceCurrency":"USD","url":"https://www.devvlt.com/pricing"},
{"@type":"Offer","name":"Pro (monthly)","price":"9","priceCurrency":"USD","url":"https://www.devvlt.com/pricing"}]}
Note: no aggregateRating unless real, visible reviews exist (Google penalizes fabricated ones).

### Blog post (BlogPosting + Person author)
{"@context":"https://schema.org","@type":"BlogPosting","@id":"https://www.devvlt.com/blog/SLUG#post","mainEntityOfPage":"https://www.devvlt.com/blog/SLUG","headline":"TITLE","description":"SUMMARY","image":["IMAGE_URL"],"datePublished":"2025-04-07T00:00:00Z","dateModified":"UPDATED_AT_ISO","author":{"@type":"Person","name":"AUTHOR_NAME","url":"https://www.devvlt.com/authors/SLUG"},"publisher":{"@id":"https://www.devvlt.com/#org"}}
Code change in generateArticleSchema: "@type":"BlogPosting", add mainEntityOfPage, pass real dateModified/author (add author field to blog.model.ts), reference publisher by @id.

### Category pages (/interview, /interview/language-specific/react, /by-profession/frontend): CollectionPage + ItemList + Breadcrumb
{"@context":"https://schema.org","@type":"CollectionPage","name":"React Interview Questions","url":"https://www.devvlt.com/interview/language-specific/react","isPartOf":{"@id":"https://www.devvlt.com/#website"},"mainEntity":{"@type":"ItemList","itemListElement":[
{"@type":"ListItem","position":1,"name":"React Easy Questions","url":"https://www.devvlt.com/interview/language-specific/react/easy"},
{"@type":"ListItem","position":2,"name":"React Medium Questions","url":"https://www.devvlt.com/interview/language-specific/react/medium"},
{"@type":"ListItem","position":3,"name":"React Hard Questions","url":"https://www.devvlt.com/interview/language-specific/react/hard"}]}}
Plus BreadcrumbList via existing generateBreadcrumbSchema (use same absolute URLs).

### /code-challenge: LearningResource (no rich result; semantic only). Do not use Quiz/Course unless a structured course with provider and syllabus exists.
{"@context":"https://schema.org","@type":["WebApplication","LearningResource"],"name":"DevVlt Code Challenges","url":"https://www.devvlt.com/code-challenge","learningResourceType":"Coding exercise","educationalLevel":"Beginner to Advanced","teaches":"JavaScript, TypeScript, Python, Java, C#, PHP","applicationCategory":"DeveloperApplication","operatingSystem":"Web","isAccessibleForFree":true}

## Priority order
1) host/canonical unification (items 1-2), 2) BlogPosting fixes, 3) pricing SoftwareApplication, 4) breadcrumbs/CollectionPage on hubs, 5) drop or keep FAQPage knowingly, 6) fix sitemap slugs.
