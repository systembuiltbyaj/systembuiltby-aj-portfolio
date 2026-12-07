"use client";

import { useSiteTheme } from "@/lib/use-site-theme";
import { HOME_ACCENT } from "./accent";
import { SiteNav } from "./home-nav";

/**
 * The chrome every site page shares with the home: the gold accent variables, the
 * page background, the solid top bar and the page's content. The gold footer is
 * the home's alone (AJ's call). The root layout already provides the one `<main>`
 * landmark, so this is a div.
 */
export function SiteFrame({ children }: { children: React.ReactNode }) {
  const { dark, toggleTheme } = useSiteTheme();
  return (
    <div style={HOME_ACCENT} className="site-gold relative min-h-screen bg-[#f2f2f0] text-[#14101f] transition-colors duration-300 dark:bg-[#08060e] dark:text-[#ece9f4]">
      <SiteNav dark={dark} onToggleTheme={toggleTheme} solid />
      <div className="px-5 pb-16 pt-28 sm:px-8 lg:px-9 lg:pb-24 lg:pt-36">{children}</div>
    </div>
  );
}
