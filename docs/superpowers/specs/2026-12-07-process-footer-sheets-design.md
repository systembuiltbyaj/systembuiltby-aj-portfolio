# v3 home: process on one screen, brand footer, stacked-sheet sections

Date: 2026-12-07 · Branch: `layout-b` (worktree `(A) Main Portfolio (layout-b)`) · Size: small change

## Intent

AJ is refining the scrolling home section by section. Three things bother him:

1. **Process:** the 6-step section pins and slides sideways, so a visitor scrolls through it word by word. He wants all six steps on one screen.
2. **Footer:** the thin strip of eight small links after the booking section "doesn't feel" right.
3. **Separation:** every section sits on the same near-black with a faint 1px line between them, so the page runs together.

He picked from mockups (visual companion, 2026-12-07): process **A**, footer **C**, separation **C**.

## Approaches considered

| Area | Options shown | Picked | Why |
|---|---|---|---|
| Process | A six across under one line · B 3×2 cards · C big word list + detail panel | **A** | Whole process visible at once, reads as a sequence, and keeps the "word lights up as the yellow line reaches it" idea he already approved |
| Footer | A remove it, one line inside the booking section · B big outlined wordmark · C classic brand footer | **C** | His choice: a proper footer with logo, positioning, socials and two link columns |
| Separation | A alternating tones · B yellow glow line · C stacked sheets | **C** | Clearest separation; layered panels suit a scroll page |

## Design

### 1. Process: six across (`app/v3/process-section.tsx`)

- No pinning. Drop the `400vh` section, the sticky frame, `useScroll` and the `--p` variable. At `lg`+ the section is about one screen tall: the existing header row (eyebrow, headline, intro) on top, the six steps below.
- **lg and up:** one row of six equal columns under a horizontal line with a dot over each column. Each column: number (`01`), the word (`DIAGNOSE.` with the yellow full stop), the title, the description. Copy stays word for word from `STEPS`.
- **Animation (lg+, motion allowed):** when the section comes into view, the yellow line draws left to right once (about 2.5 s), and each step goes from dim to lit, with its dot filling, as the line reaches it. It plays once and does not reverse on scroll-up.
- **Below lg:** a vertical timeline, the line down the left with a dot per step and the steps stacked. All lit; no animation needed.
- **Reduced motion, no script, server render:** everything lit, line full. The copy never depends on the effect.
- Word size must fit its column: no word wraps or overflows from 1024 to 1920 px wide (CONNECT and DIAGNOSE are the longest).

### 2. Footer: classic brand footer (in `app/v3/home-scroll.tsx` or its own `app/v3/site-footer.tsx`)

- Left: the real AJ mark (`/aj-mark-dark.webp`, ink in light mode as in the top bar), the line "AI Automation & Business Systems Engineer. GoHighLevel, n8n, AI and custom apps.", and GitHub, LinkedIn, Facebook links using the existing hrefs in `app/v2/v2-sections.tsx`.
- Column **PAGES:** Live System, Real Results, About Me, Testimonials, Contact (same routes as the top bar).
- Column **MORE:** Services, Credentials, AI Stack, Book a call (`/consult`).
- Bottom row: `© {year} System Built by AJ` (keep `suppressHydrationWarning`).
- Column labels in the home accent. Styled for both themes. Below `md` the three blocks stack.

### 3. Stacked sheets (every section after the hero)

- Each section after the hero becomes a sheet: rounded top corners (about 2rem on phones, 3rem on desktop), pulled up over the previous section by the corner radius, with a faint top highlight and a soft upward shadow. Later sections sit above earlier ones.
- Tones alternate: dark `#08060e` and a lifted violet-charcoal `#110d1d`. Light mode alternates `#f2f2f0` and a slightly darker neutral gray, with no violet. Order: Hero (base) · Think · What I build · About · Process · Testimonials · Book (photo, keeps its own black, corners clip the photo) · Footer.
- The old 1px `border-t` lines go.
- Sheets must not break the pinned "I think about" scroll: no `overflow` clipping on any ancestor of a sticky element. Round the background, not the content.
- Anchor jumps (`#work`, `#book`, and so on) still land clear of the top bar.

## Non-goals

- No change to section copy, the top bar, the hero, or the rail pages.
- No merge to `master`.

## Verification

- Typecheck, lint on `app/v3`, and the check scripts. Rewrite `process-check` for the six-across layout: six steps in one row on desktop, all on one screen, lit after the line passes, all lit with reduced motion, timeline on phone. Add footer and sheet assertions to `home-check`.
- Screenshots at 1920, 1366, 1024 and 390 wide, in both themes.

## Calls made by Claude (AJ to check)

- The footer uses the real logo, not the "AJ." text from the mockup.
- The footer one-liner wording above.
- The light-mode sheet tones.
