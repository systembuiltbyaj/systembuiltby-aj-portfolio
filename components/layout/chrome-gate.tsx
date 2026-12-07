"use client";

import { usePathname } from "next/navigation";
import { isV2Path } from "@/app/v2/v2-shell";

/**
 * Routes that draw their own chrome: the v2 section routes (now in the v3 site
 * frame) and the Book a call pages, which share that frame. The global v1 navbar,
 * footer and chat bubble are suppressed on them; every other route is untouched.
 */
function hasOwnChrome(pathname: string | null) {
  return isV2Path(pathname) || pathname === "/consult" || Boolean(pathname?.startsWith("/consult/"));
}

export function ChromeGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (hasOwnChrome(pathname)) return null;
  return <>{children}</>;
}

/** Pages with their own chrome need the full viewport with no navbar offset. */
export function MainShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <main className={hasOwnChrome(pathname) ? "" : "pt-20"}>{children}</main>;
}
