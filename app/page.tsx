import type { Metadata } from "next";
import { V1Home } from "@/components/sections/v1-home";
import { V2Content } from "./v2/v2-content";
import { HomeScroll } from "./v3/home-scroll";
import { SITE_VERSION } from "@/lib/site-version";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Which design the site serves at "/" is a deploy-time switch, not a code edit:
 * set NEXT_PUBLIC_SITE_VERSION to "v1", "v2" or "v3" in Vercel and redeploy.
 * v1 stays reachable at /v1; the rail pages always have their own routes.
 */
export default function HomePage() {
  if (SITE_VERSION === "v1") return <V1Home />;
  if (SITE_VERSION === "v2") return <V2Content />;
  return <HomeScroll />;
}
