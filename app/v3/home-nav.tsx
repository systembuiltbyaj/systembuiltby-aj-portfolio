"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { isPlainClick } from "@/app/v2/v2-shell";

/** The scrolling home's own sections, in page order. Each is an element id. */
export const HOME_ANCHORS = ["work", "about", "testimonials", "book"] as const;
export type HomeAnchor = (typeof HOME_ANCHORS)[number];

/**
 * The site's pages, as AJ listed them for the top bar. Home is this page, so it
 * scrolls back to the top; the rest open their own routes. The Build Room (the
 * Live System page) is the featured link and is always gold.
 */
const PAGE_LINKS: { href: string; label: string; featured?: boolean; also?: string[] }[] = [
  { href: "/", label: "Home" },
  { href: "/live-system", label: "The Build Room", featured: true },
  { href: "/real-result", label: "Results" },
  // Services, Credentials and AI Stack are About's tabs, so About stays lit on them.
  { href: "/about", label: "About", also: ["/services", "/credentials", "/ai-stack"] },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

function isCurrent(pathname: string, { href, also = [] }: { href: string; also?: string[] }) {
  if (href === "/") return pathname === "/";
  return [href, ...also].some((base) => pathname === base || pathname.startsWith(`${base}/`));
}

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

/**
 * Click handler for an in-page anchor link; modified clicks keep the browser's own
 * behaviour. Only the home scrolls in place: on any other page the link navigates.
 */
export function anchorClick(id: HomeAnchor | "top"): React.MouseEventHandler<HTMLAnchorElement> {
  return (e) => {
    if (!isPlainClick(e) || window.location.pathname !== "/") return;
    e.preventDefault();
    scrollToAnchor(id);
  };
}

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-(--home-accent)";

const ICON_BUTTON = `flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-black/55 transition-colors hover:bg-black/[0.06] hover:text-black dark:text-white/55 dark:hover:bg-white/[0.07] dark:hover:text-white max-sm:h-10 max-sm:w-10 ${FOCUS}`;

// Gold text on the dark theme; on the light theme gold text is unreadable, so it becomes a gold pill with ink text.
const FEATURED = "rounded-full text-[#14101f] bg-(--home-accent) hover:brightness-105 dark:bg-transparent dark:text-(--home-accent) dark:hover:text-[#ffd25a]";

function PageLink({ href, label, onDone, current, featured = false, large = false }: { href: string; label: string; onDone: () => void; current: boolean; featured?: boolean; large?: boolean }) {
  const home = href === "/";
  const size = large
    ? "h-12 px-1 text-lg"
    : "h-10 px-3 text-[14px] xl:px-4 xl:text-[15px]";
  return (
    <Link
      href={href}
      onClick={(e) => {
        onDone();
        if (home) anchorClick("top")(e);
      }}
      aria-current={current ? "page" : undefined}
      className={`relative inline-flex items-center whitespace-nowrap font-bold transition-colors ${size} ${FOCUS} ${
        featured
          ? FEATURED
          : current
            ? "text-[#14101f] dark:text-white"
            : "text-black/55 hover:text-black dark:text-white/55 dark:hover:text-white"
      }`}
    >
      {label}
      {current && (
        <span
          aria-hidden="true"
          // On the light-mode gold pill a gold line would vanish, so the featured link's line is ink there.
          className={`absolute bottom-1 h-[2px] ${featured ? "bg-[#14101f] dark:bg-(--home-accent)" : "bg-(--home-accent)"} ${large ? "inset-x-1" : "inset-x-3 xl:inset-x-4"}`}
        />
      )}
    </Link>
  );
}

/**
 * The site's top bar, on the home and every page: logo on the left, the site's
 * pages in the middle (the current one lit), the theme toggle and booking button
 * on the right. On the home it is clear over the hero and solid once the page
 * moves; pages without a hero pass `solid` so content never shows through it.
 * Below `lg` the six links don't fit beside the logo and button, so they fold
 * into a menu.
 */
export function SiteNav({ dark, onToggleTheme, solid: alwaysSolid = false }: { dark: boolean; onToggleTheme: () => void; solid?: boolean }) {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const solid = alwaysSolid || scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        solid
          ? "border-black/[0.07] bg-white/85 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#0b0814]/85"
          : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1500px] items-center gap-3 px-5 sm:px-8 md:h-[72px] lg:px-9">
        <Link
          href="/"
          onClick={(e) => {
            closeMenu();
            anchorClick("top")(e);
          }}
          aria-label="System Built by AJ, back to the top"
          className={`group shrink-0 rounded-full ${FOCUS}`}
        >
          <span className="relative block h-11 w-11 transition-transform group-hover:scale-110 md:h-12 md:w-12">
            <Image
              src="/aj-mark-dark.webp"
              alt=""
              fill
              sizes="48px"
              className="object-contain brightness-0 dark:brightness-100 dark:drop-shadow-[0_2px_8px_rgb(var(--home-accent-rgb)/0.45)]"
            />
          </span>
        </Link>

        <nav aria-label="Site" className="hidden flex-1 items-center justify-center lg:flex">
          {PAGE_LINKS.map((l) => (
            <PageLink key={l.href} {...l} current={isCurrent(pathname, l)} onDone={closeMenu} />
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2.5 lg:ml-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={dark}
            className={ICON_BUTTON}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {dark ? (
                <>
                  <circle cx="12" cy="12" r="4.2" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </>
              ) : (
                <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z" />
              )}
            </svg>
          </button>

          {/* Outlined, so the hero's filled button stays the one loud call to action on screen. */}
          <Link
            href="/consult"
            className={`inline-flex h-11 items-center gap-2.5 rounded-full border-2 border-(--home-accent) px-5 text-sm font-bold text-[#14101f] transition-colors hover:bg-(--home-accent) dark:text-(--home-accent) dark:hover:text-[#14101f] max-sm:h-10 max-sm:gap-2 max-sm:px-3.5 max-sm:text-[13px] ${FOCUS}`}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 6h16v15H4zM4 10.5h16M8 3v5M16 3v5" />
            </svg>
            Book a call
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="home-menu"
            className={`${ICON_BUTTON} lg:hidden`}
          >
            <svg width="20" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? (
                <path d="M3 2l16 12M19 2 3 14" />
              ) : (
                <path d="M1 1h20M1 8h20M1 15h20" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="home-menu"
          aria-label="Site"
          className="border-t border-black/[0.07] px-5 pb-6 pt-3 sm:px-8 dark:border-white/[0.07] lg:hidden"
        >
          <ul className="mx-auto flex max-w-[1500px] flex-col">
            {PAGE_LINKS.map((l) => (
              <li key={l.href}>
                <PageLink {...l} current={isCurrent(pathname, l)} onDone={closeMenu} large />
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
