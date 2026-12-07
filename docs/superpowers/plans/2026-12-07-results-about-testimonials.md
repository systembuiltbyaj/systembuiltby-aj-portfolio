# Results, About and Testimonials Pages: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax for tracking. **Run inline by the main session:** AJ's three mockups exist only in that session's context, so no task is handed to a subagent.

**Goal:** rebuild `/real-result`, `/about` and `/testimonials` to match AJ's three mockups, with every figure verified, and add the About dropdown to the top bar.

**Architecture:**
- New client components in `app/v3/`, one per page, plus three shared parts (header, swoosh, CTA band).
- `SitePage` routes the `screens`, `about` and `testimonials` sections to the new pages instead of the v2 sections.
- The v2 sections stay as they are for `/v2`.
- The data (`screens`, `testimonials`, `aboutStack`, `counts()`) is reused. The only new data is the screen descriptions.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind v4, TypeScript, next/image. Checks are Playwright scripts in `.superpowers/checks/`, using the same `open()`/`check()` pattern as `pages-check.mjs`.

**Spec:** `docs/superpowers/specs/2026-12-07-results-about-testimonials-design.md`

## Global Constraints

- No new dependencies. Inter only. One gold, `#f4b11a`, via `var(--home-accent)` or the `gold` token. No violet.
- Light theme: background `#f2f2f0`, white cards, gold fills with ink `#14101f` text. No gold text on light; use ink instead. The swoosh is fainter.
- Exactly one `h1` per page. No sideways scroll at 390. No console errors.
- The figures are those in the spec's numbers table. Computed ones come from `counts()` and `screens.length` at build time.
- ₱917K pill label: "Client revenue tracked, 1 month".
- About CTA band middle text: "Want a setup like this for your business? Let's build your system."
- Ship rule: once a task's checks pass and its 1440 dark screenshot matches the mockup, commit on `layout-b`, push, fast-forward `master` and push.
- Commit only the task's own paths; never use `git add -A`.

## Review Focus

1. **A search with no matches** shows "No results for '…'" and never an empty grid. A search with spaces or mixed case still matches. Pinned in Task 2's check.
2. **Phone width (390):**
   - the laptop, stat pills and CTA band stack without sideways scroll;
   - the About thumbs sit in one row.

   Pinned in each page's check.
3. **Keyboard:**
   - every card and the play buttons can be reached and opened with Enter;
   - Escape closes the lightbox and the About dropdown.

   Pinned in Tasks 2, 4 and 5.
4. **Light theme:** no element on the three pages has gold (`rgb(244, 177, 26)`) text colour, except inside the dark video and photo cards. Pinned in each page's check.
5. **Moving the pointer from About to its menu** must not close the menu across the gap. Pinned in Task 5.

---

### Task 1: Shared parts

**Files:**
- Create: `app/v3/page-header.tsx`, `app/v3/glow-swoosh.tsx`, `app/v3/cta-band.tsx`

**Interfaces (Produces):**
- `PageHeader({ eyebrow, lines, intro, upper? }: { eyebrow: string; lines: [React.ReactNode, React.ReactNode]; intro?: React.ReactNode; upper?: boolean })`
  - Renders the eyebrow with its gold rule, an `h1` whose second line is gold in dark and ink on a gold underline block in light, and the intro.
  - A caller can mark a single word with `<Gold>`.
- `Gold({ children })`: an inline span. Gold text in dark; ink with a gold underline block in light.
- `GlowSwoosh({ variant }: { variant: "results" | "about" | "testimonials" })`
  - An absolutely positioned SVG layer: `aria-hidden`, `pointer-events-none`, `-z-0`, `overflow-hidden` parent.
- `CtaBand({ lines, text }: { lines: [string, string]; text: React.ReactNode })`
  - Links to `/consult`, with the label "Book a Call".

- [ ] Step 1: Write the three components to the interfaces above, in the mockups' look:
  - eyebrow `tracking-[0.2em]` with a 40px gold rule;
  - CTA band `rounded-[28px]` with a gold hairline border at 35% and a glow shadow; a vertical divider on md and up; stacked on phones.
- [ ] Step 2: `tsc --noEmit -p .` → exit 0. Lint `app/v3` → exit 0.

### Task 2: Results page

**Files:**
- Create: `app/v3/results-data.ts`, `app/v3/results-page.tsx`, `.superpowers/checks/results-check.mjs`
- Modify: `app/v3/site-page.tsx` (`screens: <ResultsPage />`)

**Interfaces:**
- Consumes: Task 1; `screens` from `components/sections/workflow-screens.tsx`; `counts()` from `app/v3/build-room-data.ts`.
- Produces:
  - `SCREEN_BLURBS: Record<string, string>`, keyed by every `screens[].label`;
  - `matchScreens(query: string): ScreenItem[]`: a case-insensitive match of the trimmed query, collapsing whitespace, against label plus blurb;
  - `RESULT_STATS`: four `{ value, label, icon }`.

- [ ] **Step 1: Write `results-check.mjs`.** It asserts:
  - 27 `[data-result-card]` plus one `[data-buildroom-tile]` linking to `/live-system`;
  - the stat texts: `₱917K` / "Client revenue tracked, 1 month", `2.61K` / "Site visitors tracked", `${walkthroughs}` / "Video walkthroughs" (read from the Build Room header line), `27` / "Real build screens";
  - typing "zapier" leaves only cards whose text includes Zapier;
  - typing "  LEAD  " matches the lead cards;
  - typing "zzzz" shows "No results for" and zero cards;
  - Enter on the first card opens `[role=dialog]`, and Escape closes it;
  - at 390, no sideways scroll;
  - in light, no gold text outside `[data-dark-surface]`;
  - one `h1` with text "The Work Behind The Funnel.";

  all in dark and light at 1440, 1024 and 390.
- [ ] Step 2: Run `node .superpowers/checks/results-check.mjs http://localhost:3007` → FAIL (old page).
- [ ] **Step 3: Write `results-data.ts`.** One accurate line of about seven words per screen, based on what each screenshot shows. Add `matchScreens` and `RESULT_STATS`.
- [ ] **Step 4: Write `results-page.tsx` to the spec's Results section.**
  - Hero: two columns from lg.
  - The laptop: a CSS lid (rounded dark bezel holding the `revenue-dashboard.webp` screen) on a thin base, with a `perspective` and `rotateY(-18deg) rotateX(6deg)` tilt and a gold rim glow. Marked `data-dark-surface`.
  - Search: an `input type="search"` with `aria-label="Search results"`.
  - Grid columns: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`.
  - Cards are `button`s that open the lightbox. Reuse the `ScreenLightbox` pattern by exporting it from `v2-sections.tsx`.
  - CTA band.
  - `GlowSwoosh variant="results"`.
- [ ] Step 5: Run `results-check` → ALL PASS. `pages-check` → ALL PASS, apart from the known `/consult/booking` GHL flake.
- [ ] Step 6: Screenshot `/real-result` at 1440 dark, compare it with the mockup, and fix any drift.
- [ ] Step 7: Commit, push `layout-b`, fast-forward and push `master`.

### Task 3: About page

**Files:**
- Create: `app/v3/about-page.tsx`, `.superpowers/checks/about-page-check.mjs`
- Modify:
  - `app/v2/v2-sections.tsx`: export `aboutStack`; update `ABOUT.story` ("three years") and `ABOUT.turn` ("A year later"); update `aboutStats` to the approved figures.
  - `app/v3/site-page.tsx`: `about: <AboutPage />`.

**Interfaces:**
- Consumes: Task 1; `ABOUT`, `aboutStack`, `IntroVideoCard` logic (an `INTRO_VIDEO_ID` export); `counts()`.
- Produces: `AboutPage()`.

- [ ] **Step 1: Write `about-page-check.mjs`.** It asserts:
  - five photos: the main one is `aj-black-blazer`, the thumbs are `aj-brown-suit`, `aj-street`, `aj-studio`, `aj-mono`;
  - an `h1` matching /OPERATOR FIRST\.\s*BUILDER SECOND\./i;
  - the story includes "three years in eCommerce" and "A year later";
  - the stats include "4+", `${live}` with "Live builds", "43" with "Certifications", "3" with "Client video reviews";
  - clicking the play button adds a YouTube iframe;
  - Copy Stack shows "Copied";
  - six `[data-stack-card]`;
  - the CTA band text includes "Let's build your system." and links to `/consult`;
  - at 390, no sideways scroll and the thumbs share one `top`;
  - the light-theme gold-text rule.
- [ ] Step 2: Run it → FAIL.
- [ ] Step 3: Make the `v2-sections.tsx` data edits. The home's About section also reads `ABOUT`, so the corrected copy shows on both.
- [ ] Step 4: Write `about-page.tsx` to the spec's About section, with `GlowSwoosh variant="about"`.
- [ ] Step 5: Run `about-page-check`, `pages-check` and `home-check` → ALL PASS.
- [ ] Step 6: Screenshot at 1440 dark against the mockup, and fix any drift.
- [ ] Step 7: Commit, push, fast-forward `master`.

### Task 4: Testimonials page

**Files:**
- Create: `app/v3/testimonials-page.tsx`, `.superpowers/checks/testimonials-page-check.mjs`
- Modify:
  - `app/v3/testimonials-section.tsx`: export `faceOf`.
  - `app/v3/site-page.tsx`: `testimonials: <TestimonialsPage />`.

**Interfaces:** Consumes: `visibleTestimonials`, `TESTIMONIALS_INTRO`, `TestimonialThumb` and `TestimonialLightbox` (`v2-sections.tsx`); `faceOf`.

- [ ] **Step 1: Write the check.** It asserts:
  - an `h1` matching /IN THEIR WORDS\./i;
  - three `article`s in the order Lish, Josh, Fabi;
  - each has five stars, a tag pill, a quote and a face `img`;
  - a two-column layout at 1440 (cards 1 and 2 share a `top`; card 3 sits under card 1), one column at 390;
  - Enter on a play button opens the dialog with a YouTube iframe, and Escape closes it;
  - the light-theme gold-text rule.
- [ ] Step 2: Run it → FAIL.
- [ ] Step 3: Write `testimonials-page.tsx` to the spec, with `GlowSwoosh variant="testimonials"`.
- [ ] Step 4: Run the check and `pages-check` → ALL PASS. Screenshot against the mockup.
- [ ] Step 5: Commit, push, fast-forward `master`.

### Task 5: About dropdown in the top bar

**Files:**
- Modify: `app/v3/home-nav.tsx`
- Create: `.superpowers/checks/nav-dropdown-check.mjs`

**Interfaces:** the `PAGE_LINKS` About entry gains `children: [{ href: "/about", label: "About Me" }, { href: "/services", label: "Services" }, { href: "/credentials", label: "Credentials" }, { href: "/ai-stack", label: "AI Stack" }]`.

- [ ] **Step 1: Write the check.** It asserts, at 1440:
  - hovering About shows a menu with the four links;
  - moving the pointer down into the menu keeps it open;
  - clicking Services goes to `/services`, with About still `aria-current`;
  - Tab to the chevron button (`aria-expanded`) then Enter opens it, and Escape closes it and returns focus to the chevron;
  - at 390, the open phone menu lists Services, Credentials and AI Stack under About.
- [ ] Step 2: Run it → FAIL.
- [ ] Step 3: Implement it.
  - A wrapper `div` holds `onMouseEnter`/`onMouseLeave` with a 120ms close delay.
  - The menu is absolute, `top-full`, with a `pt-2` bridge.
  - The chevron `button` has `aria-expanded` and `aria-controls`.
  - The phone menu renders the children indented under About.
- [ ] Step 4: Run the check, `pages-check` and `home-check` → ALL PASS.
- [ ] Step 5: Commit, push, fast-forward `master`.

### Task 6: Close-out

- [ ] Run a production build: `next build --webpack` → exit 0.
- [ ] Update the worktree `CLAUDE.md` file map (the new v3 page files) and the `layout-b` memory.
