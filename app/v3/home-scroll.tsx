"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SECTIONS, SiteRail, type SectionId } from "@/app/v2/v2-shell";
import { legacyHashUrl } from "@/app/v2/v2-content";
import { FAINT } from "@/app/v2/v2-sections";
import { useSiteTheme } from "@/lib/use-site-theme";
import { AboutSection } from "./about-section";
import { BookSection } from "./book-section";
import { Hero } from "./hero";
import { HOME_ANCHORS, HomeNav, scrollToAnchor, type HomeAnchor } from "./home-nav";
import { ProcessSection } from "./process-section";
import { TestimonialsSection } from "./testimonials-section";
import { ThinkSection } from "./think-section";
import { WorkSection } from "./work-section";

/* ------------------------------------------------------------------ */
/*  Shared bits                                                        */
/* ------------------------------------------------------------------ */

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-(--home-accent)";

/**
 * One band of the page. `scroll-mt` keeps anchor jumps clear of the fixed nav.
 * It takes focus when a nav link jumps to it (see `scrollToAnchor`) but is not a
 * tab stop itself, so it shows no focus ring.
 */
function Band({ id, children, className = "" }: { id: HomeAnchor; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} tabIndex={-1} className={`scroll-mt-16 px-5 py-20 outline-none sm:px-8 md:scroll-mt-[72px] lg:px-9 lg:py-28 ${className}`}>
      <div className="mx-auto max-w-[1340px]">{children}</div>
    </section>
  );
}

/**
 * The home's accent: the yellow AJ picked for it, a touch warmer than the
 * brand gold (`#f6cb1f`). Set once here as CSS variables so the hero, the top
 * bar and the rail's active icon all read the same value; the `-rgb` form is
 * for gradients and shadows that need their own alpha.
 */
const HOME_ACCENT = { "--home-accent": "#f4b11a", "--home-accent-rgb": "244 177 26" } as React.CSSProperties;

const FOOTER_LINKS = [
  { href: "/live-system", label: "Live System" },
  { href: "/real-result", label: "Real Result" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/credentials", label: "Credentials" },
  { href: "/ai-stack", label: "AI Stack" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

/**
 * The scrolling home (site version v3): hero, how I think, what I build, about,
 * the six-step process, testimonials, book a call. "I think about", "What I build"
 * and the process are the home's own; the others are short takes on a rail page that render that page's own
 * pieces, so their copy has one source. Every section links through to the
 * rail pages.
 * It keeps the same rail as those pages for moving between them; the top bar
 * only jumps within this page.
 */
export function HomeScroll() {
  const router = useRouter();
  const { dark, toggleTheme } = useSiteTheme();
  const [active, setActive] = useState<HomeAnchor | null>(null);

  // Old links like /#live-system/funnels predate real URLs. The home's own
  // anchors win; any other hash that names a rail page is sent to that page.
  useEffect(() => {
    const { hash } = window.location;
    if ((HOME_ANCHORS as readonly string[]).includes(hash.slice(1))) return;
    const upgraded = legacyHashUrl(hash);
    if (upgraded) router.replace(upgraded);
  }, [router]);

  // The rail's icons are other pages; Home is this one, so it just goes back to the top.
  const goPage = (id: SectionId) => {
    if (id === "home") {
      scrollToAnchor("top");
      return;
    }
    const href = SECTIONS.find((s) => s.id === id)?.href;
    if (href) router.push(href);
  };

  // The nav marks whichever section is crossing the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as HomeAnchor);
          else setActive((current) => (current === entry.target.id ? null : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of HOME_ANCHORS) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return (
    <div
      style={HOME_ACCENT}
      className="relative bg-[#f2f2f0] text-[#14101f] transition-colors duration-300 dark:bg-[#08060e] dark:text-[#ece9f4] md:pl-[74px] max-lg:md:pl-[68px]"
    >
      <SiteRail active="home" onNavigate={goPage} dark={dark} onToggleTheme={toggleTheme} fixed homeAccent />
      <HomeNav active={active} />

      {/* ------------------------------------------------ hero */}
      <Hero />

      {/* ------------------------------------------------ how I think */}
      <ThinkSection />

      {/* ------------------------------------------------ projects */}
      <Band id="work">
        <WorkSection />
      </Band>

      {/* ------------------------------------------------ about */}
      <Band id="about" className="border-t border-black/[0.06] dark:border-white/[0.06]">
        <AboutSection />
      </Band>

      {/* ------------------------------------------------ process */}
      <ProcessSection />

      {/* ------------------------------------------------ testimonials */}
      {/* `relative` and clipped: the section anchors a wedge of colour to this band's corner. */}
      <Band id="testimonials" className="relative overflow-clip border-t border-black/[0.06] dark:border-white/[0.06]">
        <TestimonialsSection />
      </Band>

      {/* ------------------------------------------------ book a call */}
      <BookSection />

      {/* ------------------------------------------------ footer */}
      <footer className="border-t border-black/[0.06] px-5 py-8 dark:border-white/[0.06] sm:px-8 lg:px-9">
        <div className="mx-auto flex max-w-[1340px] flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* The page is prerendered, so near New Year the built year and the visitor's can differ; that is not an error. */}
          <p suppressHydrationWarning className={`text-[12.5px] ${FAINT}`}>© {new Date().getFullYear()} System Built by AJ</p>
          <nav aria-label="Site" className="flex flex-wrap gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded text-[12.5px] font-semibold text-black/55 transition-colors hover:text-black dark:text-white/55 dark:hover:text-white ${FOCUS}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>

    </div>
  );
}
