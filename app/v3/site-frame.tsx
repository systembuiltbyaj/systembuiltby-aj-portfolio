"use client";

import { useSiteTheme } from "@/lib/use-site-theme";
import { HOME_ACCENT } from "./accent";
import { SiteNav } from "./home-nav";

/**
 * The chrome every site page shares with the home: the gold accent variables, the
 * page background, the solid top bar and the page's content. The gold footer is
 * the home's alone (AJ's call). `backdrop` is a full-width decoration layer
 * behind the content (the pages' gold swooshes); the frame clips it sideways so
 * it never adds horizontal scroll. The root layout already provides the one
 * `<main>` landmark, so this is a div.
 */
export function SiteFrame({ children, backdrop }: { children: React.ReactNode; backdrop?: React.ReactNode }) {
  const { dark, toggleTheme } = useSiteTheme();
  return (
    <div style={HOME_ACCENT} className="site-gold relative isolate min-h-screen overflow-x-clip bg-[#f2f2f0] text-[#14101f] transition-colors duration-300 dark:bg-[#08060e] dark:text-[#ece9f4]">
      {backdrop && <div className="absolute inset-0 -z-10">{backdrop}</div>}
      <SiteNav dark={dark} onToggleTheme={toggleTheme} solid />
      <div className="px-5 pb-16 pt-28 sm:px-8 lg:px-9 lg:pb-24 lg:pt-36">{children}</div>
    </div>
  );
}
