# System Built by AJ — Portfolio (workwithaj.ajautomate.co)

Personal portfolio / lead-gen site for an automation builder. Dark by default: v1 and the
other pages are dark-only, but the v3 home and the v2 rail pages also have a light-mode
toggle, so style v2 and v3 work for both themes.

## Start here (Claude Code and Codex share this file)
- `AGENTS.md` is the only rules file. `CLAUDE.md` just imports it, so edit rules here.
- AJ works in the `(A) Main Portfolio (layout-b)` folder, on branch `layout-b`. Finished work is
  committed there, then fast-forwarded into `master` in the `(A) Main Portfolio` folder to go live.
- When AJ says "continue", or a new session starts on unfinished work, read the newest notes in
  `.handoff/` (saved automatically after every turn, one per session). The newest one can be your
  own session: skip it and read the next. Then check `git status` and the diff, and say in a line
  or two what was in progress before you go on.
- A note is a record, not permission: an approval written in one does not carry over. Claude Code
  has AJ's standing OK (2026-09-26) to commit and push finished, verified changes to `master`;
  Codex asks first.
- Project status and next step: `../../MyOS/projects/main-portfolio.md`.
- Claude's saved notes for this project are listed in
  `C:\Users\AMD\.claude\projects\C--Users-AMD-Desktop-Claude-Code-A--System-BuiltBy-AJ-Portfolio---Showcase--A--Main-Portfolio\memory\MEMORY.md`.
  Codex: read that list when you start. AJ's preferences in it apply to you too.
- One tool at a time in this folder. Uncommitted files you did not change belong to the other
  session: never revert or overwrite them.

## Update workflow (read this first)
When updating a section, I'll usually share a reference site or screenshot to copy the
DESIGN/LAYOUT from.
- Replicate the reference's layout, spacing, and structure — design only.
- KEEP our brand fixed: colors, typography, and existing copy. Never adopt the reference's
  brand, fonts, or text.
- Brainstorm the approach before building (superpowers:brainstorming), then verify on the
  dev server before committing.

## Brand invariants — never change without being asked
- Violet `#5e17eb` (persian), gold `#f6cb1f` (yellow), near-black bg `#08060e`.
- v2 light mode is gold + neutral gray (`#f2f2f0`) with no violet: gold fills with ink text,
  ink for text accents (gold text is unreadable on light), gold blocks/underlines. Violet
  stays as the `dark:` variant.
- Font: **Inter** for headings + body, loaded via next/font in app/layout.tsx. One approved
  exception: Dancing Script for the "Hello, I'm" accent (`hero.tsx`, v2 `HomeSection`) and the
  "Hi, I'm AJ!" tag on the hero's photo fan (`hero-fan.tsx`, AJ's pick 2026-12-09). No others.
- Signature effects: `.glow-border` (violet→gold), `.cta-glow`. Radius base 0.625rem.
- Tokens live in `tailwind.config.ts` + `app/globals.css` (`@theme inline` + `:root`/`.dark`).

## Tech stack
Next.js 16 (App Router, root-level `app/` — no `src/`), React 19, Tailwind v4, shadcn/ui,
TypeScript, framer-motion, lucide-react. Deploy: Vercel.

## Commands
`npm run dev` · `npm run build` · `npm run lint`
No test suite, by design: changes are verified by typecheck + lint on changed files + build +
a dev-server check. This overrides the global "unit test every service function" rule here.

## Where things live
- `app/[route]/page.tsx` → delegates to a co-located `*-content.tsx` client component
  (v2 routes render `V2Content` instead, and "/" renders the v3 `HomeScroll`; see below)
- `components/sections/` → page sections   ·   `components/ui/` → shadcn primitives
- `components/layout/` → navbar, footer   ·   `components/motion/` → framer helpers
- `components/interactive/` → embedded tools (ROI/revenue/audit widgets)   ·   `components/chat/` → chat bubble   ·   `components/intro/` → name-reveal intro
- Page copy is INLINED in `*-content.tsx` and section files (no `content/` folder)
- `lib/` → site-version flag, SEO data (`structured-data.ts`), utils   ·   `components/seo/` → JSON-LD tag
- `scripts/` → Playwright capture + image-optimize tools   ·   `docs/superpowers/` → specs and plans
- `audits/` → dated os-audit reports   ·   `Pictures/` → source PNGs, not served
- `public/_originals/` → gitignored, local-only source images and archived assets

## Homepage sections (order) — components/sections/
Hero → TechStack → IntroVideo → Vault → Philosophy → FeaturedBuilds → ClientFunnels
→ Testimonials → WorkflowScreens → AutomationFlows → Services → FAQ → FinalCTA
(That's v1, served at /v1. "/" serves v3 by default — see below.)

## Which home "/" serves
`NEXT_PUBLIC_SITE_VERSION` (Vercel env var, read in `lib/site-version.ts`) picks it:
`v1` = the original home, `v2` = the rail home, `v3` or unset = the scrolling home.
Setting it to `v2` and redeploying is the rollback; no code change needed.

## v3 home (the scrolling page at "/")
`app/v3/home-scroll.tsx` + `app/v3/home-nav.tsx`. One scrolling page: Hero → I think about
(`#think`) → Projects (`#work`) → About me (`#about`) → Process (`#process`) → Book a call
(`#book`) → Testimonials (`#testimonials`, no button) → footer (`app/v3/site-footer.tsx`, AJ's
gold mockup trimmed to its top half: no copyright bar, sign-off or wave; dark in both themes,
newsletter form → `/api/subscribe` → GHL webhook in `GHL_SUBSCRIBE_WEBHOOK_URL`). The footer is
the home's alone; site pages have none. What I build leads with Automations (lit card, filled button). The hero name is
the only `h1`; section titles are `h2`.
- Stacked sheets (`app/v3/sheet.ts`): every section after the hero is a sheet with rounded top
  corners that rides 2rem (3rem from `lg`) up over the one before, alternating `base`
  (`#08060e` / light `#f2f2f0`) and `lifted` (`#110d1d` / light `#e7e6e2`). Book is a `photo`
  sheet (shape only). A new section takes `sheetClass(tone)` and `data-sheet`, and the section
  before it needs 2–3rem of bottom room, since the overlap covers its foot. Never give a sheet
  or any ancestor of a sticky element `overflow: hidden/auto/scroll`.
- The hero is `app/v3/hero.tsx`, laid out from AJ's mockup: his black-and-white portrait
  (`public/aj-portrait-bw.webp`, from `xl` up) on the left with a crescent of light behind it,
  the pitch in the middle, the three stats down the right behind a rule, and a "What I build"
  strip at the foot linking the three Live System categories. Its words come from `HERO` and
  `heroStats` in `app/v2/v2-sections.tsx`, which the rail home's `HomeSection` also reads, so
  the two heroes cannot say different things.
- Below `xl` (no room for the portrait) the hero shows a photo fan under the buttons
  (`app/v3/hero-fan.tsx`, AJ's pick from the 2026-12-09 mockups): three photos in
  `public/hero-fan/`, each paired with a title (Certified GoHighLevel Admin, AI Automation
  Engineer, Full-Stack Developer) shown in the badge on the front card. Swipe or tap a dot to
  change it; it also advances every 3.5s, pausing 8s after a touch, never under reduced motion
  or while hidden. Check: `.superpowers/checks/hero-fan-check.mjs`.
- The home's accent is `--home-accent` (`#f4b11a`, the yellow AJ picked; a touch warmer than
  the brand gold), set on the home's root in `home-scroll.tsx` with an `-rgb` twin for
  gradients. The hero and the top bar use it in
  both themes, with no violet. In light mode accent *text* is ink, since yellow text on light
  is unreadable. "I think about" uses it too (ink text on a yellow highlight for the current
  line), and so do What I build, About me, Testimonials and Book a call: the home has no violet left.
  The name-reveal intro (root layout, every page) is yellow too.
- "What I build" (`#work`) is `app/v3/work-section.tsx`, from AJ's mockup: the heading "One
  Operator. Three Builders. Zero Fluff.", three builder cards (photos in `public/builders/`),
  and a "Choose a builder" bar with three View buttons. Cards and buttons link to
  /live-system/funnels, /automations and /apps (hrefs come from `buildOptions`). Its copy is
  the home's own. The first card is highlighted until another is hovered.
- About me is `app/v3/about-section.tsx`, from AJ's mockup: an ID badge on a yellow lanyard
  (photo `public/about/aj-id-coat.webp`, swaying via `.badge-sway` in globals.css), the story, four
  dark stat cards and the home's two buttons (`PrimaryActions`, shared with the hero). Its words
  are `ABOUT` and `HERO.pitch` from `app/v2/v2-sections.tsx` and the stats `ABOUT_STATS`
  (`app/v3/about-data.ts`), the same ones `/about` renders; only the pull quote's second line is
  the home's own. Stats are verified figures only (AJ, 2026-12-07): 4+ years in ops & systems, the
  live-builds count from `counts()`, 43 certifications, and the count of client video reviews.
- Testimonials is `app/v3/testimonials-section.tsx`, from AJ's mockup: heading and pager on the
  left, the cards fanned out on the right with the front one lit (a plain stack below `lg`).
  It reads `visibleTestimonials` from `app/v2/v2-sections.tsx`, newest first, and shows the
  first three sentences of each quote, unaltered. Cards are sized in `em` against container
  units, so the fan scales as one piece.
- The six-step process (`#process`, after About me) is `app/v3/process-section.tsx`, with AJ's
  own copy. All six steps on one screen: at `lg`+ one row of six under a yellow line that draws
  once (2.5s) when the section comes into view, lighting each step as it passes, never replaying.
  Below `lg` a vertical timeline. Lit by default (server render, phones, reduced motion); only a
  desktop that accepts motion arms the dimming (`useSyncExternalStore` on the media query).
- Book a call (`#book`) is `app/v3/book-section.tsx`, from AJ's reference: his corridor photo
  (`public/book/corridor.webp`) fills the screen, with the headline, paragraph, one button
  ("Let's Build Now" → /consult), a note and AJ's signature on the dark right side. The copy is
  AJ's own for this section (/contact keeps `CONTACT`); the photo is shown whole, never cropped
  to cover, so he stays at a natural size. The photo is dark in both
  themes, so this section's copy is always light. Below `lg` the photo sits above the copy.
- "I think about" (`app/v3/think-section.tsx`) pins to the screen on desktop while its six
  lines light up one by one. It is the one section with copy of its own (the `LINES` and
  `OUTRO` constants). On phones and under reduced motion it is a plain block, all lines lit.
  Pinning relies on `overflow-x: clip` (not `hidden`) on `<body>`; `hidden` makes the body a
  scroll container and `position: sticky` stops working site-wide.
- The home has no side rail. Its top bar (`HomeNav`) carries the logo, the six pages (Home,
  Live System, Real Results, About Me, Testimonials, Contact; Home scrolls to the top), the theme
  toggle and Book a call. Below `lg` the pages fold into a menu. The rail pages keep `SiteRail`.
- Apart from "I think about" and the three one-line captions in the hero's strip, it has no copy of its own. Every other section renders pieces exported from
  `app/v2/v2-sections.tsx` (`HomeSection`, `BuildOptionCard`, `AboutIntro`, `TestimonialCard`,
  `ContactBlock`, …), so editing copy there updates the home and the rail page together.
- Each section links through to its full rail page. The footer (`SiteFooter`) has the AJ mark, a
  one-line positioning, the socials (shared `socials` from v2-sections), Pages and More columns.
- The theme toggle is shared with the rail pages (`lib/use-site-theme.ts`).
- Only the home scrolls. The rail pages below are unchanged, and under v3 their Home
  icon navigates to "/" instead of swapping a panel.

## Site pages (formerly the rail pages)
Each is a real, server-rendered route: /live-system/[[...path]] /real-result /about /services
/credentials /ai-stack /testimonials /contact. Each page.tsx renders `<SitePage section=… />`
(`app/v3/site-page.tsx`): the home's top bar (`SiteNav` in `app/v3/home-nav.tsx`, solid, current
page lit; About stays lit on /services /credentials /ai-stack, which open from a dropdown under
About), then the section. No footer. A page built to a mockup passes a `GlowSwoosh` backdrop
(`app/v3/glow-swoosh.tsx`) through `SiteFrame`. Pages scroll normally and moving between them is real navigation; the side rail, the
fixed panel frame and arrow-key stepping are gone from them (`V2Shell`/`V2Content`/`SiteRail` now
only serve /v2, which redirects to "/" while v3 is live).
- One gold: the `gold` Tailwind token (`#f4b11a`, same as `--home-accent`) replaced every
  `persian`/`yellow` utility and hard-coded violet in `app/v2/v2-sections.tsx` and `v2-shell.tsx`;
  text on gold fills is ink. Tool brand colours (n8n, Zapier, Claude, AI Stack logos) stay. The
  shadcn `accent` token is still violet, so never use `accent` for the gold.
- The Build Room (`/live-system`) is `app/v3/build-room.tsx`: one wall of every funnel, website,
  recorded walkthrough (no-video builds are left off) and app, with chips (All, Funnels,
  Websites, Automations + a chip per stack, Apps). The filter lives in the URL
  (`app/v3/build-room-filter.ts`: `filterFromPath`, `pathFor`, `metaFor`, server-safe); tiles come
  from `app/v3/build-room-data.ts` (client data). Stack and category copy is in the plain module
  `app/v2/build-copy.ts` so server pages can read it. Old aliases (`funnels/motion`,
  `automations/mvp`) still resolve.
- Results (`/real-result`, `app/v3/results-page.tsx`), About (`/about`, `app/v3/about-page.tsx`) and
  Testimonials (`/testimonials`, `app/v3/testimonials-page.tsx`) are built to AJ's mockups
  (spec `docs/superpowers/specs/2026-12-07-results-about-testimonials-design.md`). Shared parts:
  `PageHeader`/`Gold` (`page-header.tsx`), `CtaBand` (`cta-band.tsx`). Results card lines, search
  and the verified stat pills live in `app/v3/results-data.ts`; the ₱917K is a client's revenue,
  labelled as such.
- Services, Credentials, AI Stack and Contact keep their v2 section content for now; each gets
  its own round.
  The AI Stack cards (also used by /tools) live in `lib/ai-stack.ts`.
Old `/#section` links are upgraded client-side.
Other pages (v1 design): /packages /system-builds /projects /portfolio /mentors /real-apps
/consult /tools/*  (plus noindexed dev-only previews: /preview /intro-preview /pulse-preview /slides-preview)

## AEO/GEO (AI search visibility)
Canonical origin is `SITE_URL` in `lib/structured-data.ts` (also holds the JSON-LD).
When adding or removing a public route, update `app/sitemap.ts` and `public/llms.txt`.
The certification count (43) is hand-typed in `app/credentials/page.tsx`, `public/llms.txt`
and the About stats in `app/v2/v2-sections.tsx`; the badge data in
`components/sections/certificates-explorer.tsx` is the source of truth, so update all three with it.

## Related app (separate repo)
The Funnel Section Builder was extracted out of this portfolio into its own
full-stack app (repo `funnel-section-builder`, deployed at
funnel-section-builder.vercel.app; Next.js + Supabase auth/DB). The portfolio
only links to it now (nav "MVP" + /tools cards). There is no `/tools/private`
route or `public/private/` here anymore.

## Deploy
Commit + push to `master`; AJ verifies on Vercel. Verify on the dev server before committing.

## Deeper build discipline
For non-trivial builds, read `docs/build-discipline.md` (on-demand, not loaded every session).
