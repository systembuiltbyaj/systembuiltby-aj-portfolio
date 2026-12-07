"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import {
  AboutSection,
  AiStackSection,
  ContactSection,
  CredentialsSection,
  ScreensSection,
  ServicesSection,
  TestimonialsSection,
} from "@/app/v2/v2-sections";
import { SECTIONS, type SectionId } from "@/app/v2/v2-shell";
import { BuildRoom } from "./build-room";
import { SiteFrame } from "./site-frame";

export type PageSection = Exclude<SectionId, "home">;

/**
 * A site page: one of the former rail sections inside `SiteFrame` (the home's
 * top bar and gold footer). The sections are the same components the old rail
 * pages swapped in a fixed panel; here they flow as a normal scrolling page, and
 * moving between pages is real navigation (`router.push`), so each URL is its
 * own server-rendered page.
 */
export function SitePage({ section }: { section: PageSection }) {
  const router = useRouter();

  const go = useCallback(
    (id: SectionId) => {
      const href = SECTIONS.find((s) => s.id === id)?.href;
      if (href) router.push(href);
    },
    [router],
  );

  const body: Record<PageSection, React.ReactNode> = {
    // The Build Room reads its filter from the URL itself.
    builds: <BuildRoom />,
    screens: <ScreensSection />,
    services: <ServicesSection go={go} />,
    credentials: <CredentialsSection go={go} />,
    stack: <AiStackSection go={go} />,
    testimonials: <TestimonialsSection />,
    about: <AboutSection go={go} />,
    contact: <ContactSection />,
  };

  return <SiteFrame>{body[section]}</SiteFrame>;
}
