"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
export function scrollToAnchor(id: HomeAnchor | "top") {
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
export function anchorClick(id: HomeAnchor | "top"): React.MouseEventHandler<HTMLAnchorElement> {
  return (e) => {
    if (!isPlainClick(e)) return;
    e.preventDefault();
    scrollToAnchor(id);
  };
}

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian";

/**
 * Slim top bar for the scrolling home: jumps between the home's own sections,
 * plus the booking button. Moving between pages is the rail's job (`SiteRail`),
 * so this starts to the right of it. Clear over the hero, solid once the page
 * has moved. Below `md` the section links are dropped: the page is one thumb
 * scroll, and the bar's left corner belongs to the rail's menu button.
 */
export function HomeNav({ active }: { active: HomeAnchor | null }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-30 border-b transition-colors duration-300 md:left-[74px] max-lg:md:left-[68px] ${
        scrolled
          ? "border-black/[0.07] bg-white/85 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#0b0814]/85"
          : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-end gap-4 px-5 sm:px-8 md:h-[72px] md:justify-between lg:px-9">
        <nav aria-label="On this page" className="-ml-4 hidden items-center gap-1 md:flex">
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

        <Link
          href="/consult"
          className={`cta-lift inline-flex h-11 items-center gap-2 rounded-full bg-yellow px-5 text-sm font-bold text-[#14101f] shadow-[0_10px_34px_-8px_rgba(20,16,31,0.35)] dark:bg-persian dark:text-white dark:shadow-[0_10px_34px_-8px_rgba(94,23,235,0.55)] max-sm:h-10 max-sm:px-4 max-sm:text-[13px] ${FOCUS}`}
        >
          Book a call
        </Link>
      </div>
    </header>
  );
}
