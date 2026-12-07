import { createRateLimiter, isSameOrigin, normaliseEmail } from "@/lib/subscribe";

const limiter = createRateLimiter(5, 10 * 60 * 1000);

function json(body: Record<string, unknown>, status: number): Response {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/**
 * POST /api/subscribe — the home footer's newsletter sign-up.
 *
 * Body: `{ email: string, trap?: string }`. `trap` is a honeypot: when a
 * bot fills it the route answers as if it worked and forwards nothing.
 * A valid address is posted to the GoHighLevel inbound webhook in
 * `GHL_SUBSCRIBE_WEBHOOK_URL` as `{ email, source, tags }`; a GHL workflow
 * creates the contact and tags it.
 *
 * Answers: 200 `{ ok: true }` · 400 bad input · 403 cross-site ·
 * 429 too many tries · 502 GHL refused or timed out · 503 not configured.
 * The email is never logged.
 */
export async function POST(req: Request): Promise<Response> {
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!isSameOrigin(req.headers.get("origin"), host)) return json({ error: "Not allowed." }, 403);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Enter a valid email address." }, 400);
  }
  const { email: rawEmail, trap } = (body && typeof body === "object" ? body : {}) as { email?: unknown; trap?: unknown };

  if (typeof trap === "string" && trap.trim() !== "") {
    // Counted, never the address: enough to notice if a real visitor ever trips it.
    console.info("subscribe: honeypot tripped");
    return json({ ok: true }, 200);
  }

  const email = normaliseEmail(rawEmail);
  if (!email) return json({ error: "Enter a valid email address." }, 400);

  const webhook = process.env.GHL_SUBSCRIBE_WEBHOOK_URL;
  if (!webhook || !webhook.startsWith("https://")) {
    return json({ error: "Subscriptions aren't open yet. Check back soon." }, 503);
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!limiter(ip)) return json({ error: "Too many tries. Please wait a few minutes." }, 429);

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "portfolio-footer", tags: ["newsletter"] }),
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error(`subscribe: GHL webhook answered ${res.status}`);
      return json({ error: "Couldn't subscribe right now. Please try again later." }, 502);
    }
  } catch (err) {
    console.error(`subscribe: GHL webhook unreachable (${err instanceof Error ? err.name : "unknown error"})`);
    return json({ error: "Couldn't subscribe right now. Please try again later." }, 502);
  }

  return json({ ok: true }, 200);
}
