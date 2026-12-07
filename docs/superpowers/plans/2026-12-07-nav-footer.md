# Nav labels and gold footer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** The home's top bar uses AJ's new labels, and the footer matches his gold mockup, with a working Subscribe that posts to a GHL webhook.

**Architecture:** Edit `HomeNav`'s link list. Rewrite `SiteFooter` as a dark gold footer with inline-SVG decoration. Add a gold-j logo variant cut from the white mark. Add a Node route `app/api/subscribe` that validates and forwards to `GHL_SUBSCRIBE_WEBHOOK_URL`.

**Tech Stack:** Next.js 16 route handlers, React 19, Tailwind v4, sharp (already installed via next) for the one-off logo cut.

**Spec:** `docs/superpowers/specs/2026-12-07-nav-footer-design.md`

## Global Constraints

- Worktree `(A) Main Portfolio (layout-b)`, branch `layout-b`. Push to `layout-b` only.
- Run tools via `node node_modules/...`, because npm breaks on the `&` in the path.
- No new dependencies. No secrets in code: the webhook URL comes only from `process.env.GHL_SUBSCRIBE_WEBHOOK_URL`, with a placeholder in `.env.example`.
- Never log the email.
- Copy is exactly as in the spec. Script face only via `SCRIPT_CLASS`.

## Review Focus

1. The env var is missing in production → the form shows "not open yet" and never fakes success. Test in Task 3.
2. Double-click on Subscribe → one request. The button is disabled while sending. Test in Task 3.
3. Email with spaces or uppercase → normalised before forwarding. Test in Task 3.
4. Footer on a 360px phone → no horizontal scroll, and the input is usable. Test in Task 2.
5. Light theme → the footer stays dark and readable. Test in Task 2.

### Task 1: Nav labels [sonnet]
**Files:** `app/v3/home-nav.tsx` (`PAGE_LINKS`), `.superpowers/checks/home-check.mjs` (`PAGES`).
- [ ] Set `PAGES` in home-check to Home `/`, The Build Room `/live-system`, Results `/real-result`, About `/about`, Testimonials `/testimonials`, Contact `/contact`. Add a check that The Build Room's computed colour is `rgb(244, 177, 26)` in both themes. Run it and watch it FAIL.
- [ ] Update `PAGE_LINKS` and give The Build Room the accent colour (a `featured` flag). Run home-check and expect PASS. Commit.

### Task 2: Gold footer [opus]
**Files:** create `public/aj-mark-gold-j.webp`; rewrite `app/v3/site-footer.tsx`; `app/v2/v2-sections.tsx` (add YouTube to `socials`, with an icon); `.superpowers/checks/home-check.mjs` (footer block).
- [ ] Update the footer block:
  - Links: PAGES = Home `/`, The Build Room, Real Results, About Me, Testimonials, Contact; MORE = Services, Credentials, AI Stack, Book a Call `/consult`.
  - Four socials, including YouTube `https://www.youtube.com/@AjBactad29`.
  - The logo src includes `aj-mark-gold-j`.
  - Text includes "Let's Automate", "Your Business", "Build Smarter. Work Less.", and "© {year} System Built by AJ. All rights reserved."
  - The footer background stays dark in light mode (luminance below 0.1).
  - No horizontal scroll at 360px.
  - Run it and watch it FAIL.
- [ ] Cut the logo variant with sharp. Recolour the j (stem and dot at x ≥ 358, plus the hook at y ≥ 340 and x ≥ 225) to `#f4b11a`, leaving the A white. Save it as webp and look at it.
- [ ] Rewrite `SiteFooter` to the spec. Keep `data-site-footer`, `data-sheet="lifted"` and `sheetClass`, but force a dark background. Run home-check and the sheet checks, expect PASS, and take screenshots. Commit.

### Task 3: Subscribe [opus]
**Files:**
- Create `app/api/subscribe/route.ts`, exporting `POST(req: Request): Promise<Response>`.
- Create `lib/subscribe.ts`, exporting `normaliseEmail(raw: unknown): string | null`.
- Create `app/v3/subscribe-form.tsx`, the client form.
- Modify `.env.example`.
- Create `.superpowers/checks/subscribe-check.mjs`.

Steps:
- [ ] Write `subscribe-check`. It must assert:
  - POST a bad email (`"nope"`) → 400.
  - Honeypot filled → 200 with `{ ok: true }`.
  - With no env var → 503 with `{ error }`.
  - Wrong `Origin` → 403.
  - `normaliseEmail("  A@B.co ")` → `"a@b.co"`, `normaliseEmail("a@b")` → `null`, and a 255-character address → `null` (check by importing `lib/subscribe.ts` through `node --experimental-strip-types`).
  - In the UI: the button is disabled while sending, and a 503 shows "Subscriptions aren't open yet".
  - Run it and watch it FAIL.
- [ ] Implement the route as the spec says: same-origin check, an in-memory limit of 5 requests per IP per 10 minutes, `AbortSignal.timeout(5000)` on the forward, and `cache: "no-store"`. Implement the form with idle, sending, done and error states, plus the hidden `website` honeypot. Run subscribe-check and expect PASS. Commit and push.
