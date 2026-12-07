# v3 home: new nav labels and the gold footer

Date: 2026-12-07 · Branch: `layout-b` · Size: small change

## Intent

AJ supplied two references: a nav line and a full footer mockup ("I want this one exactly"). This pass brings the home's top bar and footer in line with them. Moving every other page onto this top bar, and redesigning those pages in yellow, is the next project and is designed separately.

## Approaches

The look is fixed by AJ's images, so the only open choice was where Subscribe emails go. He picked **GoHighLevel**. The alternatives were a disabled form, or swapping it for a Book a call button.

## Design

### Nav (`app/v3/home-nav.tsx`)

- Links: **Home** · **The Build Room** (`/live-system`) · **Results** (`/real-result`) · **About** (`/about`) · **Testimonials** · **Contact**.
- "The Build Room" is always gold (`--home-accent`), in both themes, as the featured link. Home keeps its active underline.
- Everything else is unchanged: logo, theme toggle, Book a call, phone menu.

### Footer (`app/v3/site-footer.tsx`), matching AJ's image

- **Background:** near-black, with a gold light streak across each top corner and a glowing gold wave along the bottom. These are inline SVG gradients, with no image files. The footer is dark in both themes, like the booking photo.
- **Brand block:** the AJ mark with the A in white and the j in gold, a new `public/aj-mark-gold-j.webp` cut from the existing white mark. Then the tagline, and four round gold-outlined icons: GitHub, Facebook, LinkedIn, YouTube.
- **PAGES:** a gold label with a short gold underline, then Home, The Build Room, Real Results, About Me, Testimonials, Contact, each with a gold chevron. A thin vertical divider separates the columns.
- **MORE:** Services, Credentials, AI Stack, Book a Call, each with a chevron.
- **Subscribe block:**
  - Headline "Let's Automate" in white over "Your Business" in gold.
  - "Get automation tips, project updates and exclusive insights."
  - An email field with a mail icon, and a gold "Subscribe ›" pill.
- **Bottom row:**
  - A hairline above.
  - "© {year} System Built by AJ. All rights reserved." on the left.
  - On the right: a divider, "Build Smarter. Work Less." in the approved script face in gold, a divider, and six gold slashes.
- **Below `md`:** the blocks stack (brand, then the two link columns side by side, then subscribe), and the bottom row stacks.

### Subscribe → GoHighLevel (`app/api/subscribe/route.ts`)

- POST `{ email, website }`. `website` is a hidden honeypot field: if it is filled, the route answers 200 and forwards nothing.
- **Validation, server side:** trim and lowercase the email, maximum 254 characters, one strict email pattern, and reject anything else with 400. No new dependency; a small hand-written check.
- Same-origin `Origin` check, and a best-effort limit of 5 requests per IP per 10 minutes. The limit is in memory, so it resets on each serverless instance.
- Forwards `{ email, source: "portfolio-footer", tags: ["newsletter"] }` to `process.env.GHL_SUBSCRIBE_WEBHOOK_URL`, with a 5s timeout. If the variable is missing, the route answers 503 and the form says subscriptions aren't open yet.
- The email is never logged. The placeholder name goes in `.env.example`.
- **In GHL (AJ's step):** create an Inbound Webhook workflow that creates or updates the contact and adds the `newsletter` tag, then paste its URL into Vercel as `GHL_SUBSCRIBE_WEBHOOK_URL`.
- **Form states:** Sending…, then "You're in. Watch your inbox.", or the server's error message.
- **One line not in the image (Claude's call):** "No spam. Unsubscribe anytime." in small text under the button. Asking for marketing email without saying so is a consent risk.

## Non-goals

- The other pages, the rail, and colours outside the home. That is the next project.

## Verification

- Typecheck and lint.
- Extend `home-check`: nav labels and hrefs, The Build Room is gold, footer links and labels, four socials, slogan.
- Subscribe checks: a bad email gets 400; the honeypot gets 200 with nothing forwarded; with no env var, 503.
- Screenshots at 1440 and 390.

## Decided

- YouTube: https://www.youtube.com/@AjBactad29 (added to the shared `socials`).
- Approved by AJ 2026-12-07.
