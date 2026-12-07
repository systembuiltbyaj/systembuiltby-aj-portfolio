# Process six-across, brand footer, stacked sheets Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Put the six process steps on one screen, replace the home footer with a brand footer, and separate every home section as a stacked sheet.

**Architecture:** Three independent changes to the v3 home in `app/v3/`. The process section loses its pinned scroll and gets a one-shot line animation. The footer moves into its own component. A shared class module gives each section after the hero the sheet shape and its tone.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind v4, framer-motion (`useInView`, `useReducedMotion`), Playwright check scripts in `.superpowers/checks/` (gitignored, local only).

**Spec:** `docs/superpowers/specs/2026-12-07-process-footer-sheets-design.md`

## Global Constraints

- Work in the worktree `C:\Users\AMD\Desktop\Claude Code\A. System-BuiltBy AJ\Portfolio & Showcase\(A) Main Portfolio (layout-b)`, branch `layout-b`. Push to `layout-b` only; never merge to `master`.
- npm/npx break on the `&` in the path. Run tools as `node node_modules/typescript/bin/tsc --noEmit -p .`, `node node_modules/eslint/bin/eslint.js app/v3`, and checks as `node .superpowers/checks/<name>.mjs http://localhost:3007`. The dev server runs on 3007 (`node node_modules/next/dist/bin/next dev -p 3007 --webpack`).
- No new dependencies. Copy stays word for word (process `STEPS`, `EYEBROW`, `HEADLINE`, `INTRO`).
- Home accent is `var(--home-accent)` / `rgb(var(--home-accent-rgb))`. No violet on the home in either theme. Both themes must be styled.
- Fonts: Inter only (script face only where it already is).
- Commit by pathspec; check the staged set before committing. Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Process seen at load:** a visitor deep-links to `/#process` or refreshes mid-page with the section already in view. Expected: the line still plays, or everything is lit, never stuck dim. Test in Task 1.
2. **Window resized across `lg`** after the animation was armed. Expected: no step left dim on the phone timeline. Test in Task 1 (load at 1440, resize to 390, all lit).
3. **The pinned "I think about" scroll under sheets.** Expected: it still pins and finishes; a sheet's overflow never kills `position: sticky`. Covered by `think-check` in Task 3.
4. **Anchor jumps after the overlap.** `/#book`, the hero's "See What I've Built" (`#work`). Expected: the heading lands below the top bar. Covered by `home-check` and `review-check` in Task 3.
5. **Light mode.** Expected: sheets alternate two neutral grays with no violet, and the footer is readable. Test in Task 3 and Task 2.

---

### Task 1: Process section, six across [opus]

**Files:**
- Modify: `app/v3/process-section.tsx` (whole component; keep the copy constants at the top)
- Test: `.superpowers/checks/process-check.mjs` (rewrite)

**Interfaces:**
- Consumes: nothing new.
- Produces: `export function ProcessSection()`, unchanged name. DOM hooks the check relies on: `section#process`, `[data-process-eyebrow]`, `[data-process-accent]`, `[data-process-intro]`, `[data-process-line]` (the yellow fill), and each step `[data-step][data-state="lit"|"dim"]` containing `[data-step-num]`, `[data-step-word]` (an `h3`), `[data-step-title]`, `[data-step-body]`.

- [ ] **Step 1: Rewrite `process-check.mjs`.** Keep its `open()` helper, copy constants and copy assertions (eyebrow, headline, intro, six steps word for word, `h3` words, numbers `01` to `06`). Replace the pinning checks with:
  - `1440x900`: no element inside `#process` has computed `position: sticky`; section height `<= vh * 1.15`.
  - `1440x900`: all six `[data-step-word]` tops within 2px of each other; every step's right edge `<= vw`; scrolled into view and waited 3500 ms, all six `data-state === "lit"` and `[data-process-line]` bounding width `>= 0.98 *` its parent's width.
  - `1440x900` mid-animation: scroll into view, wait 300 ms, step 1 `lit` and step 6 `dim`.
  - At widths 1024, 1440, 1920: every `[data-step-word]` has `scrollWidth <= clientWidth + 1` and renders on one line (height `< 1.6 *` its font-size).
  - `reducedMotion: "reduce"` at 1440: all six `lit` on arrival with no wait.
  - Load `/#process` at 1440, wait 3500 ms: all six `lit`.
  - Load at 1440, resize to 390x844: all six `lit`.
  - `390x844`: each step's top greater than the previous step's bottom (stacked), all `lit`, `scrollWidth <= innerWidth`.
  - No page errors in any run.

- [ ] **Step 2: Run it against the current page.**
  Run: `node .superpowers/checks/process-check.mjs http://localhost:3007`
  Expected: FAIL on the sticky, one-row and section-height checks.

- [ ] **Step 3: Implement the layout in `app/v3/process-section.tsx`.** Remove `useScroll`, `useMotionValueEvent`, `useSyncExternalStore`, `PINNED_QUERY`, `HOLD_START`, `TRAVEL`, the `400vh` height and the sticky frame. Keep the header row as it is. Steps go in an `ol`.
  - At `lg`+: a 6-column grid. Above it, a 2px track with `[data-process-line]` as a `scaleX` fill (origin left) and a dot per column.
  - Below `lg`: a vertical timeline with the line on the left (`border-l`) and a dot per step.
  - Size the word with `clamp()` so CONNECT. and DIAGNOSE. fit one column from 1024 to 1920. Never wrap it (`whitespace-nowrap`).

- [ ] **Step 4: Implement the one-shot animation.** This is the logic the tests pin:
  ```
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const [armed, setArmed] = useState(false)   // false = everything lit (server render, no JS)
  useEffect: if (!reduce && matchMedia("(min-width: 1024px)").matches && !inView) setArmed(true)
  playing = armed && inView                    // starts the CSS transitions
  lineScale = !armed || playing ? 1 : 0
  step i lit = !armed || playing; its transition-delay = playing ? (i / 5) * 2.2s : 0
  ```
  - The line transitions `transform` over 2.5s ease-out. Each step transitions `opacity` (0.32 dim, 1 lit) and its dot fill over 0.5s with its delay. `data-state` must reflect the visual state: flip it per step on a timer matching the delay, or by `transitionend`.
  - Add a `matchMedia("(min-width: 1024px)")` change listener: dropping below `lg` sets `armed` false (all lit).

- [ ] **Step 5: Verify.**
  Run: `node node_modules/typescript/bin/tsc --noEmit -p .` → exit 0. `node node_modules/eslint/bin/eslint.js app/v3` → exit 0. `node .superpowers/checks/process-check.mjs http://localhost:3007` → ALL PASS.

- [ ] **Step 6: Commit.**
  ```bash
  git add app/v3/process-section.tsx
  git commit -m "feat(v3): process shows all six steps on one screen"
  ```

### Task 2: Brand footer [sonnet]

**Files:**
- Create: `app/v3/site-footer.tsx`
- Modify: `app/v3/home-scroll.tsx` (remove the inline `<footer>` and `FOOTER_LINKS`; render `<SiteFooter />`)
- Modify: `app/v2/v2-sections.tsx` (export the existing social-links array if it isn't exported; no other change)
- Test: `.superpowers/checks/home-check.mjs` (add a footer block)

**Interfaces:**
- Consumes: the social links array in `app/v2/v2-sections.tsx` (GitHub `https://github.com/systembuiltbyaj`, Facebook `https://www.facebook.com/Ajbactad29/`, LinkedIn `https://www.linkedin.com/in/ajbactad29/`).
- Produces: `export function SiteFooter()` (no props), `<footer data-site-footer>`. Task 3 adds the sheet classes to its root.

- [ ] **Step 1: Add the footer assertions to `home-check.mjs`,** dark and light, at 1440 and 390:
  - Exactly one `footer[data-site-footer]`.
  - It contains an `img` whose src includes `aj-mark`.
  - Its text includes `AI Automation & Business Systems Engineer. GoHighLevel, n8n, AI and custom apps.`
  - Links in order with hrefs: PAGES = Live System `/live-system`, Real Results `/real-result`, About Me `/about`, Testimonials `/testimonials`, Contact `/contact`; MORE = Services `/services`, Credentials `/credentials`, AI Stack `/ai-stack`, Book a call `/consult`.
  - GitHub, LinkedIn and Facebook links carry the three hrefs above, open in a new tab (`target="_blank"`) with `rel` containing `noopener`.
  - Text matches `/© \d{4} System Built by AJ/`.
  - No horizontal scroll at 390.

- [ ] **Step 2: Run it.**
  Run: `node .superpowers/checks/home-check.mjs http://localhost:3007`
  Expected: FAIL on the footer assertions.

- [ ] **Step 3: Implement `SiteFooter` in `app/v3/site-footer.tsx`.**
  - At `md`+ it is a three-column grid (brand block, PAGES, MORE); below `md` the blocks stack.
  - The column labels are uppercase, tracked, in `text-(--home-accent)` in dark mode and ink in light mode (gold text is unreadable on light).
  - The logo is `/aj-mark-dark.webp` with `brightness-0 dark:brightness-100`, as in `home-nav.tsx`.
  - The bottom row holds © with `suppressHydrationWarning`, above a hairline.
  - Use `next/link` for internal links and `<a>` for socials.

- [ ] **Step 4: Verify.** Typecheck and lint → exit 0. `home-check` → ALL PASS. `review-check` → ALL PASS (its light-theme test clicks `footer a[href="/about"]`).

- [ ] **Step 5: Commit.**
  ```bash
  git add app/v3/site-footer.tsx app/v3/home-scroll.tsx app/v2/v2-sections.tsx
  git commit -m "feat(v3): brand footer with logo, pages, more and socials"
  ```

### Task 3: Stacked sheets [opus]

**Files:**
- Create: `app/v3/sheet.ts`
- Modify: `app/v3/home-scroll.tsx` (`Band` takes a `tone`; drop the `border-t` classes), `app/v3/think-section.tsx`, `app/v3/process-section.tsx` (root `section` only), `app/v3/book-section.tsx` (root `section` only), `app/v3/site-footer.tsx` (root only)
- Test: `.superpowers/checks/home-check.mjs` (add a sheets block); rerun `think-check`, `review-check`, `book-check`

**Interfaces:**
- Consumes: `SiteFooter` from Task 2, `ProcessSection` from Task 1.
- Produces: `export type SheetTone = "base" | "lifted"` and `export function sheetClass(tone: SheetTone | "photo"): string` in `app/v3/sheet.ts`. Order: Think `lifted`, Work `base`, About `lifted`, Process `base`, Testimonials `lifted`, Book `photo` (shape only, keeps its own black), Footer `lifted`. Each sheet root gets `data-sheet={tone}`.

- [ ] **Step 1: Add the sheets assertions to `home-check.mjs`,** at 1440 in dark and light:
  - Seven `[data-sheet]` elements in the order above.
  - Each has computed `border-top-left-radius` of 48px or more at 1440 and 32px or more at 390.
  - Each one's top is above the previous sheet's bottom (overlap).
  - In dark mode, background colors: `base` = `rgb(8, 6, 14)`, `lifted` = `rgb(17, 13, 29)`.
  - In light mode, `base` = `rgb(242, 242, 240)` and `lifted` = `rgb(231, 230, 226)`, with no violet hue.
  - No sheet or ancestor of `[data-think-pin]` has computed `overflow` of `hidden`, `clip` or `auto`.
  - No `border-top-width` on Work, About or Testimonials except the sheet highlight (1px at 10% white or 6% black).

- [ ] **Step 2: Run it.**
  Run: `node .superpowers/checks/home-check.mjs http://localhost:3007`
  Expected: FAIL on the sheets block.

- [ ] **Step 3: Implement `sheetClass` in `app/v3/sheet.ts`** with these values from the spec:
  - Shape: `relative rounded-t-[2rem] lg:rounded-t-[3rem] -mt-8 lg:-mt-12`.
  - Highlight: `border-t border-black/[0.06] dark:border-white/10`.
  - Shadow: `shadow-[0_-24px_48px_-24px_rgba(0,0,0,0.25)] dark:shadow-[0_-24px_48px_-20px_rgba(0,0,0,0.9)]`.
  - `base`: `bg-[#f2f2f0] dark:bg-[#08060e]`.
  - `lifted`: `bg-[#e7e6e2] dark:bg-[#110d1d]`.
  - `photo`: shape, highlight and shadow only.
  - Add padding-top equal to the overlap on top of each section's own padding, so content isn't covered.

- [ ] **Step 4: Apply it.**
  - `Band` gets `tone: SheetTone`.
  - Think, Process, Book and `SiteFooter` add `sheetClass(...)` and `data-sheet` to their root `<section>`/`<footer>`.
  - On Think, put the class on the outer `section`, never on `[data-think-pin]`, and add no overflow to it.
  - Book already clips with `overflow-clip`, which is what rounds the photo. It has no sticky child, so that is safe.
  - Later sheets paint above earlier ones through DOM order; add `z-index` only if a check shows otherwise.

- [ ] **Step 5: Verify every check.**
  Run: typecheck and lint → exit 0. Then each of `home-check`, `think-check`, `process-check`, `work-check`, `about-check`, `testimonials-check`, `book-check`, `hero-check`, `review-check`, `inner-check` → ALL PASS.
  Screenshots with `.superpowers/checks/shot.mjs` at 1920x886, 1366x768, 1024x768 and 390x844, in dark and light, of `#work`, `#process`, `#book` and the page bottom. Look at each before claiming done.

- [ ] **Step 6: Commit and push.**
  ```bash
  git add app/v3/sheet.ts app/v3/home-scroll.tsx app/v3/think-section.tsx app/v3/process-section.tsx app/v3/book-section.tsx app/v3/site-footer.tsx
  git commit -m "feat(v3): sections stack as rounded sheets in alternating tones"
  git push origin layout-b
  ```

### Task 4: Docs [haiku]

**Files:**
- Modify: worktree `CLAUDE.md` (v3 file map: add `site-footer.tsx` and `sheet.ts`, describe process as six-across, note sheets)
- Modify: `docs/superpowers/specs/2026-12-06-scrolling-home-layout-b-design.md` (add "Section pass 7" pointing at the 2026-12-07 spec)

- [ ] **Step 1: Make both edits,** then commit with `git add CLAUDE.md docs/superpowers/specs/2026-12-06-scrolling-home-layout-b-design.md` and `git commit -m "docs(v3): file map and section pass 7"`, then `git push origin layout-b`.
