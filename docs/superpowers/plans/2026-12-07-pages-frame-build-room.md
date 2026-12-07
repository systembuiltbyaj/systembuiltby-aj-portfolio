# Site page frame and The Build Room Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Every nav page and About tab uses the home's top bar, gold footer and one gold, and `/live-system` becomes The Build Room gallery wall.

**Architecture:**
- A gold token, plus a class rewrite in the two v2 files, recolours the existing sections.
- `SiteNav` (the home's bar, generalised) and a client `SitePage` frame render a section by id. The route pages swap `V2Content` for `SitePage`.
- The Build Room is a pure data module (`build-room-data.ts`: tiles, counts, filter from path, metadata) plus a client wall with a lightbox.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind v4, Playwright checks.

**Spec:** `docs/superpowers/specs/2026-12-07-pages-frame-build-room-design.md`

## Global Constraints

- Worktree `(A) Main Portfolio (layout-b)`, branch `layout-b`. Push to `layout-b` only.
- Run tools via `node node_modules/...`. No new dependencies.
- One gold, `#f4b11a`. No violet on these pages; tool brand colours are the only exception. Ink (`#14101f`) on gold fills.
- Copy is unchanged. URLs are unchanged. One `h1` per page.

## Review Focus

1. Back and forward across Build Room filters restore the matching wall. Test in Task 3.
2. Opening a walkthrough, then pressing Escape, returns focus to its tile. Test in Task 3.
3. The /v2 preview still renders with its rail. Test in Task 2.
4. The theme toggle on a reframed page persists across pages. Test in Task 2.
5. On a 360px phone, the chips wrap or scroll without horizontal page scroll. Test in Task 3.

### Task 1: Gold token and recolour [opus]

**Files:** `app/globals.css` (add `--color-gold: #f4b11a` in `@theme inline`), `app/v2/v2-sections.tsx`, `app/v2/v2-shell.tsx`. Test: `.superpowers/checks/pages-check.mjs` (new).

- [ ] Write `pages-check`. For each of `/live-system`, `/real-result`, `/about`, `/services`, `/credentials`, `/ai-stack`, `/testimonials`, `/contact`, in dark and light at 1440, and dark at 390:
  - There is no `aside`.
  - `header nav[aria-label="Site"]` exists, and the link with `aria-current="page"` is the expected label. About is current for services, credentials and ai-stack.
  - `footer[data-site-footer]` exists.
  - No element has a computed colour, background, border or box-shadow containing `94, 23, 235`, `124, 58, 237`, `77, 15, 212` or `139, 92, 246`.
  - Exactly one `h1`.
  - No horizontal scroll, and no page errors.
  - `/v2` still has its `aside` rail.
  - Toggling the theme on `/about`, then opening `/contact`, keeps the theme.

  Run it; expect FAIL.
- [ ] Rewrite colour utilities in the two v2 files: `(?<=[-:])(persian|yellow)(-light|-dark)?(?=[/\s"'`\]])` → `gold`. Swap literal violet (`#5e17eb`, `#7c3aed`, `#4d0fd4`, `#8b5cf6`, `rgba(94,23,235,`) for gold (`#f4b11a`, `rgba(244,177,26,`). Then review every class string where a `bg-gold` fill meets `text-white` and make that text ink.
- [ ] Typecheck and lint, then commit "feat(v2): one gold across the rail sections".

### Task 2: SiteNav, SitePage, routes [opus]

**Files:**
- `app/v3/home-nav.tsx`: becomes `SiteNav`. The `HomeNav` export stays as an alias for the home.
- `app/v3/accent.ts` (new): the `HOME_ACCENT` style, moved out of `home-scroll.tsx`.
- `app/v3/site-page.tsx` (new, client).
- `app/v3/site-footer.tsx` and `home-scroll.tsx`.
- The seven route `page.tsx` files and `app/live-system/[[...path]]/page.tsx`.
- `app/v2/v2-sections.tsx`: `ScrollGrid` flow and `AboutTabs` links.

**Interfaces:**
- `SiteNav({ dark, onToggleTheme, solid = false }: { dark: boolean; onToggleTheme: () => void; solid?: boolean })`. The active link comes from `usePathname()`. About matches `/about`, `/services`, `/credentials` and `/ai-stack`.
- `anchorClick(id)` only intercepts when `location.pathname === "/"`.
- `SitePage({ section, path = [] }: { section: Exclude<SectionId, "home">; path?: string[] })` renders the section component, with `go = (id) => router.push(href)`.

Steps:
- [ ] Implement. `ScrollGrid` drops `max-h`/`overflow-y-auto`. `min-h-full`/`lg:justify-center` wrappers become `justify-start`. Bottom padding clears the footer overlap.
- [ ] Run `pages-check` and expect PASS. Also run home-check, review-check (move its rail steps to the top bar) and inner-check (update for the top bar), and expect PASS.
- [ ] Take screenshots of each page at 1440 in both themes, and at 390. Commit "feat(v3): every page gets the home's top bar, footer and gold". Push.

### Task 3: The Build Room gallery [opus]

**Files:** `app/v3/build-room-data.ts` (new, no JSX), `app/v3/build-room.tsx` (new, client), `app/live-system/[[...path]]/page.tsx`, and `SitePage` (the `builds` case renders `BuildRoom`). Test: `.superpowers/checks/build-room-check.mjs` (new).

**Interfaces:**
- `type Kind = "funnel" | "website" | "automation" | "app"`.
- `type Tile = { id: string; kind: Kind; title: string; line: string; image: string; href?: string; videoId?: string; vimeoId?: string; stack?: string; status?: string; cta: string }`.
- `allTiles(): Tile[]`, interleaved: automation, funnel, app, website, and so on.
- `filterFromPath(path: string[]): { kind: Kind | "all"; stack?: string }`, keeping today's aliases and fallbacks.
- `tilesFor(f): Tile[]`.
- `counts(): { live: number; walkthroughs: number; apps: number; byKind: Record<Kind, number>; byStack: Record<string, number> }`.
- `pathFor(f): string`.
- `metaFor(f): { title: string; description: string }`.

Steps:
- [ ] Write `build-room-check`. It must assert:
  - **Counts:** the header counts equal the tile counts per chip. The data counts come from the page's own `data-count` attributes, checked against the number of tiles shown after each chip click.
  - **Chips:** each chip click filters the wall and updates the URL. Back restores the previous filter.
  - **Server render:** `/live-system/funnels/websites` shows only Website tiles; `/live-system/automations/n8n` only n8n tiles; `/live-system/apps` shows the ecosystem banner.
  - **Metadata:** each filter's `<title>` differs from the base one.
  - **Clicks:** a funnel tile has `target="_blank"`; an automation tile opens `[role="dialog"]` with an iframe, and Escape closes it with focus back on the tile; an app tile links to its url.
  - **Labels:** every tile has a type badge and an action hint.
  - **Hover:** the glow is gold.
  - **Phones:** at 390 and 360 the chips cause no horizontal scroll, and the wall is one column.
  - **Light mode:** no gold text.
  - **Errors:** none.

  Run it; expect FAIL.
- [ ] Implement the data module and the wall as the spec says.
  - The wall uses CSS columns. Tiles keep their per-kind aspect.
  - The lightbox reuses the testimonials pattern.
  - Chip clicks use `pushState`, and `popstate` restores the filter.
  - The Apps banner uses the existing ecosystem copy.
- [ ] Run `build-room-check`, then `pages-check` and the home checks; expect PASS. Take screenshots. Commit "feat(v3): The Build Room gallery wall". Push.

### Task 4: Docs [haiku]

- [ ] Update the worktree `CLAUDE.md` (the v2 routes section now describes `SitePage`, SiteNav, the gold token and The Build Room) and the layout-b spec (section pass 8). Commit and push.
