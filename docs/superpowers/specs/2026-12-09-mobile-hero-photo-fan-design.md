# Mobile hero photo fan — design (small change)

**Why:** below `xl` the hero had no photo of AJ, so phone visitors saw only text. AJ wanted his
face on the phone hero, like his reference (a polaroid photo under the CTA), and wanted clients
to see his three credentials at a glance.

**Approaches considered** (mockups in the brainstorm companion, 2026-12-09):
polaroid under the buttons (A), portrait on top (B), avatar beside the intro (C), cover photo
(D), split poster (E), arch with floating stats (F), photo fan (G). AJ picked G, then G with a
title per photo, then a swipeable version: S1 (swipe the fan) over S2 (a scroll-snap photo
strip). S1 keeps the layered look he chose; S2 was more familiar but more generic.

**Decided by AJ**
- Photos: (B) DP5, AJ Profile Picture 3, Z. AR 2 (from `Downloads\AJ Profile`).
- Titles: Certified GoHighLevel Admin, AI Automation Engineer, Full-Stack Developer, one per
  photo, shown in a gold-check badge on the front card. "Hi, I'm AJ!" tag stays.
- Swipeable.

**My calls**
- Shown below `xl` only (where the portrait is hidden), between the buttons and the tools strip.
- Photos cropped 3:4 and saved 600×800 WebP in `public/hero-fan/` (15–28 KB); the crop drops
  the AI sparkle in Profile Picture 3's corner.
- Swipe left brings the right-hand card forward. Auto-advance every 3.5s, paused 8s after any
  touch, off under reduced motion, while the fan is hidden, or while the tab is hidden.
- Dots are buttons (jump to a photo). No `aria-live` on the badge: it changes on its own.
- "GoHighLevel" spelling matches the rest of the site.
- Dancing Script for the "Hi, I'm AJ!" tag: an extension of the approved accent, noted in
  `CLAUDE.md`.

**Verification:** `.superpowers/checks/hero-fan-check.mjs` (12 checks: visible on phone,
photos load, swipe, tap, dots, auto-advance, no sideways scroll, reduced motion, hidden on
desktop with the portrait kept), plus the existing home checks, typecheck, lint and build.
