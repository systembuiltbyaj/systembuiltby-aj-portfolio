"use client";

import { useSiteTheme } from "@/lib/use-site-theme";
import { HOME_ACCENT } from "./accent";
import { SiteNav } from "./home-nav";
import { SiteFooter } from "./site-footer";

/**
 * The chrome every site page shares with the home: the gold accent variables, the
 * page background, the solid top bar, the page's content and the gold footer.
 * The root layout already provides the one `<main>` landmark, so this is a div.
 */
export function SiteFrame({ children }: { children: React.ReactNode }) {
  const { dark, toggleTheme } = useSiteTheme();
  return (
    <div style={HOME_ACCENT} className="site-gold relative min-h-screen bg-[#f2f2f0] text-[#14101f] transition-colors duration-300 dark:bg-[#08060e] dark:text-[#ece9f4]">
      <SiteNav dark={dark} onToggleTheme={toggleTheme} solid />
      {/* Bottom padding clears the footer sheet, which rides 2–3rem up over the page's foot. */}
      <div className="px-5 pb-24 pt-28 sm:px-8 lg:px-9 lg:pb-32 lg:pt-36">{children}</div>
      <SiteFooter />
    </div>
  );
}
