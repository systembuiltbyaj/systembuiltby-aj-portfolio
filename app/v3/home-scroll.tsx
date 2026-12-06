"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { GlobeBackdrop, SECTIONS, SiteRail, type SectionId } from "@/app/v2/v2-shell";
import { legacyHashUrl } from "@/app/v2/v2-content";
import {
  AUTOMATION_GROUPS, BUILDS_INTRO, FUNNEL_TABS, TESTIMONIALS_INTRO, FAINT, MUTED,
  AboutIntro, AboutPhotos, BuildOptionCard, ContactBlock, Eyebrow, HomeSection, IntroVideoCard,
  LiveLinkCard, TestimonialCard, TestimonialLightbox, Title, WalkthroughCard,
  buildOptions, visibleTestimonials, type LiveCard, type VideoTestimonial,
} from "@/app/v2/v2-sections";
import { clientProjects, mvpApps, n8nProjects, type SystemBuild } from "@/app/system-builds/system-builds-content";
import { useSiteTheme } from "@/lib/use-site-theme";
import { HOME_ANCHORS, HomeNav, anchorClick, scrollToAnchor, type HomeAnchor } from "./home-nav";
import { ThinkSection } from "./think-section";

/* ------------------------------------------------------------------ */
/*  Featured work                                                      */
/* ------------------------------------------------------------------ */

type Featured =
  | { kind: "build"; build: SystemBuild; accent: string }
  | { kind: "link"; card: LiveCard };

const groupAccent = (id: string) => AUTOMATION_GROUPS.find((g) => g.id === id)?.accent ?? "#5e17eb";
const funnelCards = FUNNEL_TABS[0].cards;
const learningHub = mvpApps.find((app) => app.available);

/**
 * The six builds shown on the home page, in order. To change a pick, swap the
 * entry: a recorded build or app takes `kind: "build"`, a live funnel or
 * website takes `kind: "link"`. Missing entries are dropped, not left blank.
 */
const FEATURED: Featured[] = [
  { kind: "build" as const, build: clientProjects[0], accent: groupAccent("client") },
  { kind: "build" as const, build: clientProjects[1], accent: groupAccent("client") },
  { kind: "build" as const, build: n8nProjects[0], accent: groupAccent("n8n") },
  { kind: "link" as const, card: funnelCards.find((card) => card.title === "Self Love Co") },
  { kind: "link" as const, card: funnelCards.find((card) => card.title !== "Self Love Co") },
  { kind: "build" as const, build: learningHub, accent: learningHub?.accent ?? "#5e17eb" },
].filter((item): item is Featured => ("build" in item ? Boolean(item.build) : Boolean(item.card)));

const featuredKey = (item: Featured) => (item.kind === "build" ? item.build.title : item.card.key);

/* ------------------------------------------------------------------ */
/*  Shared bits                                                        */
/* ------------------------------------------------------------------ */

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian";

const PILL_LINK =
  `inline-flex h-11 items-center gap-2 rounded-full border border-black/12 bg-black/[0.03] px-5 text-[13.5px] font-bold text-[#14101f] transition-colors hover:border-yellow hover:bg-yellow dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-persian dark:hover:bg-persian ${FOCUS}`;

const ARROW = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/**
 * Fades a block up the first time it scrolls into view. The server renders it
 * visible; it is only hidden after mount, and only if it sits below the fold
 * and the visitor has not asked for reduced motion. So nothing is ever left
 * invisible for a crawler, a no-script browser or a reduced-motion visitor.
 */
function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    el.style.opacity = "0";
    el.style.transform = "translateY(28px)";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const ease = `0.6s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`;
        el.style.transition = `opacity ${ease}, transform ${ease}`;
        el.style.opacity = "";
        el.style.transform = "";
        io.disconnect();
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return <div ref={ref} className={className}>{children}</div>;
}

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
 * The scrolling home (site version v3): hero, how I think, projects, about,
 * testimonials, book a call. Apart from the "I think about" band, which is the
 * home's own, every section is a short take on a rail page and links through
 * to it, and renders that page's own pieces so the copy has one source.
 * It keeps the same rail as those pages for moving between them; the top bar
 * only jumps within this page.
 */
export function HomeScroll() {
  const reduce = useReducedMotion();
  const router = useRouter();
  const { dark, toggleTheme } = useSiteTheme();
  const [active, setActive] = useState<HomeAnchor | null>(null);
  const [playingBuild, setPlayingBuild] = useState<string | null>(null);
  const [playingTestimonial, setPlayingTestimonial] = useState<VideoTestimonial | null>(null);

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
    <div className="relative bg-[#f2f2f0] text-[#14101f] transition-colors duration-300 dark:bg-[#08060e] dark:text-[#ece9f4] md:pl-[74px] max-lg:md:pl-[68px]">
      <SiteRail active="home" onNavigate={goPage} dark={dark} onToggleTheme={toggleTheme} fixed />
      <HomeNav active={active} />

      {/* ------------------------------------------------ hero */}
      <section className="relative min-h-[100dvh] overflow-hidden lg:h-[100dvh] lg:min-h-[760px]">
        <GlobeBackdrop still={Boolean(reduce)} dark={dark} />
        {/* No bottom padding on desktop, so the portrait stands on the hero's lower edge. */}
        <div className="relative h-full px-5 pb-12 pt-24 sm:px-8 lg:px-9 lg:pb-0 lg:pt-[88px]">
          <HomeSection
            seeWork={{ href: "#work", onClick: anchorClick("work") }}
            credentials={{ href: "/credentials" }}
          />
        </div>
        {/* Fades the backdrop and the portrait's foot into the page so the next band starts clean.
            Above the portrait, below the hero copy (which sits at z-10). */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 bg-gradient-to-t from-[#f2f2f0] to-transparent dark:from-[#08060e]" />
      </section>

      {/* ------------------------------------------------ how I think */}
      <ThinkSection />

      {/* ------------------------------------------------ projects */}
      <Band id="work">
        <Reveal>
          <Eyebrow>System builds</Eyebrow>
          <Title as="h2">What I build.<br />How it runs.</Title>
          <p className={`mt-3 max-w-[58ch] text-[14.5px] leading-relaxed ${MUTED}`}>{BUILDS_INTRO}</p>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {buildOptions.map((option, i) => (
            <Reveal key={option.id} delay={i * 80}>
              <BuildOptionCard option={option} className="h-full" />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 flex items-center gap-4">
          <h3 className={`text-[11px] font-bold uppercase tracking-[0.24em] ${FAINT}`}>Featured</h3>
          <span aria-hidden="true" className="h-px flex-1 bg-black/10 dark:bg-gradient-to-r dark:from-persian/50 dark:to-transparent" />
        </Reveal>

        <div className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((item, i) => (
            <Reveal key={featuredKey(item)} delay={(i % 3) * 80} className="flex flex-col">
              <p aria-hidden="true" className="mb-2.5 text-[13px] font-black tracking-[0.18em] text-[#14101f] dark:text-yellow">
                {String(i + 1).padStart(2, "0")}
              </p>
              {item.kind === "build" ? (
                <WalkthroughCard
                  build={item.build}
                  accent={item.accent}
                  playing={playingBuild === item.build.title}
                  onPlay={() => setPlayingBuild(item.build.title)}
                  className="flex-1"
                />
              ) : (
                <LiveLinkCard card={item.card} className="flex-1" />
              )}
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <Link href="/live-system" className={PILL_LINK}>
            See everything I&apos;ve built {ARROW}
          </Link>
        </Reveal>
      </Band>

      {/* ------------------------------------------------ about */}
      <Band id="about" className="border-t border-black/[0.06] dark:border-white/[0.06]">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* On phones the collage follows the copy so the story comes first. */}
          <Reveal className="order-last mx-auto w-full max-w-[400px] lg:order-none lg:max-w-[440px]">
            <AboutPhotos />
          </Reveal>

          <Reveal className="min-w-0">
            <AboutIntro as="h2" />
            <IntroVideoCard />
            <div className="mt-7 flex flex-wrap gap-2.5">
              <Link href="/about" className={PILL_LINK}>More about me {ARROW}</Link>
              <Link href="/services" className={PILL_LINK}>Services</Link>
              <Link href="/credentials" className={PILL_LINK}>Credentials</Link>
              <Link href="/ai-stack" className={PILL_LINK}>AI Stack</Link>
            </div>
          </Reveal>
        </div>
      </Band>

      {/* ------------------------------------------------ testimonials */}
      <Band id="testimonials" className="border-t border-black/[0.06] dark:border-white/[0.06]">
        <Reveal>
          <Eyebrow>Testimonials</Eyebrow>
          <Title as="h2">In their words.</Title>
          <p className={`mt-3 max-w-[58ch] text-[14.5px] leading-relaxed ${MUTED}`}>{TESTIMONIALS_INTRO}</p>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleTestimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 80} className="flex">
              <TestimonialCard t={t} onPlay={setPlayingTestimonial} className="w-full" />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <Link href="/testimonials" className={PILL_LINK}>All testimonials {ARROW}</Link>
        </Reveal>
      </Band>

      {/* ------------------------------------------------ book a call */}
      <Band id="book">
        <Reveal>
          {/* The violet-to-gold glow is the brand's signature, but it is violet, so light mode gets a gold frame instead. */}
          <div
            className={`mx-auto flex max-w-[1100px] flex-col items-center rounded-[28px] px-6 py-16 text-center sm:px-10 lg:py-20 ${
              dark ? "glow-border bg-[#120e20]" : "border-2 border-yellow bg-white"
            }`}
          >
            <ContactBlock as="h2" />
          </div>
        </Reveal>
      </Band>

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

      {playingTestimonial && <TestimonialLightbox t={playingTestimonial} onClose={() => setPlayingTestimonial(null)} />}
    </div>
  );
}
