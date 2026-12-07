"use client";

import Image from "next/image";
import Link from "next/link";
import { SCRIPT_CLASS, socials } from "@/app/v2/v2-sections";
import { anchorClick } from "./home-nav";
import { sheetClass } from "./sheet";
import { SubscribeForm } from "./subscribe-form";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--home-accent)";

const TAGLINE = "AI Automation & Business Systems Engineer. GoHighLevel, n8n, AI and custom apps.";

const COLUMNS = [
  {
    label: "Pages",
    links: [
      { href: "/", label: "Home" },
      { href: "/live-system", label: "The Build Room" },
      { href: "/real-result", label: "Real Results" },
      { href: "/about", label: "About Me" },
      { href: "/testimonials", label: "Testimonials" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    label: "More",
    links: [
      { href: "/services", label: "Services" },
      { href: "/credentials", label: "Credentials" },
      { href: "/ai-stack", label: "AI Stack" },
      { href: "/consult", label: "Book a Call" },
    ],
  },
];

const COLUMN = "lg:border-l lg:border-white/10 lg:pl-10 xl:pl-14";

function Chevron() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-(--home-accent) transition-transform group-hover:translate-x-1">
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

/**
 * Gold light: a streak across each top corner and a glowing wave along the foot.
 * Pure decoration. Two strips of fixed height, so a tall phone footer stretches
 * neither the streaks nor the wave.
 */
function Backdrop() {
  return (
    <>
      <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[300px] w-full max-md:hidden lg:h-[380px]" viewBox="0 0 1440 380" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ft-streak-l" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#f4b11a" stopOpacity="0.9" />
            <stop offset="1" stopColor="#f4b11a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ft-streak-r" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#f4b11a" stopOpacity="0.75" />
            <stop offset="1" stopColor="#f4b11a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ft-sheen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f4b11a" stopOpacity="0.16" />
            <stop offset="1" stopColor="#f4b11a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 250 L300 0 L420 0 L0 360 Z" fill="url(#ft-sheen)" opacity="0.5" />
        <path d="M0 250 L300 0" stroke="url(#ft-streak-l)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d="M1440 230 L1180 0 L1080 0 L1440 330 Z" fill="url(#ft-sheen)" opacity="0.45" />
        <path d="M1440 230 L1180 0" stroke="url(#ft-streak-r)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>

      <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[110px] w-full lg:h-[190px]" viewBox="0 0 1440 190" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ft-wave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffd36b" stopOpacity="0.95" />
            <stop offset="0.45" stopColor="#f4b11a" stopOpacity="0.35" />
            <stop offset="0.8" stopColor="#f4b11a" stopOpacity="0.8" />
            <stop offset="1" stopColor="#ffd36b" stopOpacity="1" />
          </linearGradient>
          <filter id="ft-glow" x="-10%" y="-50%" width="120%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <path d="M0 100 C 300 50, 560 180, 900 130 S 1280 50, 1440 90 L1440 190 L0 190 Z" fill="#0b0805" />
        <path d="M0 100 C 300 50, 560 180, 900 130 S 1280 50, 1440 90" stroke="url(#ft-wave)" strokeWidth="10" fill="none" filter="url(#ft-glow)" opacity="0.7" />
        <path d="M0 100 C 300 50, 560 180, 900 130 S 1280 50, 1440 90" stroke="url(#ft-wave)" strokeWidth="2.5" fill="none" vectorEffect="non-scaling-stroke" />
        <path d="M0 140 C 360 100, 640 190, 980 160 S 1300 110, 1440 130" stroke="url(#ft-wave)" strokeWidth="1.2" fill="none" opacity="0.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}

/**
 * The home's footer, built to AJ's mockup: the gold-j mark, positioning line and
 * four profiles; Pages and More with gold chevrons; a newsletter sign-up; the
 * copyright, his "Build Smarter. Work Less." sign-off and six gold slashes.
 * It is dark in both themes, like the booking photo above it.
 */
export function SiteFooter() {
  return (
    <footer data-site-footer data-sheet="photo" className={`${sheetClass("photo")} overflow-clip bg-[#060507] px-5 pb-28 pt-14 text-white sm:px-8 lg:px-9 lg:pb-44 lg:pt-28`}>
      <Backdrop />

      <div className="relative mx-auto max-w-[1340px]">
        {/* Phones: brand, then PAGES and MORE side by side, then the sign-up; desktop: four columns. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-0">
          <div className="col-span-2 lg:col-span-1 lg:pr-10">
            <Link href="/" onClick={anchorClick("top")} aria-label="System Built by AJ, back to the top" className={`inline-block rounded-xl ${FOCUS}`}>
              <span className="relative block h-16 w-16 lg:h-24 lg:w-24">
                <Image src="/aj-mark-gold-j.webp" alt="" fill sizes="96px" className="object-contain" />
              </span>
            </Link>
            <p className="mt-4 max-w-[36ch] text-[15px] leading-[1.6] text-white/85 lg:mt-5 lg:text-[16px]">{TAGLINE}</p>
            <ul className="mt-6 flex flex-wrap gap-3 lg:mt-8 lg:gap-4">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 lg:h-14 lg:w-14 border-(--home-accent) text-white transition-colors hover:bg-(--home-accent) hover:text-[#14101f] ${FOCUS}`}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      {s.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.label} aria-label={col.label} className={COLUMN}>
              <p className="text-[16px] font-extrabold uppercase tracking-[0.1em] text-(--home-accent) lg:text-[19px]">{col.label}</p>
              <span aria-hidden="true" className="mt-2 block h-[3px] w-12 rounded-full bg-(--home-accent)" />
              <ul className="mt-5 space-y-3 lg:mt-7 lg:space-y-4">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      data-footer-link
                      className={`group flex max-w-[14rem] items-center justify-between gap-3 rounded text-[15px] text-white/90 lg:gap-4 lg:text-[17px] transition-colors hover:text-(--home-accent) ${FOCUS}`}
                    >
                      {l.label}
                      <Chevron />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className={`col-span-2 lg:col-span-1 ${COLUMN}`}>
            <h2 className="text-[clamp(2rem,2.6vw,2.6rem)] font-black leading-[1.05] tracking-[-0.03em]">
              Let&apos;s Automate
              <br />
              <span className="text-(--home-accent)">Your Business</span>
            </h2>
            <p className="mt-4 max-w-[36ch] text-[16px] leading-[1.55] text-white/80">Get automation tips, project updates and exclusive insights.</p>
            <SubscribeForm />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-(--home-accent)/25 pt-7 md:flex-row md:items-center md:justify-between lg:mt-16 lg:pt-8">
          {/* The page is prerendered, so near New Year the built year and the visitor's can differ; that is not an error. */}
          <p suppressHydrationWarning className="text-[15px] text-white/80">
            © {new Date().getFullYear()} System Built by AJ. All rights reserved.
          </p>
          <div className="flex items-center gap-5 md:gap-10">
            <span aria-hidden="true" className="hidden h-12 w-px bg-white/30 md:block" />
            <p className={`${SCRIPT_CLASS} whitespace-nowrap text-[clamp(1.45rem,2.3vw,2.2rem)] font-bold leading-none text-(--home-accent)`}>Build Smarter. Work Less.</p>
            <span aria-hidden="true" className="h-12 w-px bg-white/30" />
            {/* Padded by the skew's overhang so the last slash stays inside the column. */}
            <span aria-hidden="true" className="flex gap-[7px] pr-2">
              {Array.from({ length: 6 }, (_, i) => (
                <span key={i} className="h-8 w-[5px] -skew-x-[28deg] rounded-[1px] bg-(--home-accent)" />
              ))}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
