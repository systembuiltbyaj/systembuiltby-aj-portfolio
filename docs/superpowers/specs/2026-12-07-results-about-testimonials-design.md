# Results, About and Testimonials: built to AJ's mockups

Date: 2026-12-07 · Branch: `layout-b` (fast-forwarded to `master` after each verified change) · Size: project

## Intent

AJ sent three finished mockups, one each for `/real-result`, `/about` and `/testimonials`, and wants each page to match "exactly 100%". This replaces the options round for these three pages: the layout is decided. The numbers on them must be true. AJ chose "layout exact, verified numbers".

## Goals

- Each page matches its mockup's layout, spacing, type scale, card shapes, glow and CTA band, in the dark theme.
- Every figure on the pages is either computed from the site's own data or confirmed by a dashboard screenshot on the page.
- Services, Credentials and AI Stack stay reachable, from a dropdown under About in the top bar. AJ took this option on 2026-12-07.

## Non-goals

- Services, Credentials, AI Stack and Contact keep their current layouts; their own rounds come later.
- The `/v2` preview and the v1 pages keep their current components.
- No new photos or screenshots. Every image used already exists in `public/`.

## Anti-goals

- A number that a visitor, or AJ in a sales call, couldn't back up.
- Gold text on the light theme (unreadable).
- Pages that clip, or scroll sideways, on a phone.

## Approaches

- **New v3 page components** (`app/v3/results-page.tsx`, `about-page.tsx`, `testimonials-page.tsx`), reusing the existing data and lightboxes. **Picked.**
- Restyle the shared v2 sections in place. Rejected: `/v2` and the home also use them, and the mockup layouts differ too much for class changes alone.
- One generic page template. Rejected: the three layouts share only the header, the swoosh and the CTA band. Those become small shared parts.

## Shared parts (`app/v3/`)

- **`PageHeader`:**
  - Eyebrow in gold caps followed by a short gold rule ("REAL RESULTS ——").
  - The `h1` in two lines, the second (or the marked word) in gold.
  - One intro line.
  - Light theme: ink text, with the gold word shown as ink on a gold underline block, per the brand rules.
- **`GlowSwoosh`:**
  - Decorative SVG arcs of gold light behind the page, matching each mockup:
    - Results: a sweep along the bottom with a glow under the CTA band.
    - About: an arc in the top-right plus the bottom sweep.
    - Testimonials: a large arc from the top-right and a bottom-left sweep.
  - `aria-hidden`, `pointer-events-none`, clipped so it never causes sideways scroll.
  - Fainter on the light theme.
- **`CtaBand`:**
  - A rounded card with a gold hairline border and a soft glow.
  - Left: a two-line headline, the second line gold. A vertical divider. Middle: two lines of text. Right: a filled gold "Book a Call →" button with ink text and a calendar icon, linking to `/consult`.
  - Phones: the three parts stack.

## `/real-result` (Results)

- **Hero (two columns):**
  - Left:
    - `PageHeader`: "The Work Behind / **The Funnel.**".
    - Intro: "Dashboards, workflows, lead routers and automations from real client builds. The part customers never see, and the part that gets the results."
    - Four stat pills (icon, number, label); figures below.
  - Right: a laptop drawn in CSS/SVG, tilted, with a gold rim light. Its screen shows the real `revenue-dashboard.webp`. On phones it sits under the copy, smaller.
- **Search box:** right-aligned above the grid, pill-shaped with a magnifier, placeholder "Search a result…". It filters the cards live by title and description. If nothing matches: "No results for '…'".
- **Grid:**
  - 4 columns on xl, 3 on lg, 2 from sm, 1 on phones.
  - All 27 screens from `screens`, in their current order.
  - Each card has:
    - the screenshot, cropped as today (`object-top`, or centre where `pos` says so);
    - the title in bold white;
    - a one-line description, muted;
    - a gold circle-arrow at the right.
  - Hover and focus: the gold border and glow the mockup shows on its first card.
  - Click opens the existing full-size lightbox.
- **Last tile:** "See More Builds in **The Build Room.**" with a layers icon and an "Explore All Builds →" gold button linking to `/live-system`. With 27 cards, this tile fills row 7 on xl.
- **Descriptions:** the mockup's lines are partly wrong (for example, "Course-Access Automation: Income, leads and key performance"). I'll write one accurate line per screen, about seven words, in a new `app/v3/results-data.ts` keyed by label. The v1 data is untouched.
- **CTA band:** "From Automations to / **Real Business Results.**" · "Want a setup like this for your business? Let's build your system." · Book a Call.

## `/about`

- **Left column:**
  - One large photo (`aj-black-blazer`) in a rounded frame with a gold glow border and a gold arc behind it.
  - Beside it, a column of four rounded thumbnails: `aj-brown-suit`, `aj-street`, `aj-studio`, `aj-mono`.
  - Phones: the large photo, then the thumbs in a row of four.
- **Right column:**
  - `PageHeader`: "About me", then "OPERATOR FIRST. / BUILDER **SECOND.**", uppercase.
  - The two story paragraphs: today's copy, with the two corrections below.
  - Four stat cards, each with a gold line icon (calendar, layers, award, people).
  - The intro video card: a gold border, the YouTube still, a gold-ring play button in the centre, and "Watch My Intro" / "90 seconds on how I work and why the builds keep running." at the bottom-left, behind a gold bar. Clicking plays it in place, as today.
- **Technical Stack:**
  - "TECHNICAL **STACK**" with a gold rule, and the "Copy Stack" button on the right (it works as today).
  - Six cards (3 × 2; 2 columns on md; 1 on phones), each with a gold icon tile (code, server, database, chip, gear, link), the group name and the tool list from `aboutStack`.
- **CTA band:** "Let's Build a Smarter, / **More Efficient Business.**" · "Want a setup like this for your business? Let's build your system." · Book a Call. AJ chose this line over the mockup's newsletter line, so the text matches the button.

## `/testimonials`

- `PageHeader`: "IN THEIR **WORDS**." in uppercase, with only "WORDS" in gold, then the intro line.
- **Grid:** two columns (one on phones), max width about 940px, left-aligned with the header. The `visibleTestimonials` order stays (Lish, Josh, Fabi).
- **Each card** has:
  - a gold border and glow;
  - the video thumbnail with a gold play button;
  - five stars;
  - the title;
  - the tag as a gold-outline pill;
  - the quote in italic, behind a gold left bar;
  - a divider;
  - the reviewer's face (their video still, as the home's testimonials do), their name in caps and their role.
- Click plays the video in the existing lightbox. No CTA band, as in the mockup.

## Top bar: the About dropdown

- About stays a link to `/about`. A small chevron beside it opens a menu of About Me, Services, Credentials and AI Stack. The menu opens on hover and on keyboard focus or click of the chevron, and Escape closes it.
- About stays lit on all four routes, as today.
- In the phone menu, the three sub-links sit indented under About.

## Numbers (approved by AJ 2026-12-07; the ₱917K label is set in "Builder check")

| Where | Mockup | Proposed | Source |
|---|---|---|---|
| Results | ₱917.08K+ Revenue Tracked | **₱917K** Revenue tracked in one month | `revenue-report.webp`: July 2026, one client dashboard |
| Results | 2.61K+ Leads Managed | **2.61K** Site visitors tracked | `funnel-analytics.webp`: the 2.61K is unique website views, not leads |
| Results | 60+ Automations Built | **{n}** Video walkthroughs | `counts().walkthroughs`, the same number The Build Room shows. The 60 in the screenshot is a month's transactions |
| Results | 30+ Systems Designed | **27** Real build screens | `screens.length`, computed |
| About | 5+ Years Experience | **4+** Years in ops & systems | Oct 2022 to now: about 3 years in eCommerce operations, then automation |
| About | 10+ Projects Completed | **{n}** Live builds | `counts().live`, computed |
| About | 43 Certifications | **43** Certifications | the badge data, unchanged |
| About | 5+ Happy Clients | **3** Client video reviews | the three real video testimonials. A client count isn't in the record |
| About copy | "five years in eCommerce operations" | "three years in eCommerce operations" | Oct 2022 to Nov 2025 |
| About copy | "Ten months later" | "A year later" | late 2025 to Dec 2026 |

Computed figures come from the data at build time, so they stay true as builds are added.

## Light theme

The mockups are dark. In light mode, the same rules as the rest of v3 apply:
- background `#f2f2f0`, white cards;
- gold fills with ink text, and ink in place of gold text;
- the gold swoosh at lower opacity.

The photo frame and the video card keep their gold borders.

## Constraints

- No new dependencies. Inter only. One gold, `#f4b11a`. No violet.
- Images come from `public/` as they are.
- No route changes, so `sitemap.ts` and `llms.txt` are untouched. The per-page metadata stays as it is.
- Copy follows the mockups, except for the corrections in the numbers table and the screen descriptions.

## Verification

- New checks:
  - `results-check`: 27 cards plus the Build Room tile, search filters and the empty state, lightbox open and Escape, the stat figures match the data.
  - `about-page-check`: five photos, stats, video plays, Copy Stack, six stack cards.
  - `testimonials-page-check`: three cards, faces, play.
  - `nav-dropdown-check`: hover, keyboard, Escape, the phone menu.
- Each runs light and dark at 390, 1024 and 1440.
- `pages-check` and the home checks still pass.
- Side-by-side screenshots against each mockup at 1440 (dark) before sign-off.

## Builder check (2026-12-07)

A fresh builder read this document. How each question was settled:

- **Shipping.** Answered already. AJ made `layout-b` the new `master` on 2026-12-07, and the deploy rule is: verify, commit, push to `master`. Each page ships once its checks pass and the screenshots match the mockup.
- **Mockup images.** They exist only in AJ's chat, not on disk. **Claude's call:** Claude builds these pages in the main session, where the mockups are visible, and does not hand them to subagents. AJ is asked to save the three PNGs to `docs/superpowers/mockups/` for the side-by-side check.
- **Tab bar on Services, Credentials and AI Stack.** **Claude's call:** it stays until those pages get their own round. Its About tab links to the new `/about`, and the dropdown is the way in from there.
- **Testimonial faces.** **Claude's call:** reuse the home's `faceOf` (`app/v3/testimonials-section.tsx`), which already crops all three faces.
- **AJ's answers (2026-12-07):**
  - The numbers table is approved as written.
  - The ₱917K is **a client's** revenue. Its pill reads "₱917K", with the label "Client revenue tracked, 1 month".
  - The About CTA band's middle text **matches the button**: "Want a setup like this for your business? Let's build your system."

## Left to the builder

- Exact pixel values within the mockup: gaps, radii, glow strength, the SVG swoosh paths, the laptop drawing.
- The icon drawings (lucide-style inline SVG; `lucide-react` is already a dependency).
