"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import {
  AboutSection,
  AiStackSection,
  ContactSection,
  CredentialsSection,
  ServicesSection,
  TestimonialsSection,
} from "@/app/v2/v2-sections";
import { SECTIONS, type SectionId } from "@/app/v2/v2-shell";
import { BuildRoom } from "./build-room";
import { GlowSwoosh, type SwooshVariant } from "./glow-swoosh";
import { ResultsPage } from "./results-page";
import { SiteFrame } from "./site-frame";

export type PageSection = Exclude<SectionId, "home">;

/** Pages built to AJ's mockups carry the gold light behind them. */
const SWOOSH: Partial<Record<PageSection, SwooshVariant>> = {
  screens: "results",
};

/**
 * A site page inside `SiteFrame` (the home's top bar). Results is built to AJ's
 * mockup; the other sections are the components the old rail pages swapped in a
 * fixed panel, flowing here as a normal scrolling page. Moving between pages is
 * real navigation (`router.push`), so each URL is its own server-rendered page.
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
    screens: <ResultsPage />,
    services: <ServicesSection go={go} />,
    credentials: <CredentialsSection go={go} />,
    stack: <AiStackSection go={go} />,
    testimonials: <TestimonialsSection />,
    about: <AboutSection go={go} />,
    contact: <ContactSection />,
  };

  const swoosh = SWOOSH[section];
  return <SiteFrame backdrop={swoosh && <GlowSwoosh variant={swoosh} />}>{body[section]}</SiteFrame>;
}
