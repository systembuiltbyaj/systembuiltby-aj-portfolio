"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { legacyHashUrl } from "@/app/v2/v2-content";
import { useSiteTheme } from "@/lib/use-site-theme";
import { AboutSection } from "./about-section";
import { BookSection } from "./book-section";
import { Hero } from "./hero";
import { HOME_ANCHORS, HomeNav, type HomeAnchor } from "./home-nav";
import { ProcessSection } from "./process-section";
import { sheetClass, type SheetTone } from "./sheet";
import { SiteFooter } from "./site-footer";
import { TestimonialsSection } from "./testimonials-section";
import { ThinkSection } from "./think-section";
import { WorkSection } from "./work-section";

/* ------------------------------------------------------------------ */
/*  Shared bits                                                        */
/* ------------------------------------------------------------------ */

/**
 * One band of the page. `scroll-mt` keeps anchor jumps clear of the fixed nav.
 * It takes focus when a nav link jumps to it (see `scrollToAnchor`) but is not a
 * tab stop itself, so it shows no focus ring.
 */
function Band({ id, tone, children, className = "" }: { id: HomeAnchor; tone: SheetTone; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} tabIndex={-1} data-sheet={tone} className={`${sheetClass(tone)} scroll-mt-16 px-5 py-20 outline-none sm:px-8 md:scroll-mt-[72px] lg:px-9 lg:py-28 ${className}`}>
      <div className="mx-auto max-w-[1340px]">{children}</div>
    </section>
  );
}

/**
 * The home's accent: the yellow AJ picked for it, a touch warmer than the
 * brand gold (`#f6cb1f`). Set once here as CSS variables so the hero and the
 * top bar read the same value; the `-rgb` form is
 * for gradients and shadows that need their own alpha.
 */
const HOME_ACCENT = { "--home-accent": "#f4b11a", "--home-accent-rgb": "244 177 26" } as React.CSSProperties;

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

/**
 * The scrolling home (site version v3): hero, how I think, what I build, about,
 * the six-step process, book a call, testimonials. "I think about", "What I build"
 * and the process are the home's own; the others are short takes on a rail page that render that page's own
 * pieces, so their copy has one source. Every section links through to the
 * rail pages.
 * The home has no rail: its top bar (`HomeNav`) carries the logo, the links to
 * those pages, the theme toggle and the booking button.
 */
export function HomeScroll() {
  const router = useRouter();
  const { dark, toggleTheme } = useSiteTheme();

  // Old links like /#live-system/funnels predate real URLs. The home's own
  // anchors win; any other hash that names a rail page is sent to that page.
  useEffect(() => {
    const { hash } = window.location;
    if ((HOME_ANCHORS as readonly string[]).includes(hash.slice(1))) return;
    const upgraded = legacyHashUrl(hash);
    if (upgraded) router.replace(upgraded);
  }, [router]);

  return (
    <div
      style={HOME_ACCENT}
      className="relative bg-[#f2f2f0] text-[#14101f] transition-colors duration-300 dark:bg-[#08060e] dark:text-[#ece9f4]"
    >
      <HomeNav dark={dark} onToggleTheme={toggleTheme} />

      {/* ------------------------------------------------ hero */}
      <Hero />

      {/* ------------------------------------------------ how I think */}
      <ThinkSection />

      {/* ------------------------------------------------ projects */}
      <Band id="work" tone="base">
        <WorkSection />
      </Band>

      {/* ------------------------------------------------ about */}
      <Band id="about" tone="lifted">
        <AboutSection />
      </Band>

      {/* ------------------------------------------------ process */}
      <ProcessSection />

      {/* ------------------------------------------------ book a call */}
      <BookSection />

      {/* ------------------------------------------------ testimonials */}
      {/* `relative` and clipped: the section anchors a wedge of colour to this band's corner. */}
      <Band id="testimonials" tone="lifted" className="overflow-clip">
        <TestimonialsSection />
      </Band>

      {/* ------------------------------------------------ footer */}
      <SiteFooter />

    </div>
  );
}
