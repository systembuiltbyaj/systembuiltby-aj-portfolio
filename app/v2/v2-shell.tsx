"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { isHomeAtRoot, isV3Live } from "@/lib/site-version";
import { useSiteTheme } from "@/lib/use-site-theme";

export type SectionId =
  | "home"
  | "builds"
  | "screens"
  | "services"
  | "credentials"
  | "stack"
  | "testimonials"
  | "about"
  | "contact";

/**
 * Every section is a real URL, so each one is server-rendered on its own and
 * can be crawled, indexed and cited. Home lives at "/" unless v1 is the live
 * version, when the rail home keeps its /v2 preview address.
 *
 * Sections with a `parent` keep their own URL but are reached through the
 * parent's tab bar instead of the rail, which stays short.
 */
export const SECTIONS: { id: SectionId; href: string; label: string; icon: React.ReactNode; parent?: SectionId }[] = [
  { id: "home", href: isHomeAtRoot() ? "/" : "/v2", label: "Home", icon: <path d="M3 10.5 12 3l9 7.5V21H3z" /> },
  { id: "builds", href: "/live-system", label: "Live System", icon: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /> },
  { id: "screens", href: "/real-result", label: "Real Result", icon: <path d="M3 4h18v12H3zM8 20h8M12 16v4" /> },
  { id: "about", href: "/about", label: "About me", icon: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" /> },
  { id: "services", href: "/services", label: "Services", icon: <path d="M12 3 3 8l9 5 9-5zM3 14l9 5 9-5" />, parent: "about" },
  { id: "credentials", href: "/credentials", label: "Credentials", icon: <path d="M12 3l2.6 5.6 6 .7-4.4 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.4 9.3l6-.7z" />, parent: "about" },
  { id: "stack", href: "/ai-stack", label: "AI Stack", icon: <path d="M7 5h10v14H7zM10 9h4v6h-4zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h5M2 15h5M17 9h5M17 15h5" />, parent: "about" },
  { id: "testimonials", href: "/testimonials", label: "Testimonials", icon: <path d="M21 12a8 8 0 0 1-8 8H7l-4 3v-6a8 8 0 0 1 8-8h2a8 8 0 0 1 8 3z" /> },
  { id: "contact", href: "/contact", label: "Contact", icon: <path d="M3 6h18v12H3zM3 7l9 6 9-6" /> },
];

const RAIL = SECTIONS.filter((s) => !s.parent);

/**
 * The panels that swap in place. Under v3 Home is the scrolling page, a
 * separate route, so stepping with the arrow keys skips it.
 */
const PANELS = isV3Live() ? RAIL.filter((s) => s.id !== "home") : RAIL;

/**
 * True for an unmodified left click. Links that swap a panel in place only
 * intercept these, so ctrl/cmd/shift/middle clicks still open the real URL.
 */
export function isPlainClick(e: React.MouseEvent) {
  return !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0);
}

/** True for any URL v2 renders, including sub-paths like /live-system/funnels. */
export function isV2Path(pathname: string | null) {
  if (!pathname) return false;
  if (pathname === "/v2") return true;
  return SECTIONS.some((s) => pathname === s.href || (s.href !== "/" && pathname.startsWith(`${s.href}/`)));
}

const subscribeNever = () => () => {};

/**
 * Digital globe backdrop. Held well back behind a scrim so copy contrast stays
 * constant wherever the globe happens to be bright. Reduced-motion viewers get
 * the poster instead of a moving image, and it also covers the pre-load paint.
 * The video only suits the dark theme; light mode gets a soft wash instead.
 */
export function GlobeBackdrop({ still, dark }: { still: boolean; dark: boolean }) {
  // The server cannot know the visitor's motion preference, so it always sends
  // the video. Swapping to the poster during hydration would be a mismatch;
  // wait until hydration is over.
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  const src = dark ? "/v2/globe.mp4" : "/v2/globe-light.mp4";
  const poster = dark ? "/v2/globe-poster.webp" : "/v2/globe-light-poster.webp";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {still && hydrated ? (
        <Image
          key={poster}
          src={poster}
          alt=""
          fill
          priority
          sizes="100vw"
          className={dark ? "object-cover opacity-[0.38]" : "object-cover"}
        />
      ) : (
        <video
          key={src}
          className={`absolute inset-0 h-full w-full object-cover ${dark ? "opacity-[0.38]" : ""}`}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
      {/* Scrim keeps copy contrast constant wherever the clip happens to be bright. */}
      {dark ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-[#08060e] via-[#08060e]/80 to-[#08060e]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08060e] via-transparent to-[#08060e]/70" />
        </>
      ) : (
        <>
          {/* Heaviest over the left column where the copy sits. It no longer
              fades to nothing on the right: bare backdrop there read as glare
              against the smoke ground. The dot pattern still shows through. */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#f2f2f0]/94 via-[#f2f2f0]/62 to-[#f2f2f0]/55" />
        </>
      )}
    </div>
  );
}

/**
 * The left rail: logo, one icon per top-level page, theme toggle, availability.
 * Shared by the rail pages and the scrolling home so the site has one way to
 * move between pages. `active` is the icon to light; `onNavigate` decides what a
 * plain click does (swap a panel, route to a page, scroll to the top).
 * `fixed` pins it to the viewport for a page that scrolls; otherwise it fills
 * its positioned parent. Below `md` it is off-screen until the menu button opens it.
 * `homeAccent` lights the active icon in the host page's `--home-accent` colour
 * in both themes, for the scrolling home, which uses no violet.
 */
export function SiteRail({
  active, onNavigate, dark, onToggleTheme, fixed = false, homeAccent = false,
}: {
  active: SectionId;
  onNavigate: (id: SectionId) => void;
  dark: boolean;
  onToggleTheme: () => void;
  fixed?: boolean;
  homeAccent?: boolean;
}) {
  const [railOpen, setRailOpen] = useState(false);
  const activeIcon = homeAccent ? "bg-(--home-accent) text-[#14101f]" : "bg-yellow text-[#14101f] dark:bg-persian dark:text-white";
  const halo = homeAccent ? "bg-(--home-accent)/45" : "bg-yellow/45 dark:bg-persian/45";
  const markShadow = homeAccent
    ? "dark:drop-shadow-[0_2px_8px_rgb(var(--home-accent-rgb)/0.45)]"
    : "dark:drop-shadow-[0_2px_8px_rgba(94,23,235,0.45)]";

  return (
    <>
    <aside
      className={`${fixed ? "fixed" : "absolute"} inset-y-0 left-0 z-40 flex w-[74px] flex-col items-center border-r border-black/[0.07] bg-white/80 py-5 backdrop-blur-xl transition-transform duration-300 dark:border-white/[0.07] dark:bg-[#0b0814]/85 max-lg:w-[68px] ${
        railOpen ? "translate-x-0" : "max-md:-translate-x-full"
      }`}
    >
      <Link
        href="/"
        aria-label="System Built by AJ — open the main site"
        title="Open the main site"
        className="group shrink-0"
      >
        <span className="relative block h-14 w-14 transition-transform group-hover:scale-110">
          {/* Slow halo behind the mark so it reads as alive without
              blinking at someone trying to read the page. */}
          <span
            aria-hidden="true"
            className={`absolute inset-1 rounded-full blur-lg motion-safe:animate-pulse ${halo}`}
          />
          <Image
            src="/aj-mark-dark.webp"
            alt=""
            fill
            sizes="56px"
            className={`relative object-contain brightness-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.15)] dark:brightness-100 ${markShadow}`}
          />
        </span>
      </Link>

      <nav className="mt-7 flex flex-1 flex-col items-center gap-1.5">
        {RAIL.map((s) => {
          const on = s.id === active;
          return (
            // A real link so crawlers can follow it; a plain click is handed to
            // `onNavigate`, and modified clicks open a new tab.
            <a
              key={s.id}
              href={s.href}
              onClick={(e) => {
                if (!isPlainClick(e)) return;
                e.preventDefault();
                onNavigate(s.id);
                setRailOpen(false);
              }}
              aria-label={s.label}
              aria-current={on ? "page" : undefined}
              className={`group relative flex h-11 w-11 items-center justify-center rounded-xl transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian ${
                on
                  ? activeIcon
                  : "text-black/40 hover:bg-black/[0.06] hover:text-black dark:text-white/40 dark:hover:bg-white/[0.07] dark:hover:text-white"
              }`}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                {s.icon}
              </svg>
              <span className="pointer-events-none absolute left-[calc(100%+10px)] z-50 whitespace-nowrap rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-xs font-medium text-[#14101f] opacity-0 shadow-xl transition-opacity group-hover:opacity-100 dark:border-white/10 dark:bg-[#141024] dark:text-white max-md:hidden">
                {s.label}
              </span>
            </a>
          );
        })}
      </nav>

      {/* theme toggle */}
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={dark}
        className="mt-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-black/45 transition-colors hover:bg-black/[0.06] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian dark:text-white/45 dark:hover:bg-white/[0.07] dark:hover:text-white"
      >
        {dark ? (
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        ) : (
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z" />
          </svg>
        )}
      </button>

      <div className="mt-2 flex shrink-0 flex-col items-center gap-1.5">
        <span className="relative flex h-2 w-2" title="Available for work">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow opacity-70 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow" />
        </span>
        <p className="text-center text-[9px] font-bold uppercase leading-[1.4] tracking-[0.08em] text-[#14101f] dark:text-yellow">
          Open
          <br />
          for work
        </p>
      </div>
    </aside>

    {/* rail toggle, small screens only */}
    <button
      type="button"
      onClick={() => setRailOpen((v) => !v)}
      aria-label={railOpen ? "Close menu" : "Open menu"}
      aria-expanded={railOpen}
      className={`${fixed ? "fixed" : "absolute"} left-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-white/90 text-[#14101f] backdrop-blur-xl dark:border-white/15 dark:bg-[#0b0814]/90 dark:text-white md:hidden`}
    >
      <svg width="20" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        {railOpen ? <><line x1="3" y1="3" x2="19" y2="13" /><line x1="19" y1="3" x2="3" y2="13" /></>
                  : <><line x1="1" y1="1" x2="21" y2="1" /><line x1="1" y1="8" x2="21" y2="8" /><line x1="1" y1="15" x2="21" y2="15" /></>}
      </svg>
    </button>
    </>
  );
}

export function V2Shell({
  active,
  onNavigate,
  children,
}: {
  active: SectionId;
  onNavigate: (id: SectionId) => void;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const { dark, toggleTheme } = useSiteTheme();

  // A tabbed sub-section lights up its parent's rail icon.
  const railActive = SECTIONS.find((s) => s.id === active)?.parent ?? active;

  // Sections swap rather than scroll, so arrow keys stand in for the scrollbar.
  const step = useCallback(
    (delta: number) => {
      const i = PANELS.findIndex((s) => s.id === railActive);
      onNavigate(PANELS[(i + delta + PANELS.length) % PANELS.length].id);
    },
    [railActive, onNavigate],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement;
      if (el && /input|textarea/i.test(el.tagName)) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); step(-1); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [step]);

  return (
    <div>
      <div className="relative h-[100dvh] w-full overflow-hidden bg-[#f2f2f0] text-[#14101f] transition-colors duration-300 dark:bg-[#08060e] dark:text-[#ece9f4]">
        <GlobeBackdrop still={Boolean(reduce)} dark={dark} />

        <SiteRail active={railActive} onNavigate={onNavigate} dark={dark} onToggleTheme={toggleTheme} />

        {/* ------------------------------------------------ floating CTA */}
        <Link
          href="/consult"
          className="cta-lift absolute right-5 top-5 z-40 inline-flex h-11 items-center gap-2 rounded-full bg-yellow px-5 text-sm font-bold text-[#14101f] shadow-[0_10px_34px_-8px_rgba(20,16,31,0.35)] dark:bg-persian dark:text-white dark:shadow-[0_10px_34px_-8px_rgba(94,23,235,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian max-sm:right-4 max-sm:h-10 max-sm:px-4 max-sm:text-[13px]"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
          </svg>
          Get in touch
        </Link>

        {/* ------------------------------------------------ stage */}
        <div className="absolute inset-y-0 right-0 left-0 md:left-[74px] max-lg:md:left-[68px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="h-full w-full overflow-y-auto overscroll-contain px-5 pb-10 pt-24 sm:px-8 md:pt-14 lg:px-9"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="pointer-events-none absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5">
          {PANELS.map((s) => (
            <span
              key={s.id}
              className={`h-1 rounded-full transition-all ${
                s.id === railActive ?"w-6 bg-[#14101f] dark:bg-yellow" : "w-1.5 bg-black/15 dark:bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
