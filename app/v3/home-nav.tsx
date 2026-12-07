"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { isPlainClick } from "@/app/v2/v2-shell";

/** The scrolling home's own sections, in page order. Each is an element id. */
export const HOME_ANCHORS = ["work", "about", "testimonials", "book"] as const;
export type HomeAnchor = (typeof HOME_ANCHORS)[number];

type SubLink = { href: string; label: string };

/**
 * The site's pages, as AJ listed them for the top bar. Home is this page, so it
 * scrolls back to the top; the rest open their own routes. The Build Room (the
 * Live System page) is the featured link and is always gold. About carries a
 * small menu of its sub-pages, since its own page no longer has a tab bar.
 */
const PAGE_LINKS: { href: string; label: string; featured?: boolean; also?: string[]; children?: SubLink[] }[] = [
  { href: "/", label: "Home" },
  { href: "/live-system", label: "The Build Room", featured: true },
  { href: "/real-result", label: "Results" },
  // Services, Credentials and AI Stack are About's tabs, so About stays lit on them.
  {
    href: "/about",
    label: "About",
    also: ["/services", "/credentials", "/ai-stack"],
    children: [
      { href: "/about", label: "About Me" },
      { href: "/services", label: "Services" },
      { href: "/credentials", label: "Credentials" },
      { href: "/ai-stack", label: "AI Stack" },
    ],
  },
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
 * A top-bar link with a menu of sub-pages. A mouse hovering the link opens it,
 * with a short close delay and a padded bridge so the pointer can travel down
 * into it. The chevron button opens it by tap, click or keyboard, and a menu
 * opened that way stays open until Escape, a pick, or focus leaving it; a click
 * on the chevron of a hover-opened menu pins it open rather than closing it.
 * Touch never opens it by hover, so the first tap on the chevron opens it.
 */
function MenuLink({
  href, label, items, current, pathname, onDone,
}: {
  href: string; label: string; items: SubLink[]; current: boolean; pathname: string; onDone: () => void;
}) {
  const [open, setOpen] = useState(false);
  const openedBy = useRef<"hover" | "click">("hover");
  const closeTimer = useRef<number | undefined>(undefined);
  const chevron = useRef<HTMLButtonElement>(null);

  const show = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    if (!open) openedBy.current = "hover";
    setOpen(true);
  };
  const hide = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || openedBy.current !== "hover") return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };
  const toggle = () => {
    window.clearTimeout(closeTimer.current);
    if (open && openedBy.current === "hover") {
      openedBy.current = "click";
      return;
    }
    openedBy.current = "click";
    setOpen(!open);
  };
  const done = () => {
    setOpen(false);
    onDone();
  };

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      chevron.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div
      className="relative flex items-center"
      onPointerEnter={show}
      onPointerLeave={hide}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <PageLink href={href} label={label} current={current} onDone={done} />
      <button
        ref={chevron}
        type="button"
        aria-label="More About pages"
        aria-expanded={open}
        aria-controls="about-menu"
        onClick={toggle}
        className={`relative z-10 -ml-2 flex h-10 w-7 items-center justify-center rounded text-black/55 transition-colors hover:text-black dark:text-white/55 dark:hover:text-white xl:-ml-2.5 ${FOCUS}`}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div id="about-menu" hidden={!open} className="absolute left-1/2 top-full -translate-x-1/2 pt-2">
        <ul className="min-w-[210px] rounded-2xl border border-black/10 bg-white p-2 shadow-[0_18px_40px_-16px_rgba(20,16,31,0.35)] dark:border-white/10 dark:bg-[#120e1c] dark:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.8)]">
          {items.map((item) => {
            const here = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={done}
                  aria-current={here ? "page" : undefined}
                  className={`flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-[14.5px] transition-colors hover:bg-(--home-accent) hover:text-[#14101f] dark:hover:bg-(--home-accent)/15 dark:hover:text-(--home-accent) ${
                    here ? "font-extrabold text-[#14101f] dark:text-white" : "font-semibold text-black/70 dark:text-white/75"
                  } ${FOCUS}`}
                >
                  <span aria-hidden="true" className={`h-4 w-[3px] rounded-full ${here ? "bg-(--home-accent)" : "bg-transparent"}`} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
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
          {PAGE_LINKS.map((l) =>
            l.children ? (
              <MenuLink key={l.href} href={l.href} label={l.label} items={l.children} current={isCurrent(pathname, l)} pathname={pathname} onDone={closeMenu} />
            ) : (
              <PageLink key={l.href} {...l} current={isCurrent(pathname, l)} onDone={closeMenu} />
            ),
          )}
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
                {l.children && (
                  <ul className="mb-1 ml-2 border-l-2 border-(--home-accent)/60 pl-3">
                    {l.children
                      .filter((c) => c.href !== l.href)
                      .map((c) => (
                        <li key={c.href}>
                          <PageLink href={c.href} label={c.label} current={pathname === c.href} onDone={closeMenu} />
                        </li>
                      ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
