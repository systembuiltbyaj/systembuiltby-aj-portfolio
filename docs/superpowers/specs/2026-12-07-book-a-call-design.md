# Book a call page (/consult): form beside the pitch

Date: 2026-12-07 · Branch: `layout-b` · Size: small change

## Intent

Every "Book a call" button on the site lands on `/consult`, which still has the old violet v1 design. AJ wants it to be a page in the new frame. He picked **option A** from three mockups: A, the form beside the pitch; B, three steps in one column; C, his photo first. A puts the form on the first screen, which matters most on a booking page.

## Design

- **Frame:** `/consult` renders in the site frame: the `SiteNav` top bar (solid; no nav link is lit, because Book a call is the bar's button) and the gold footer. It is built as a `SitePage` variant or a sibling component that reuses `SiteNav`, `SiteFooter` and `HOME_ACCENT`. The builder decides which.
- **Desktop (`lg`+):** two columns.
  - **Left:**
    - The pill "Free · No commitment · No pitch".
    - The `h1` "Ready To Stop Leaving **Money On The Table?**", second line in gold on dark and ink with a gold underline on light.
    - The line "Book a free strategy call. I'll audit your current setup and show you exactly where revenue is leaking."
    - The three promises (Revenue Audit, Action Plan, No Pressure) with their existing descriptions.
    - "Rather chat first? **Message on WhatsApp →**" with the existing `wa.me` link.
  - **Right:**
    - A card headed "Step 01 of 02 · Tell me about your business".
    - The existing GHL form iframe (`rkTBTF1jrx6qCMuKuv9D`) with `form_embed.js`, unchanged.
    - Under it, "Step 02: your calendar opens as soon as you submit."
  - The right column is sticky while the left scrolls, if the left runs longer.
- **Below `lg`:** the pitch, then the form card, stacked.
- **Copy:** existing copy only, title-cased in the headline as AJ asked for the other headlines.
  - The call length is left out until AJ settles 15 versus 30 minutes. Today this page says 15 and the home says 30.
  - The old "How it works" steps and the hero's second button are dropped, because the step label on the card replaces them.
- **`/consult/booking`** (the calendar on its own, linked by the chat assistant and /packages) gets the same frame: a short header "Pick A Time" and the existing booking widget iframe, unchanged.
- **Out of scope:** the form's and calendar's own colours, including the violet "Schedule meeting" button. Those are set in GoHighLevel's form and calendar style settings, and are AJ's step: `#f4b11a` button, `#14101f` text.

## Verification

Extend `pages-check` to cover `/consult` and `/consult/booking`:
- No rail, the top bar, and the gold footer.
- No violet outside the GHL iframe.
- One `h1`.
- The GHL iframe `src` is unchanged and `form_embed.js` loads.
- At 1440 the form's top is above the fold.
- No horizontal scroll at 390.

Typecheck and lint, then screenshots.
