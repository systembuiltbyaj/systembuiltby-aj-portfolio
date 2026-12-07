/**
 * Helpers for the footer newsletter sign-up (`app/api/subscribe/route.ts`).
 * Plain TypeScript with no imports, so the check script can load it directly.
 */

const MAX_EMAIL = 254;
const MAX_LOCAL = 64;
// Local part from the common safe set; domain of dot-separated labels ending in a 2+ letter TLD.
const EMAIL = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;

/** Trims and lowercases an address; returns it if it is a plausible email, otherwise null. */
export function normaliseEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const email = raw.trim().toLowerCase();
  if (email.length === 0 || email.length > MAX_EMAIL) return null;
  if (email.split("@")[0].length > MAX_LOCAL) return null;
  return EMAIL.test(email) ? email : null;
}

/** True when the request's Origin header names the host that received it. Missing or malformed origins fail. */
export function isSameOrigin(origin: string | null, host: string | null): boolean {
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * A fixed-window limiter kept in memory. On serverless it is per instance, so it
 * slows a burst from one visitor rather than enforcing a hard global cap.
 * Returns `allow(key, now?)`: true if the key is still under `limit` in this window.
 */
export function createRateLimiter(limit: number, windowMs: number): (key: string, now?: number) => boolean {
  const hits = new Map<string, { start: number; count: number }>();
  return (key, now = Date.now()) => {
    // Keep the map from growing without bound on a long-lived instance.
    if (hits.size > 5000) {
      for (const [k, v] of hits) if (now - v.start >= windowMs) hits.delete(k);
    }
    const entry = hits.get(key);
    if (!entry || now - entry.start >= windowMs) {
      hits.set(key, { start: now, count: 1 });
      return true;
    }
    if (entry.count >= limit) return false;
    entry.count += 1;
    return true;
  };
}
