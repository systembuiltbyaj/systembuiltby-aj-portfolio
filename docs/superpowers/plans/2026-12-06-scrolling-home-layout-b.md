# Scrolling Home ("Layout B") Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make "/" a scrolling page (Hero → Projects → About me → Testimonials → Book a call) on branch `layout-b`, reusing the live site's copy and data, with every existing URL untouched.

**Architecture:** A third site version, `v3`, becomes the default for "/". The v3 home is a new client page (`app/v3/home-scroll.tsx`) with a sticky top nav (`app/v3/home-nav.tsx`). It renders pieces exported from `app/v2/v2-sections.tsx`, so copy has one source. Inner pages keep `V2Shell`; under v3 their Home link navigates to "/" for real instead of swapping a panel.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind v4, framer-motion, Playwright (check scripts only).

**Spec:** `docs/superpowers/specs/2026-12-06-scrolling-home-layout-b-design.md`

## Global Constraints

- No new dependency.
- No new copy, images, claims or numbers: every string on the home already exists on the live site.
- Inter only; Dancing Script only for "Hello, I'm". Brand tokens only (violet `#5e17eb`, gold `#f6cb1f`, bg `#08060e`; light mode gold + gray `#f2f2f0`, no violet).
- Exactly one `<h1>` on "/": the hero name. Section titles on the home are `<h2>`.
- No route added or removed. `app/sitemap.ts`, `public/llms.txt`, page metadata and JSON-LD do not change.
- Nothing reaches `master` in this plan. Commits are by pathspec on `layout-b`.
- No test suite by design: each task is verified by `tsc`, ESLint on changed files, and a Playwright check against the dev server.
- Tools run as `node node_modules/...` (the `&` in the path breaks npm/npx); dev server is `node node_modules/next/dist/bin/next dev -p 3007 --webpack`.
- Check scripts live in the session scratchpad, not the repo. They launch `chromium.launch({ channel: "chrome" })` and wait 9s after load for the name-reveal intro.

## Review Focus

Inputs the spec implies but its verification list does not name. Each is pinned by a check in the task that owns the code.

1. **Reduced motion.** With `prefers-reduced-motion: reduce`, every section's content is visible without scrolling-triggered animation (nothing stuck at opacity 0). → Task 3 check.
2. **Deep link to an anchor.** Loading `/#book` directly lands with the Book a call heading inside the viewport and not hidden under the sticky nav. → Task 3 check.
3. **Narrow phone.** At 360×740 the page has no horizontal scroll (the oversized PORTFOLIO wordmark is clipped). → Task 3 check.
4. **Stored light theme.** With `localStorage["v2-theme"] = "light"`, "/" renders light (no `dark` class on `<html>`), and navigating to `/about` stays light. → Task 4 check.
5. **Back button across the two navigation styles.** "/" → click a category card → `/live-system/funnels` → browser Back returns to "/" showing the scrolling home (one `h1` "AJ BACTAD", `#work` present). → Task 4 check.

---

### Task 1: Worktree, branch, and the failing home check

**Files:**
- Create (scratchpad): `home-check.mjs`
- Commit on `layout-b`: `docs/superpowers/specs/2026-12-06-scrolling-home-layout-b-design.md`, `docs/superpowers/plans/2026-12-06-scrolling-home-layout-b.md`

**Interfaces:**
- Produces: a worktree folder `WT` on branch `layout-b` with `node_modules` available and `.env.local` copied; `home-check.mjs <baseUrl>` that prints one line per assertion and exits non-zero on any failure.

- [ ] **Step 1:** Create the worktree with the `superpowers:using-git-worktrees` skill: branch `layout-b` from `master`. Make `node_modules` available in it as a directory junction to the main folder's `node_modules` (no install), and copy `.env.local` (untracked) across. Move the two docs above from the main folder into the worktree.
- [ ] **Step 2:** Write `home-check.mjs`. Viewports: 1440×900 dark, 1440×900 light, 390×844 dark. Assertions on "/":
  - `h1` count is 1 and its text is `AJ BACTAD`;
  - elements `#work`, `#about`, `#testimonials`, `#book` exist and their document order is that order;
  - each has exactly one `h2`; the `h2` texts are `WHAT I BUILD.\nHOW IT RUNS.` / `OPERATOR FIRST. BUILDER SECOND.` / `IN THEIR WORDS.` / `TELL ME WHAT BREAKS.\nI'LL MAP THE FIX.` (compare case-insensitively, whitespace-normalised);
  - no rail: `aside` count is 0;
  - `document.documentElement.scrollWidth <= window.innerWidth`;
  - no `pageerror` events.
  It saves a screenshot per section per viewport into the scratchpad.
- [ ] **Step 3:** Start the dev server in the worktree; run `home-check.mjs http://localhost:3007`. Expected: FAIL (rail present, anchors missing), proving the check detects the current home.
- [ ] **Step 4:** Commit the two docs by pathspec: `docs: design and plan for the scrolling home (layout B)`.

### Task 2: Make the v2 pieces reusable, with v2 unchanged

**Files:**
- Create: `lib/use-site-theme.ts`
- Modify: `app/v2/v2-sections.tsx`, `app/v2/v2-shell.tsx`, `app/v2/v2-content.tsx`

**Interfaces:**
- Produces, from `lib/use-site-theme.ts`: `useSiteTheme(): { dark: boolean; toggleTheme: () => void }` — the logic now in `V2Shell` (read `v2-theme` on mount, drive the `dark` class on `<html>`, restore on unmount, persist on toggle), moved verbatim.
- Produces, from `app/v2/v2-shell.tsx`: `export function GlobeBackdrop({ still, dark })` (existing component, now exported).
- Produces, from `app/v2/v2-sections.tsx` (all `export`):
  - `CARD`, `MUTED`, `FAINT`, `Eyebrow`
  - `Title({ children, as = "h1" }: { children: React.ReactNode; as?: "h1" | "h2" })`
  - `type HeroLink = { href: string; onClick?: React.MouseEventHandler<HTMLAnchorElement> }`
  - `HomeSection({ seeWork, credentials }: { seeWork: HeroLink; credentials: HeroLink })` — the two `<button>`s become `<Link>`s with the same classes
  - `buildOptions: { id: BuildTab; href: string; title: string; blurb: string; count: string; art: string; icon: React.ReactNode }[]` (the array now inside `BuildsChooser`, plus `href` = `/live-system/${id}`)
  - `BuildOptionCard({ option, onClick, style }: { option: (typeof buildOptions)[number]; onClick?: React.MouseEventHandler<HTMLAnchorElement>; style?: React.CSSProperties })` — an `<a href>`; `BuildsChooser` renders it with an `onClick` that calls `preventDefault()` then `onPick(option.id)` unless a modifier key is held (same rule as the rail links)
  - `BUILDS_INTRO` (the chooser's intro paragraph string)
  - `WalkthroughCard` (existing)
  - `TestimonialCard({ t, onPlay }: { t: Testimonial; onPlay: (t: VideoTestimonial) => void })` (the `<article>` now inlined in `TestimonialsSection`), `TestimonialLightbox`, `visibleTestimonials` (the filtered list), `type VideoTestimonial`
  - `AboutIntro({ as = "h1" }: { as?: "h1" | "h2" })` — eyebrow, title, the two paragraphs, the four stats
  - `AboutPhotos({ className }: { className?: string })` — the two-column collage; `AboutSection` passes its current width classes
  - `IntroVideoCard` (existing)
  - `ContactBlock({ as = "h1" }: { as?: "h1" | "h2" })` — the heading, paragraph, two buttons and socials now inside `ContactSection`
- Changed call site in `app/v2/v2-content.tsx`: `<HomeSection seeWork={…} credentials={…} />` with `href` `/live-system` and `/credentials`, and `onClick` handlers that `preventDefault()` and call `goSection("builds")` / `goSection("credentials")` unless a modifier key is held.

- [ ] **Step 1:** Extract `useSiteTheme` and use it in `V2Shell`; export `GlobeBackdrop`.
- [ ] **Step 2:** Make the `v2-sections.tsx` extractions listed above. Each v2 section keeps rendering exactly what it renders today, now composed from the exported pieces.
- [ ] **Step 3:** Update the `HomeSection` call site in `v2-content.tsx`.
- [ ] **Step 4:** Verify v2 is unchanged. Run `tsc --noEmit` (exit 0) and ESLint on the four files (exit 0). Run the previous session's regression script pattern against the dev server: `/`, `/live-system`, `/live-system/funnels`, `/live-system/automations/motion`, `/live-system/apps`, `/about`, `/testimonials`, `/contact` each have one `h1` with the same text as on `master`, and no page errors. Click "See What I've Built" on `/`: URL becomes `/live-system`. Click a chooser card on `/live-system`: URL becomes `/live-system/funnels` without a full reload (a `window.__mark` set before the click survives).
- [ ] **Step 5:** Commit by pathspec: `refactor(v2): export section pieces and the theme hook for reuse`.

### Task 3: The scrolling home

**Files:**
- Create: `app/v3/home-scroll.tsx`, `app/v3/home-nav.tsx`
- Modify: `lib/site-version.ts`, `app/page.tsx`, `app/v2/page.tsx`, `app/globals.css` (only if smooth scrolling needs a rule)

**Interfaces:**
- Consumes: everything Task 2 produces.
- Produces, from `lib/site-version.ts`:
  - `type SiteVersion = "v1" | "v2" | "v3"`; `SITE_VERSION` is `"v1"` or `"v2"` when the env var says so, otherwise `"v3"`
  - `isV2Live()` — true only for `"v2"` (meaning unchanged: the rail home owns "/")
  - `isV3Live()` — true only for `"v3"`
  - `isHomeAtRoot()` — true for `"v2"` and `"v3"` (v2's sections link Home to "/" rather than "/v2")
- Produces: `export function HomeScroll()` from `app/v3/home-scroll.tsx`; `export function HomeNav({ dark, onToggleTheme, active }: { dark: boolean; onToggleTheme: () => void; active: HomeAnchor | null })` and `export const HOME_ANCHORS = ["work", "about", "testimonials", "book"] as const; export type HomeAnchor = (typeof HOME_ANCHORS)[number]` from `app/v3/home-nav.tsx`.
- `app/page.tsx`: v1 → `<V1Home />`, v2 → `<V2Content />`, v3 → `<HomeScroll />`. `app/v2/page.tsx`: redirect to "/" when `isHomeAtRoot()`. `SECTIONS[0].href` in `v2-shell.tsx`: "/" when `isHomeAtRoot()`.

Decisions the spec fixes for this task:
- Root wrapper carries the page background (`bg-[#f2f2f0] dark:bg-[#08060e]`) and text colours, as `V2Shell` does; the layout's own chrome is already hidden on "/" by `ChromeGate`.
- Hero: a `<section>` one screen tall on `lg` (`lg:h-[100dvh]`, `min-h-[100dvh]` below), `overflow-hidden`, `GlobeBackdrop` behind it, `HomeSection` inside with `seeWork={{ href: "#work" }}` and `credentials={{ href: "/credentials" }}`.
- Sections `#work`, `#about`, `#testimonials`, `#book` each have `scroll-mt` equal to the nav height so anchors do not land under the nav.
- Featured picks, one array at the top of `home-scroll.tsx`: `clientProjects[0]`, `clientProjects[1]`, `n8nProjects[0]`, the `coachingFunnels` entry titled "Self Love Co", the first `coachingFunnels` entry with a different title, and the `mvpApps` entry with `available: true`. Cards are numbered 01–06. Video builds and the app use `WalkthroughCard` with their group accent (`#f6cb1f`, `#EA4B71`, `#2dd4bf`); funnels use the same card markup as `FunnelsPanel`'s link cards.
- Reveal-on-scroll is a local `Reveal` wrapper using framer-motion `whileInView` with `viewport={{ once: true }}`; when `useReducedMotion()` is true it renders a plain `<div>`. (`components/motion/scroll-reveal.tsx` ignores reduced motion, so it is not used here.)
- Nav: fixed, `z-40`, transparent at the top and `bg-white/85 dark:bg-[#0b0814]/85 backdrop-blur-xl` plus a hairline border once `scrollY > 24`. Anchors are plain `<a href="#…">`; smooth scrolling comes from `scroll-behavior: smooth` on `html` inside `@media (prefers-reduced-motion: no-preference)`, scoped so other pages are unaffected (a class the home adds to `<html>` while mounted). `aria-current="true"` on the anchor whose section is in view. Below `md`: mark, "Book a call", and a menu button (`aria-expanded`) that opens a panel with the three anchors and the theme toggle; Escape and choosing a link close it.
- Footer: `© {year} System Built by AJ` and links to `/live-system`, `/real-result`, `/about`, `/services`, `/credentials`, `/ai-stack`, `/testimonials`, `/contact`.
- Legacy hashes: on mount, if `location.hash` is not one of `HOME_ANCHORS` and maps to an inner section, `router.replace()` to that section's URL. The mapping is `legacyHashUrl(hash: string): string | null`, exported from `app/v2/v2-content.tsx` and built on its existing `routeFromPath`/`toUrl`; `V2Content` uses the same function.

- [ ] **Step 1:** Add v3 to `lib/site-version.ts`; update `app/page.tsx`, `app/v2/page.tsx`, and `SECTIONS[0].href`.
- [ ] **Step 2:** Build `home-nav.tsx`.
- [ ] **Step 3:** Build `home-scroll.tsx`: hero, work, about, testimonials, book, footer.
- [ ] **Step 4:** Extend `home-check.mjs` with the Review Focus checks owned here:
  - with `reducedMotion: "reduce"`, for each of the four section `h2`s `getComputedStyle(el).opacity === "1"` and no ancestor up to the section has opacity `< 1`, checked without scrolling;
  - loading `/#book` directly: after 9s the `#book` `h2`'s `getBoundingClientRect().top` is `>=` the nav's height and `<` the viewport height;
  - at 360×740: `scrollWidth <= innerWidth`.
  And the interaction checks from the spec: each nav anchor click puts its section's top within the viewport; "Book a call" has `href="/consult"`; clicking the first featured video card's play button adds an `iframe` whose `src` starts with `https://www.youtube.com/embed/` or `https://player.vimeo.com/`; clicking the first testimonial video opens a `[role=dialog]`, Escape closes it.
- [ ] **Step 5:** Run `home-check.mjs` → all PASS. Run `tsc --noEmit` and ESLint on changed files → exit 0. Look at every section screenshot in all three viewports and fix what reads wrong (overlap, cramped spacing, unreadable text in light mode).
- [ ] **Step 6:** Commit by pathspec: `feat(v3): scrolling home page`.

### Task 4: Inner pages under v3, and the docs

**Files:**
- Modify: `app/v2/v2-shell.tsx`, `app/v2/v2-content.tsx`, `CLAUDE.md`
- Create (scratchpad): `inner-check.mjs`

**Interfaces:**
- Consumes: `isV3Live()`, `legacyHashUrl()`.
- Behaviour: when `isV3Live()`, `V2Content`'s `goSection("home")` calls `router.push("/")` (Next `useRouter`) instead of swapping the panel, the rail's Home link and logo are not intercepted, and the arrow-key cycle skips Home. Under v2 nothing changes.

- [ ] **Step 1:** Implement the behaviour above.
- [ ] **Step 2:** Write `inner-check.mjs`:
  - `/live-system`, `/about`, `/testimonials`, `/contact` each show the rail (`aside` count 1) and one `h1`;
  - on `/about`, clicking the rail's Home link ends at pathname `/` with `#work` present and no `aside`;
  - `/#live-system/funnels` ends at pathname `/live-system/funnels`;
  - Review Focus 4: with `localStorage["v2-theme"] = "light"` set before load, "/" has no `dark` class on `<html>`; click footer link "About" → `/about` still has no `dark` class;
  - Review Focus 5: "/" → click the "Funnels & Websites" card → pathname `/live-system/funnels` → `page.goBack()` → pathname `/`, one `h1` "AJ BACTAD", `#work` present.
- [ ] **Step 3:** Run `inner-check.mjs` and `home-check.mjs` → all PASS; `tsc` and ESLint on changed files → exit 0.
- [ ] **Step 4:** Update project `CLAUDE.md`: the version switch now has v3 (scrolling home at "/", default); where the v3 files live; inner pages keep the rail; rollback is `NEXT_PUBLIC_SITE_VERSION=v2`.
- [ ] **Step 5:** Commit by pathspec: `feat(v3): inner pages link home to the scrolling page; document v3`.

### Task 5: Release check and preview

**Files:** none modified.

- [ ] **Step 1:** `node node_modules/next/dist/bin/next build --webpack` in the worktree → succeeds.
- [ ] **Step 2:** Start the dev server with `NEXT_PUBLIC_SITE_VERSION=v2`; confirm "/" shows the rail home (`aside` count 1, `h1` "AJ BACTAD"). Stop it.
- [ ] **Step 3:** Secret scan on the branch diff: `git diff master...layout-b | grep -iE "(api_key|secret|password|token)"` → no matches that are credentials.
- [ ] **Step 4:** Push `layout-b` to `origin` (branch only; `master` untouched). Report the branch name and how to open its Vercel preview.
- [ ] **Step 5:** Stop the dev server; leave the worktree in place for the section-by-section pass.
