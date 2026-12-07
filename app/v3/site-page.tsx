"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import {
  AboutSection,
  AiStackSection,
  BuildsSection,
  ContactSection,
  CredentialsSection,
  ScreensSection,
  ServicesSection,
  TestimonialsSection,
} from "@/app/v2/v2-sections";
import { SECTIONS, type SectionId } from "@/app/v2/v2-shell";
import { useSiteTheme } from "@/lib/use-site-theme";
import { HOME_ACCENT } from "./accent";
import { SiteNav } from "./home-nav";
import { SiteFooter } from "./site-footer";

export type PageSection = Exclude<SectionId, "home">;

/**
 * The frame every site page shares with the home: the solid top bar, the page's
 * section, the gold footer. The sections are the same components the old rail
 * pages swapped in a fixed panel; here they flow as a normal scrolling page, and
 * moving between pages is real navigation (`router.push`), so each URL is its
 * own server-rendered page.
 */
export function SitePage({ section, path = [] }: { section: PageSection; path?: string[] }) {
  const router = useRouter();
  const { dark, toggleTheme } = useSiteTheme();

  const go = useCallback(
    (id: SectionId) => {
      const href = SECTIONS.find((s) => s.id === id)?.href;
      if (href) router.push(href);
    },
    [router],
  );
  const openBuildsPath = useCallback((next: string[]) => router.push(["/live-system", ...next].join("/")), [router]);

  const body: Record<PageSection, React.ReactNode> = {
    builds: <BuildsSection path={path} onPath={openBuildsPath} />,
    screens: <ScreensSection />,
    services: <ServicesSection go={go} />,
    credentials: <CredentialsSection go={go} />,
    stack: <AiStackSection go={go} />,
    testimonials: <TestimonialsSection />,
    about: <AboutSection go={go} />,
    contact: <ContactSection />,
  };

  return (
    <div style={HOME_ACCENT} className="site-gold relative min-h-screen bg-[#f2f2f0] text-[#14101f] transition-colors duration-300 dark:bg-[#08060e] dark:text-[#ece9f4]">
      <SiteNav dark={dark} onToggleTheme={toggleTheme} solid />
      {/* Bottom padding clears the footer sheet, which rides 2–3rem up over the page's foot. */}
      <main className="px-5 pb-24 pt-28 sm:px-8 lg:px-9 lg:pb-32 lg:pt-36">{body[section]}</main>
      <SiteFooter />
    </div>
  );
}
