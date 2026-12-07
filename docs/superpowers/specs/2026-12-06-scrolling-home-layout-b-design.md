# Scrolling home page ("Layout B") — design

Date: 2026-12-06
Status: draft, waiting on AJ's approval
Branch: `layout-b` (not yet created)

## Intent

AJ wants the portfolio home page to read as one scrolling page instead of a fixed
screen with a side rail. Scrolling the home page should show, in order: the hero,
projects, about me, testimonials, then book a call.

Two references set the direction:

- A reel of Clive Llora's portfolio (`here sampe.mp4` on AJ's Desktop): magazine
  hero with a giant "PORTFOLIO" word behind a cut-out photo, then selected
  projects, about, what clients say, contact. This is the layout target for this
  pass.
- https://portfolio.yanzcruz.com/: a long scroll page with an intro screen, a
  soundtrack, and scroll-driven set pieces. This is the target for a later pass,
  once the scrolling layout exists and AJ has seen it.

AJ's words: "I just want to change the layout for now", "same color branding and
copywrite on mine", "create a branch B for this but this would be the main, our
improved", "after that if we can improve it with something like [the Yanz site]".

## Goals

1. "/" becomes a scrolling page: Hero → Projects → About me → Testimonials → Book a call.
2. Brand, fonts and copy are unchanged. Every word on the new page already exists
   on the live site today.
3. Every existing URL keeps working and keeps its content, metadata and canonical.
4. The work lands on a branch AJ can review on a Vercel preview link before it
   replaces the live home page.
5. Going back to the current home is a setting change, not a code revert.

## Non-goals (this pass)

- Music, the intro "enter" screen, pinned scroll scenes, the draggable badge, the
  fanned 3D work carousel, the quiz, the "door" call to action. These are the
  Yanz-style pass and get their own design after AJ reviews this one.
- New copy, new images, new claims or numbers.
- Restyling the inner pages (/live-system, /real-result, /about, /services,
  /credentials, /ai-stack, /testimonials, /contact). They keep the side rail.
- Any new dependency.

## Anti-goals (would make this a failure even if it works)

- Breaking or redirecting an indexed URL, or changing a page's title/canonical.
- A second font, or colours outside the brand tokens.
- Stating anything about AJ's work that the live site does not already state.
- Reaching `master` before AJ has approved the preview.
- Two home pages that drift: the hero copy must have one source, not a copy.

## Constraints

- Next.js 16 App Router, React 19, Tailwind v4, framer-motion. No test suite by
  design: verification is typecheck + lint on changed files + build + a
  dev-server check (project `CLAUDE.md`).
- Dark by default; the home also supports the light toggle (gold + neutral gray,
  no violet in light mode).
- Inter only; Dancing Script only for the "Hello, I'm" line.
- One `<h1>` per page.
- The working tree is shared with other Claude sessions. Commits are by pathspec.
  The branch must not disturb a session that has `master` checked out.
- `npm`/`npx` break on the `&` in the path; tools run as `node node_modules/...`
  and the dev server as `next dev --webpack`.

## Approaches considered

**A. New scrolling home, inner pages untouched (chosen).** "/" gets a new scroll
page that shows a short version of each section and links through to the full
pages that already exist. Trade-off: the inner pages keep the rail look until a
later pass, so the site has two navigation styles for a while.

**B. Stack all nine current sections into one page.** Nothing is cut, but each
section was built to fit one screen with its own inner scrolling
(`ScrollGrid`, `min-h-full`, height maths tied to `100dvh`). Each would need
rework and the page would be very long. Rejected: more work for a worse page.

**C. Restyle every page now.** The whole site would match. Rejected: far beyond
"change the layout for now".

AJ picked A.

## Design

### Version switch

`lib/site-version.ts` today has `"v1" | "v2"` and decides what "/" serves. Add
`"v3"` and make it the default on this branch:

| `NEXT_PUBLIC_SITE_VERSION` | "/" serves |
|---|---|
| `v1` | v1 home (unchanged) |
| `v2` | current rail home (unchanged) |
| `v3` or unset | new scrolling home |

Rolling back after launch is then: set the variable to `v2` in Vercel and redeploy.

`isV2Live()` currently means "v2 owns `/`". The inner pages need a separate
question answered: "is the rail's Home icon a panel swap or a real page?" Under
v3 the rail's Home icon and logo are real links to "/" (full navigation to the
scrolling home); under v2 they keep today's in-place panel swap. `/v2` keeps
redirecting to "/" under v3, as it does under v2.

### Page structure

```
┌──────────────────────────────────────────────────────────────┐
│ [AJ mark]        Work   About   Testimonials   ☾  [Book a call]│  sticky top nav
├──────────────────────────────────────────────────────────────┤
│ HERO (one screen tall)                                        │
│  PORTFOLIO (giant word, behind)                               │
│  Hello, I'm                                    5+  Years      │
│  AJ BACTAD            [cut-out photo]         10+  Projects   │
│  AI AUTOMATION & BUSINESS SYSTEMS ENGINEER     5+  Clients    │
│  I build the systems behind the business…    [Certificates]   │
│  [Book a Free Consultation →] [See What I've Built]  socials  │
│  Tools I build with ▸▸▸ marquee                               │
├──────────────────────────────────────────────────────────────┤
│ #work  PROJECTS                                               │
│  System builds / What I build. How it runs.                   │
│  [Funnels & Websites] [Automations & Systems] [Apps & Products]│
│  Featured: 01 02 03 / 04 05 06 numbered cards                 │
│  [See everything I've built →]                                │
├──────────────────────────────────────────────────────────────┤
│ #about  ABOUT ME                                              │
│  photos │ Operator first. Builder second.                     │
│         │ two paragraphs · 4 stats · intro video              │
│         │ [More about me] [Services] [Credentials] [AI Stack] │
├──────────────────────────────────────────────────────────────┤
│ #testimonials  TESTIMONIALS                                   │
│  In their words.   three testimonial cards (video opens)      │
│  [All testimonials →]                                         │
├──────────────────────────────────────────────────────────────┤
│ #book  BOOK A CALL                                            │
│  Tell me what breaks. I'll map the fix.                       │
│  [Book a free consult] [Message on WhatsApp]   socials        │
├──────────────────────────────────────────────────────────────┤
│ footer line: © System Built by AJ · links to the inner pages  │
└──────────────────────────────────────────────────────────────┘
```

### Sections

Each section reuses copy and data that is on the live site today. Source in
brackets.

1. **Top nav** (new). Sticky, translucent over the hero, solid after scrolling.
   Left: the AJ mark, links to "/". Middle: Work, About, Testimonials as anchor
   links that smooth-scroll (instant under reduced motion). Right: theme toggle
   and "Book a call" → `/consult`. The link for the section in view is marked as
   current. Under `md`: the mark, the "Book a call" button, and a menu button
   that opens the three anchors plus the theme toggle.

2. **Hero** [`HomeSection` in `app/v2/v2-sections.tsx`]. Same content and
   arrangement as today's home: "Available for projects" pill, PORTFOLIO
   wordmark, "Hello, I'm", name (the page's only `h1`), role line, pitch, two
   buttons, tools marquee, three stats, Certificates & Badges button, socials,
   cut-out photo. It fills one screen (`min-h-[100dvh]`) and the globe video
   backdrop sits behind the hero only. Changes: "See What I've Built" scrolls to
   `#work`; "Certificates & Badges" links to `/credentials`. `HomeSection` stays
   the single source: it takes its two actions as props so the v2 panel and the
   v3 hero render the same component.

3. **Projects** `#work` [`BuildsChooser` + data in
   `app/system-builds/system-builds-content.tsx` and
   `app/projects/projects-content.ts(x)`].
   - Eyebrow "System builds", title "What I build. How it runs.", and the
     existing intro paragraph.
   - The three existing category cards, as links to `/live-system/funnels`,
     `/live-system/automations`, `/live-system/apps`.
   - A "Featured" row of six numbered cards (01–06), using each item's existing
     title, description, thumbnail and badge. First pick, for AJ to swap freely:
     the first two entries of `clientProjects` (GHL Project), the first entry of
     `n8nProjects`, the "Self Love Co" funnel and the first entry of
     `coachingFunnels` that is not Self Love Co, and the Learning Hub from
     `mvpApps`. Video items play in place (existing `WalkthroughCard`); funnels
     open the live funnel in a new tab; the Learning Hub opens its sign-up page.
     The featured list is one small array of references at the top of the new
     file, so changing the picks is a one-line edit each.
   - "See everything I've built" → `/live-system`.

4. **About me** `#about` [`AboutSection`]. Photo collage (the six existing
   photos, two staggered columns; on phones it follows the copy, as it does on
   `/about` today), eyebrow "About", title "Operator first. Builder
   second.", the two existing paragraphs, the four stats, the intro video card.
   Then four links: "More about me" → `/about`, "Services" → `/services`,
   "Credentials" → `/credentials`, "AI Stack" → `/ai-stack`. The Technical Stack
   table stays on `/about` only.

5. **Testimonials** `#testimonials` [`TestimonialsSection`]. Eyebrow, "In their
   words.", the existing sub-line, and the three visible testimonial cards
   (Coach Lish Aquino, Josh Broach, Fabi Paolini; the two hidden ones stay
   hidden). Video cards open the existing lightbox. "All testimonials" →
   `/testimonials`.

6. **Book a call** `#book` [`ContactSection`]. "Tell me what breaks. / I'll map
   the fix.", the existing paragraph, "Book a free consult" → `/consult`,
   "Message on WhatsApp", socials. Full-bleed, with the violet→gold
   `.glow-border` treatment on the panel so the page ends on the brand's
   signature effect.

7. **Footer line** (new, minimal). "© {year} System Built by AJ" and plain links
   to Live System, Real Result, About, Services, Credentials, AI Stack,
   Testimonials, Contact. This gives crawlers and visitors a path to every inner
   page now that the rail is not on the home.

### Headings

The hero name is the only `h1`. Section titles on the home are `h2`. The shared
`Title` component renders `h1` today because each v2 route shows one section; it
gains an `as` prop (default `h1`) so the home can ask for `h2` without changing
any inner page.

### Motion

Sections fade and rise into view once as they enter the viewport, using the
existing helpers in `components/motion/` (`ScrollReveal`, `StaggerChildren`).
Reduced-motion visitors get no movement. Nothing is pinned or scroll-jacked in
this pass.

### Theme

The theme toggle logic (read `v2-theme` from localStorage on mount, drive the
`dark` class on `<html>`, restore on unmount) lives inside `V2Shell` today. It
moves into a small shared hook so the home nav and the rail use the same code
and the same stored preference. A visitor who picked light mode on the home sees
light mode on the inner pages and the reverse.

### Old links

`V2Content` upgrades pre-route links like `/#live-system/funnels` to
`/live-system/funnels`. The scrolling home keeps that behaviour for any hash
that names an inner section. The hashes `#work`, `#about`, `#testimonials` and
`#book` are the home's own anchors and scroll instead. Consequence, accepted:
an old `/#about` or `/#testimonials` link now scrolls to that section of the
home rather than opening the separate page.

### SEO

No route is added or removed, so `app/sitemap.ts` and `public/llms.txt` do not
change. "/" keeps its metadata and canonical. The JSON-LD is untouched. The home
gains real links to every inner page (category cards, section links, footer).

### Files

- New: `app/v3/home-scroll.tsx` (the page, client component), `app/v3/home-nav.tsx`
  (top nav), `lib/use-site-theme.ts` (the shared theme hook).
- Changed: `lib/site-version.ts` (add v3), `app/page.tsx` (serve v3),
  `app/v2/v2-shell.tsx` (use the theme hook; Home link behaviour under v3),
  `app/v2/v2-content.tsx` (Home navigation under v3), `app/v2/v2-sections.tsx`
  (export the pieces the home reuses; `Title` `as` prop; `HomeSection` action
  props), project `CLAUDE.md` (describe v3 and the version switch).
- `app/v2/v2-sections.tsx` is already 1,760 lines. This pass exports from it
  rather than splitting it; splitting is a separate cleanup.

### Branch and release

1. Create `layout-b` from `master` in its own git worktree folder, so sessions
   working on `master` in the main folder are not disturbed.
2. Build and verify there. Push `layout-b`; Vercel builds a preview URL for the
   branch (assumption: the Vercel project has preview deployments on, which is
   the default. If it does not, AJ reviews on the local dev server instead).
3. AJ reviews the preview. Changes go on the branch.
4. On AJ's explicit go: merge `layout-b` into `master` and push. Until then
   nothing on `master` changes.

### Verification

- `node node_modules/typescript/bin/tsc --noEmit` exits 0.
- ESLint on every changed file exits 0.
- `next build` succeeds.
- On the dev server with Playwright, at 1440×900 dark, 1440×900 light and
  390×844 dark:
  - "/" scrolls through hero, work, about, testimonials, book in that order;
  - exactly one `h1`;
  - each nav anchor lands on its section; "Book a call" goes to `/consult`;
  - a featured video plays in place; a testimonial video opens the lightbox;
  - no page errors in the console;
  - no horizontal scroll at 390px.
- `/live-system`, `/about`, `/testimonials`, `/contact` still render with the
  rail, and the rail's Home icon lands on the scrolling home.
- `/#live-system/funnels` still upgrades to `/live-system/funnels`.
- With `NEXT_PUBLIC_SITE_VERSION=v2`, "/" shows the current rail home.

## Left to the builder

- Exact spacing, section padding and breakpoints, matched to the existing v2
  scale (`max-w-[1340px]`/`[1500px]` containers, existing type sizes).
- How the nav marks the section in view (IntersectionObserver or scroll position).
- Whether the six featured cards are a grid or a horizontally scrolling row on
  phones.
- Mobile menu presentation.

## After this pass (not designed yet)

Candidates from the Yanz reference, each needing its own decision and assets:

| Set piece | What it would need from AJ |
|---|---|
| Intro "enter" screen + soundtrack player | A track AJ has the rights to use |
| Lines that light up while scrolling | A short list of lines (can come from existing copy) |
| Fanned 3D work carousel | Nothing new; uses project thumbnails |
| Horizontal process strip | Process steps (exist on /services) |
| Big stat numbers + testimonial "receipts" | Nothing new |
| Draggable ID badge | One portrait image |
| Closing "door" call to action | One or more generated images (prompts to be written) |

## Status after the first build (2026-12-06)

Built on `layout-b` (commits `1183ea3`..`1e02df9`), pushed, waiting on AJ's review. A fresh
reviewer read the whole branch; its three Important findings and two re-graded ones were fixed
in `1e02df9`.

Decisions taken during the build that differ from the text above:

- The Book a call panel is a centred rounded card (max 1100px), not full-bleed: the
  `.glow-border` effect needs a rounded box to draw on. Light mode gets a gold border instead
  of the glow, because the glow is violet.
- Scroll reveals are a small hand-rolled `Reveal` in `home-scroll.tsx`, not the helpers in
  `components/motion/`: those ignore reduced motion and render hidden on the server.
- Smooth scrolling is done in script (`home-nav.tsx`), and the target section takes focus.
- `isV2Live()` was removed; `isV3Live()` and `isHomeAtRoot()` replace it.
- The rail's Home icon stays a click handler and routes through `router.push("/")` under v3.
  The arrow-key cycle and pager dots skip Home.
- `GlobeBackdrop` waits for hydration before swapping the video for the poster. This fixed a
  hydration error for reduced-motion visitors that also existed on the rail pages.

Changed after AJ's first look (2026-12-06): the home keeps the site rail. AJ asked for "the
other nav" on the home, and chose rail + section links over a rail alone or a longer top bar.
The rail is now `SiteRail`, extracted from `V2Shell` and shared. The top bar lost its logo,
theme toggle and phone menu (the rail has all three) and keeps the three section links and
Book a call. On phones the section links are hidden. This supersedes "Top nav" in the Sections
list above and the "no rail" line in the page sketch.

Section pass 1 (2026-12-06): "I think about", the first Yanz-style set piece, added as the
second band (`app/v3/think-section.tsx`). AJ supplied the copy and a screen recording of the
reference section. Desktop: pinned for about 2.3 screens of scroll; lines go dim → lit, the
current one gets a bar (violet dark, gold light); an outlined counter runs 01–06; the closing
sentence fades in last. Phones and reduced motion: static, every line lit. `<body>` moved from
`overflow-x: hidden` to `clip` so sticky positioning works.

Section pass 2 (2026-12-06): hero restaged from AJ's mockup image and a recording of the
reference hero (`app/v3/hero.tsx`). Two-tone name ("AJ" white, "BACTAD" violet gradient), role
line in an outlined box, portrait on a glowing disc, stats as violet numbers with dividers,
outlined Certificates button, round social icons, arcs of light at the edges, and two ribbons
crossing the foot that scroll in opposite directions. Calls made: (1) it is a separate
component from the rail home's `HomeSection`, sharing copy through `HERO`, so the `v2` rollback
still renders today's home exactly (checked: 62/62); (2) dark mode has no gold in the hero,
following the mockup; light mode is the gold version, and now shows the portrait too; (3) the
globe video is not used on this hero; (4) the portrait shows from 1280px up, since at 1024 it
sat on the copy; (5) the ribbon keywords are AJ's, from the mockup.
AJ's status at the end of the session: "Don't merge. Let's continue next time. I will improve
this." Nothing is merged; `layout-b` holds everything.

Section pass 3 (2026-12-06): AJ replaced the violet hero with a second mockup and asked for
"exactly" its layout, in the yellow of a second reference image, using his photo `C.png` and
his current logo. Built in `app/v3/hero.tsx`: portrait left, copy centre, stats right behind a
rule, "What I build" strip at the foot. The ribbons, the disc, the wordmark, the Certificates
button and the social icons are gone from the hero, because the mockup has none of them.
Calls made: (1) the yellow sampled from his reference is `#f4b11a`, not the brand gold
`#f6cb1f`; it is the home's `--home-accent`, one line to change; (2) the photo had a flat gray
studio backdrop, cut out locally (plane fit + flood fill; script kept at
`.superpowers/checks/cutout.mjs`), 714px square, so it is slightly soft on large or high-density
screens; a larger original would fix that; (3) the rail stays (AJ chose it earlier) and holds
his current logo, where the mockup shows a wordmark in a top bar; (4) the strip's captions are
cut from each category's existing blurb; the mockup's "client products" under Apps & Products
was not used, because the site and the proof ledger say those apps are his own; (5) the hero
uses a minimum height, not a fixed one, so nothing clips when the buttons wrap on short screens;
(6) sections below the hero still use violet in dark mode: whether the whole home moves to
yellow is AJ's call.

Section pass 4 (2026-12-06): About me rebuilt from AJ's mockup (`app/v3/about-section.tsx`):
ID badge on a lanyard, story with "BUILDER" in yellow, pull quote, four dark stat cards, the two
home buttons. Calls made: (1) the badge photo is the one AJ supplied, in colour (I first showed
it in black and white to match the mockup and reverted that); (2) the photo collage, intro video
and the links to /about, /services, /credentials and /ai-stack are gone from the home's About,
because the mockup has none; the footer and rail still link those pages; (3) the story drops the
"But the mindset stayed the same…" sentence on the home, as the mockup does, and the pull quote
adds one new line, "Systems that actually run the business."; (4) "BUILDER" and the stat numbers
are yellow in light mode too, as the mockup shows, an exception to "no yellow text on light" that
holds because they are large display type or sit on dark cards; (5) the badge role reads "AI
Automation Specialist", from the mockup.

Section pass 5 (2026-12-06): "What I build" rebuilt from AJ's mockup
(`app/v3/work-section.tsx`), replacing the three category cards and the six featured builds.
Calls made: (1) AJ's three photos are full frames on dark backdrops and cannot be cut out
(dark shirt on dark), so each is the card's background and the mockup's graphics (slash, flow
diagram, code pane) are drawn in the empty part of each photo, not behind him; (2) the featured
videos are gone from the home, as the mockup has none; they are one click away on the Live System
pages; (3) the headline, intro, card titles and captions are new copy from the mockup. "The
Funnel Builder" is used as one of three roles under "One Operator"; AJ's profile says not to
position him as a funnel builder overall, and the hero still leads with "AI Automation &
Business Systems Engineer".
Also on the About badge, at AJ's request: the photo is now `aj-id-coat.webp` (his camel-coat
portrait), the lanyard reads "System Built by AJ", and the yellow block reads "Certified
GoHighLevel Admin" (my suggestion; he asked for ideas).

Known small issues, left for the section-by-section pass:

- `FEATURED` renders fewer than six cards without warning if a pick disappears from the data
  (for example if the "Self Love Co" funnel is renamed).
- Printing the home from the top leaves below-the-fold sections blank (no print rule for `Reveal`).
- After Back restores a scroll position on "/", sections above the viewport fade in only when
  scrolled up to.
- The rail on phones (same on the rail pages): tapping outside does not close it, and Escape
  does not either. The testimonial lightbox does not lock page scroll on the home.
  `<header>` and `<footer>` sit inside the layout's `<main>`.
- `CARD` is exported from `v2-sections.tsx` but unused outside it; the `isPlainClick` condition
  is still inlined in two older places; the `FOCUS` class string is duplicated in both v3 files.
- The home imports `legacyHashUrl` from `v2-content.tsx`; moving `routeFromPath`, `toUrl` and
  `legacyHashUrl` into `v2-route.ts` would drop that import.
- The rail chooser cards on `/live-system` are now links, so Space no longer activates them
  (Enter does).
- Not verified on real devices (iOS Safari, touch, overscroll).

Section pass 6 (2026-12-06): About text centred on the lanyard and yellow block, About buttons
removed, intro animation recoloured yellow. Booking rebuilt from AJ's reference on his corridor
photo (`app/v3/book-section.tsx`, button "Let's Build Now", copy from the shared `CONTACT`).
New six-step process section after About (`app/v3/process-section.tsx`), pinned sideways row on
desktop, plain grid elsewhere. Open copy note: step 06 ("make sure your system generates
consistent leads, appointments, and revenue") reads as an outcome promise; AJ to confirm.

Section pass 7 (2026-12-07): the home's side rail is gone; the top bar carries the logo, AJ's six
pages, the theme toggle and Book a call. Booking takes AJ's new copy and his signature, and the
photo shows whole instead of cropping to cover. Then, from mockups AJ picked (see
`docs/superpowers/specs/2026-12-07-process-footer-sheets-design.md`): the process shows all six
steps on one screen under a line that draws once; a brand footer replaces the link strip; every
section after the hero is a rounded stacked sheet in alternating tones.

Section pass 8 (2026-12-07): the home's nav reads Home · The Build Room · Results · About ·
Testimonials · Contact; the gold footer from AJ's mockup with a newsletter form (`/api/subscribe` →
GHL webhook). Then every nav page and About tab moved onto the home's frame (top bar, gold
footer, one gold) and `/live-system` became The Build Room gallery wall (AJ picked option C).
See `docs/superpowers/specs/2026-12-07-nav-footer-design.md` and
`docs/superpowers/specs/2026-12-07-pages-frame-build-room-design.md`.
