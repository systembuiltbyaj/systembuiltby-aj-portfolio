# Site pages: home frame on every page, and The Build Room gallery

Date: 2026-12-07 · Branch: `layout-b` · Size: project (two phases)

## Intent

AJ moved his brand to yellow and rebuilt the home as a scrolling page with a top bar. He wants the rest of the site to match: no side rail, the same top nav on every page, yellow instead of violet, and better layouts, chosen from 2–3 options per page. The Build Room (the Live System page) is first. He picked **option C, the gallery wall**.

## Goals

- Every nav page and About tab (`/live-system`, `/real-result`, `/about`, `/services`, `/credentials`, `/ai-stack`, `/testimonials`, `/contact`) uses the home's top bar, gold footer and yellow accent. The rail is gone from them.
- The Build Room shows all of AJ's work on one wall, with filters, so a visitor sees real builds on arrival.
- Every existing URL keeps working and server-renders the matching view (SEO, shared links).

## Non-goals

- New layouts for Results, About, Services, Credentials, AI Stack, Testimonials and Contact. Each gets its own options round after this. In phase 1 they keep their current content, only reframed and recoloured.
- The `/v2` preview address and the v1 pages (`/packages`, `/consult`, `/tools`…).

## Anti-goals

- A wall where a visitor can't tell what a tile will do when clicked.
- Losing the per-category URLs or their search snippets.

## Approaches

- **Frame:** either keep the panel-swapping frame and only swap the rail for the top bar, or make each page a normal scrolling page like the home. **Claude's call: normal pages.** That's what "fit the other pages to our homepage" asks for, and the panel frame's inner scroll fights the home's scroll-based top bar.
- **Build Room** (AJ picked from mockups):
  - A: three doors to sub-pages.
  - B: one room with tabs.
  - **C: gallery wall.**

  The risk of C is unpredictable clicks. It's handled with a type badge and an action hint on every tile (below).

## Phase 1: the frame on every page

- **`SitePage` (`app/v3/site-page.tsx`, client):** the page shell. It holds the home accent CSS variables, the page background (`#f2f2f0` / dark `#08060e`), the top bar, the content, then `SiteFooter`.
- **One gold, by class rewrite.**
  - The brand colours sit in `@theme inline`, so Tailwind compiles them to fixed values and a scoped variable override would change nothing.
  - Instead, add a token `--color-accent: #f4b11a` to `@theme` in `app/globals.css`, the same value as the home accent.
  - In `app/v2/v2-sections.tsx` and `app/v2/v2-shell.tsx` only, rewrite every `persian…` and `yellow…` colour utility to `accent…`. Also swap hard-coded violet (`rgba(94,23,235,…)`, `#5e17eb`, `#8b5cf6`) for the accent.
  - The v1 pages keep their own colours; they are out of scope.
  - Wherever that leaves white text on a gold fill, the text becomes ink (`#14101f`).
- **Tool accents:**
  - Per-tool brand colours stay where they label a tool by its own brand: n8n, Zapier, Claude, and the AI Stack logos.
  - The Motion stack's violet is not a tool brand, so it becomes the accent.
  - On the Build Room wall, every hover glow is gold.
- **Top bar:**
  - `HomeNav` becomes the site bar (`SiteNav`), used by the home and every page.
  - The link for the current page is marked active (`aria-current`, underline). About is also active on `/services`, `/credentials` and `/ai-stack`.
  - Home, the logo and the footer logo scroll to the top only when you are already on `/`; anywhere else they navigate to `/`.
- **Routes:** each route's `page.tsx` renders `<SitePage>` with its section component instead of `V2Content`.
  - The section components' `go(id)` callbacks become real links/`router.push`.
  - `AboutTabs` becomes links.
  - The rail (`SiteRail`), `V2Shell`, `V2Content` and the panel swap stay only for `/v2`.
- **Layout fixes:** panels sized for a fixed-height frame (`h-full`, `ScrollGrid` inner scrollers) get page flow instead, so nothing is clipped. Each page keeps one `h1`.
- **Sheets:** each page's main content sits in one `base` sheet. Its page header is the section's existing eyebrow and `Title`, with copy unchanged. The footer closes the page as on the home.
- **Top bar on pages without a hero:** solid from the start (frosted background, hairline), since content sits right under it. The home keeps its clear-over-the-hero behaviour.

## Phase 2: The Build Room gallery (`/live-system`)

- **Header (centred):**
  - "The Build **Room.**" with the accent on "Room.".
  - Then one line with the real counts from the data: "{n} live builds · {n} walkthroughs · {n} apps. Every one is real."
- **What the wall shows (Claude's call):**
  - Every funnel and website, and every app.
  - Only automation builds that have a video. Builds with no video and no image would be blank "coming soon" tiles on a gallery wall.
  - So "walkthroughs" in the header, the Automations chip and the stack chips all count the same set, and every count is the number of tiles that filter shows.
- **Filter chips:**
  - All · Funnels · Websites · Automations · Apps, each showing its count. The active chip is filled yellow.
  - Picking Automations shows a second row with one chip per stack, from `AUTOMATION_GROUPS`: GHL Project, Motion Presentations, N8N Project, GHL Test Project, Zapier Test Project, Claude Test Project.
- **Wall:** CSS columns: 1 on phones, 2 from `sm`, 3 from `lg`, 4 from `xl`. Each tile is the build's thumbnail at its natural shape, with a type badge (Funnel, Website, Automation, App) and an action hint:
  - **Funnel / Website:** "Live site ↗", opening the live URL in a new tab, as `LiveLinkCard` does today.
  - **Automation:** "Watch ▶", playing the walkthrough in a lightbox (YouTube/Vimeo, Escape to close, focus returned).
  - **App:** "Open app →" for a live app. "Join waitlist →" for a Coming soon app, which today links to the shared sign-up page. Both show the status chip (Live · Free / Coming soon) as today.
- **Tile shapes:** each type keeps its existing thumbnail aspect. Walkthroughs are 16:9 and contained, since their thumbnails are designed graphics with text. Funnels, websites and apps are 16:10. Mixing types gives the wall its stagger, and nothing has to be measured.
- **Hover:** a gold border and glow, with the title and one-line description sliding up over the thumbnail. On touch screens the title and line are always shown under the image.
- **Order:**
  - In "All", the types are interleaved so the wall reads mixed, starting with an automation (AJ leads with automation): automation, funnel, app, website, and so on, until each list runs out.
  - Within a type, the existing data order is kept.
- **Apps intro:** with the Apps filter on, the AJ Automate ecosystem intro sits above the wall as a slim banner: the overview image, "Three Tools. One Ecosystem." and its line.
- **URLs:**
  - `/live-system` → All
  - `/live-system/funnels` → Funnels
  - `/live-system/funnels/websites` → Websites
  - `/live-system/automations` → Automations
  - `/live-system/automations/<stack-id>` → that stack
  - `/live-system/apps` → Apps

  The server renders the filtered wall for each. Chip clicks update the address with `pushState`, so Back steps through filters.
- **Unknown and legacy sub-paths behave as today.** Malformed segments 404. An unknown tab or stack id falls back to its parent filter. The legacy aliases still resolve: `/live-system/funnels/motion` → the Motion stack, `/live-system/automations/mvp` → Apps.
- **Metadata:** each filter URL gets its own title and description, built from the existing `buildOptions` title and blurb (and the stack's `blurb`). This is new, but uses existing copy only.
- **Light mode:** the wall sits on a light sheet. Badges are a gold fill with ink text. No gold text on light.

## Constraints

- No new dependencies. Brand: Inter, one gold (`#f4b11a`), no violet left on these pages. Tool brand colours are the only exception.
- Copy stays as it is. Data comes from the existing sources (`coachingFunnels`, `premiumWebsites`, `AUTOMATION_GROUPS`, `mvpApps`).
- `public/llms.txt`, `app/sitemap.ts` and the structured data are unchanged (no routes are added or removed).

## Verification

- A new `pages-check`: every listed route has no rail, the top bar with the right active link, the gold footer, no violet in computed colours, one `h1`, no horizontal scroll at 390, and no console errors.
- A new `build-room-check`:
  - Counts match the data.
  - Chips filter and update the URL.
  - Each sub-URL server-renders its filter.
  - Each tile type does its action: new tab, lightbox, app link.
  - Escape closes the lightbox.
  - Light and dark, at 390, 1024 and 1440.
- The existing home checks still pass. `v2-regress` is retired for these routes; it tested the rail frame.

## Left to the builder

- Exact tile type scale, gaps and badge styling within the home's look.
- Lightbox markup, which can reuse the testimonials lightbox pattern.

## Builder check (2026-12-07)

A fresh builder read this document. Its seven questions were settled as Claude's calls, now written into the sections above:

1. The recolour is a class rewrite to a new `accent` token, because `@theme inline` defeats a scoped override.
2. Unknown sub-paths and legacy aliases behave as today.
3. Each filter URL gets its own metadata, from existing copy.
4. The wall shows only automation builds with a video, so every count matches its filter.
5. One gold, `#f4b11a`.
6. Tiles keep fixed per-type shapes; Coming soon apps read "Join waitlist →".
7. The top bar is solid on pages without a hero; page headers reuse the existing titles.
