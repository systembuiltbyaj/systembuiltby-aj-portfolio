/**
 * Which portfolio design "/" serves.
 *
 * Set NEXT_PUBLIC_SITE_VERSION in Vercel (Project > Settings > Environment
 * Variables) to "v1", "v2" or "v3" and redeploy. Defaults to v3.
 *
 *   v1  the original multi-section home
 *   v2  the rail home (one screen, sections swap in place)
 *   v3  the scrolling home (hero, projects, about, testimonials, book a call)
 *
 * It only decides "/". /v1 always serves v1, and the rail pages
 * (/live-system, /services, /about, ...) always have their own routes. While
 * v1 is live, the rail home is previewed at /v2.
 */
export type SiteVersion = "v1" | "v2" | "v3";

const requested = process.env.NEXT_PUBLIC_SITE_VERSION;

export const SITE_VERSION: SiteVersion =
  requested === "v1" || requested === "v2" ? requested : "v3";

/** The scrolling home owns "/". */
export function isV3Live() {
  return SITE_VERSION === "v3";
}

/** The rail pages link Home to "/" (v2 or v3) rather than the /v2 preview address (v1). */
export function isHomeAtRoot() {
  return SITE_VERSION !== "v1";
}
