# Visual audit - devvlt.com (desktop 1350x940, mobile 390x844)
Pages: /, /interview, /interview/language-specific/javascript/easy, /pricing, /blog. All return 200.

## High
- Clerk DEVELOPMENT instance in production: pricing HTML embeds pk_test_ key (intense-imp-38.clerk.accounts.dev). No "Development mode" badge/banner is visible in any screenshot (rendered DOM has no such text), but the dev instance is live: sessions/limits/branding differ from production, sign-in modals may show the dev badge, and it is capped at 500 users. Switch to a Clerk production instance (pk_live_, clerk.devvlt.com).

## Medium
- JS/easy page contrasts: "Back to All Javascript Questions" button is white text on light teal (~1.7:1 contrast); fails WCAG AA. Page style (indigo count, grey cards) is inconsistent with the redesigned home/pricing.
- Mobile JS/easy: breadcrumb wraps ("Language-Specific" breaks across 2 lines); breadcrumb links 18px tall, so tap targets are far below 44-48px.
- Title says "(2025)" on JS/easy; it is now 2026 (stale freshness signal).

## Low
- Mobile tap targets: Start free 94x40, logo 111x36, hamburger OK (~44). Home chips (JavaScript/React/Next.js) 40px tall, "Or try an AI mock interview" link 221x20. Desktop nav items 40px tall (fine for pointer).
- Home: 38 small text nodes (<12px) such as the mono "DEVELOPER INTERVIEW VAULT" tagline and mock-card labels. Muted grey hero paragraph and checklist (about #64748b on light teal) is lowish contrast; consider darkening.
- Home hero decorative orbs extend past viewport (right edge up to 605px at 390 wide) but are clipped: documentElement scrollWidth = 390, so no horizontal scroll.
- Desktop home: floating "Two Sum" card overlaps the sample-question card edge (intentional, but overlaps the card's lower area and extends to x=1262 near the edge).
- Desktop /blog H1 "Blog" is minimal (no descriptive subtitle in H1; consider "DevVlt Blog: ...").

## Passing
- H1 present, single, and above the fold on all 5 pages, both viewports (mobile tops: 171, 251, 221, 187, 89 px).
- Primary CTA above the fold: home ("Start free" in header, "Explore free interview questions" at y=441 mobile / 616 desktop). /interview, /pricing, /blog only expose header "Start free" above the fold (no in-page CTA; pricing plan cards start below the hero on mobile - consider a CTA/plan preview within first screen).
- No horizontal overflow on any page/viewport. Body font 16px. Mobile has hamburger nav.
- No intrusive interstitials: no cookie banner, modal, role=dialog, or large fixed overlays detected on any page.

## Screenshots
/Users/bisratkassa/Desktop/Project/interview_hub_v1/devvlt.com-audit/screenshots/{home,interview,js-easy,pricing,blog}-{desktop,mobile}.png (plus *-full.png full-page variants). Note: desktop.png/mobile.png aliases not created; use home-desktop.png / home-mobile.png.
