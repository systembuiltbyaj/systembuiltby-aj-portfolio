"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { isPlainClick } from "@/app/v2/v2-shell";

/** The scrolling home's own sections, in page order. Each is an element id. */
export const HOME_ANCHORS = ["work", "about", "testimonials", "book"] as const;
export type HomeAnchor = (typeof HOME_ANCHORS)[number];

const NAV_LINKS: { id: HomeAnchor; label: string }[] = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "testimonials", label: "Testimonials" },
];

/**
 * Scrolls to a home section and records it in the URL. Done in script rather
 * than with CSS `scroll-behavior` so nothing global changes for other pages,
 * and so reduced-motion visitors jump instead of glide. Focus moves with the
 * scroll, as it would on a native fragment link, so the next Tab continues
 * inside the section instead of back in the nav.
 */
function scrollToAnchor(id: HomeAnchor | "top") {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
  if (id === "top") {
    window.scrollTo({ top: 0, behavior });
    window.history.replaceState(null, "", window.location.pathname);
    return;
  }
  const section = document.getElementById(id);
  section?.scrollIntoView({ behavior, block: "start" });
  section?.focus({ preventScroll: true });
  window.history.replaceState(null, "", `#${id}`);
}

/** Click handler for an in-page anchor link; modified clicks keep the browser's own behaviour. */
export function anchorClick(id: HomeAnchor | "top", after?: () => void): React.MouseEventHandler<HTMLAnchorElement> {
  return (e) => {
    if (!isPlainClick(e)) return;
    e.preventDefault();
    scrollToAnchor(id);
    after?.();
  };
}

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian";

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark ? (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ) : (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z" />
    </svg>
  );
}

/**
 * Top bar for the scrolling home. Clear over the hero, solid once the page has
 * moved, so it never fights the hero art and never floats over body copy.
 */
export function HomeNav({
  dark, onToggleTheme, active,
}: {
  dark: boolean; onToggleTheme: () => void; active: HomeAnchor | null;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      // The link that had focus is about to unmount; hand focus back to what opened the menu.
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const themeLabel = dark ? "Switch to light mode" : "Switch to dark mode";
  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        solid
          ? "border-black/[0.07] bg-white/85 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#0b0814]/85"
          : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-4 px-5 sm:px-8 md:h-[72px] lg:px-9">
        <Link
          href="/"
          onClick={anchorClick("top", () => setMenuOpen(false))}
          aria-label="System Built by AJ, back to top"
          className={`group shrink-0 rounded-xl ${FOCUS}`}
        >
          <span className="relative block h-11 w-11 transition-transform group-hover:scale-110 md:h-12 md:w-12">
            <Image
              src="/aj-mark-dark.webp"
              alt=""
              fill
              sizes="48px"
              className="object-contain brightness-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.15)] dark:brightness-100 dark:drop-shadow-[0_2px_8px_rgba(94,23,235,0.45)]"
            />
          </span>
        </Link>

        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => {
            const on = active === l.id;
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={anchorClick(l.id)}
                aria-current={on ? "true" : undefined}
                className={`relative inline-flex h-10 items-center rounded-full px-4 text-[14px] font-bold transition-colors ${FOCUS} ${
                  on
                    ? "text-[#14101f] dark:text-white"
                    : "text-black/55 hover:text-black dark:text-white/55 dark:hover:text-white"
                }`}
              >
                {l.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-4 bottom-1 h-[2px] origin-left bg-yellow transition-transform duration-300 ${on ? "scale-x-100" : "scale-x-0"}`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            aria-pressed={dark}
            className={`hidden h-11 w-11 items-center justify-center rounded-xl text-black/50 transition-colors hover:bg-black/[0.06] hover:text-black dark:text-white/50 dark:hover:bg-white/[0.07] dark:hover:text-white md:flex ${FOCUS}`}
          >
            <ThemeIcon dark={dark} />
          </button>

          <Link
            href="/consult"
            className={`cta-lift inline-flex h-11 items-center gap-2 rounded-full bg-yellow px-5 text-sm font-bold text-[#14101f] shadow-[0_10px_34px_-8px_rgba(20,16,31,0.35)] dark:bg-persian dark:text-white dark:shadow-[0_10px_34px_-8px_rgba(94,23,235,0.55)] max-sm:h-10 max-sm:px-4 max-sm:text-[13px] ${FOCUS}`}
          >
            Book a call
          </Link>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="home-menu"
            className={`flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white/90 text-[#14101f] dark:border-white/15 dark:bg-[#0b0814]/90 dark:text-white md:hidden ${FOCUS}`}
          >
            <svg width="20" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen
                ? <><line x1="3" y1="3" x2="19" y2="13" /><line x1="19" y1="3" x2="3" y2="13" /></>
                : <><line x1="1" y1="1" x2="21" y2="1" /><line x1="1" y1="8" x2="21" y2="8" /><line x1="1" y1="15" x2="21" y2="15" /></>}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="home-menu" aria-label="Sections" className="border-t border-black/[0.07] px-5 pb-5 pt-2 dark:border-white/[0.07] md:hidden">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={anchorClick(l.id, () => setMenuOpen(false))}
              className={`flex h-12 items-center border-b border-black/[0.06] text-[15px] font-bold text-[#14101f] dark:border-white/[0.06] dark:text-white ${FOCUS}`}
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={dark}
            className={`mt-3 inline-flex h-11 items-center gap-2.5 rounded-xl px-1 text-[14px] font-bold text-black/65 dark:text-white/70 ${FOCUS}`}
          >
            <ThemeIcon dark={dark} />
            {themeLabel}
          </button>
        </nav>
      )}
    </header>
  );
}
