"use client";

import Image from "next/image";
import Link from "next/link";
import { HERO, SCRIPT_CLASS, ToolsMarquee, buildOptions } from "@/app/v2/v2-sections";
import { HERO_STATS } from "./about-data";
import { anchorClick } from "./home-nav";
import { HeroFan } from "./hero-fan";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-(--home-accent)";

/** Yellow text is unreadable on the light theme, so accents in text are ink there. */
const ACCENT_TEXT = "text-[#14101f] dark:text-(--home-accent)";

// One short line under each category in the foot strip, taken from that category's own blurb.
const STRIP_LINES: Record<string, { line: string; icon: React.ReactNode }> = {
  funnels: { line: "Opt-ins, webinars and booking funnels", icon: <path d="M3 5h18l-7 8v6l-4 2v-8z" /> },
  automations: { line: "GHL workflows, n8n, APIs and AI", icon: <path d="M12 3 3 8l9 5 9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5" /> },
  apps: { line: "My own AI apps under AJ Automate", icon: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /> },
};

const CALENDAR = (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 6h16v15H4zM4 10.5h16M8 3v5M16 3v5" />
  </svg>
);

/**
 * The home's pair of calls to action: book a consultation (the one filled, loud
 * button) and see the work. The hero and the About section both end on it.
 */
export function PrimaryActions({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      <Link
        href="/consult"
        className={`inline-flex h-[3.5rem] items-center gap-3 rounded-full bg-(--home-accent) px-7 text-[15.5px] font-bold text-[#14101f] shadow-[0_14px_36px_-14px_rgb(var(--home-accent-rgb)/0.75)] transition-transform duration-300 hover:-translate-y-[3px] ${FOCUS}`}
      >
        {CALENDAR}
        {HERO.book}
      </Link>
      <a
        href="#work"
        onClick={anchorClick("work")}
        className={`inline-flex h-[3.5rem] items-center gap-3 rounded-full border border-black/30 px-7 text-[15.5px] font-bold text-[#14101f] transition-colors hover:bg-black/[0.06] dark:border-white/45 dark:text-white dark:hover:bg-white/[0.08] ${FOCUS}`}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" />
          <path d="M10 8.3v7.4l6-3.7z" fill="currentColor" stroke="none" />
        </svg>
        {HERO.seeWork}
      </a>
    </div>
  );
}

/**
 * Hero of the scrolling home, laid out from AJ's mockup: his portrait fills the
 * left with a crescent of light behind it, the pitch sits in the middle, the
 * three stats run down the right behind a rule, and a "what I build" strip
 * closes the foot. The accent is `--home-accent` (set on the home's root): the
 * same yellow in both themes, never violet.
 *
 * The words are the rail home's (`HERO`; the stats are `HERO_STATS`, the verified set), so the two heroes cannot
 * say different things.
 */
export function Hero() {
  // overflow-clip, not hidden: a hidden box can still be scrolled by script or by focus, and
  // the arc that hangs below the section would give it somewhere to scroll to.
  // A minimum height, never a fixed one: on short screens the buttons wrap and the copy
  // needs more than a screen, and a fixed height would clip the strip at the foot.
  return (
    <section data-hero className="relative isolate flex min-h-[100dvh] flex-col overflow-clip xl:min-h-[max(100dvh,820px)]">
      {/* ---- backdrop: a soft wash, and one arc of light low on the right ---- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-[-25%] h-[60%] w-[45%] rounded-full bg-(--home-accent)/10 blur-[140px]" />
        <div
          className="absolute bottom-[-1400px] right-[-860px] h-[1600px] w-[1600px] rounded-full border border-(--home-accent)/60"
          style={{ boxShadow: "0 0 46px rgb(var(--home-accent-rgb) / 0.35), inset 0 0 46px rgb(var(--home-accent-rgb) / 0.16)" }}
        />
      </div>

      {/* ---- portrait: only where there is room for it beside the copy ---- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1500px] xl:block">
        {/* Pulled a little past the left edge: the photo's left margin is empty, and the head
            needs clear air before the copy starts. The crescent and glow are offset back
            by the same amount so they stay where they were. */}
        <div data-hero-portrait className="absolute bottom-[104px] left-[-4%] aspect-square w-[min(50%,82dvh)]">
          {/* Crescent: a ring whose left side is lit and whose right side fades out behind the head. */}
          <div
            className="absolute left-[-5%] top-[2%] aspect-square w-[104%] rounded-full"
            style={{
              background: "radial-gradient(closest-side, transparent 81%, rgb(var(--home-accent-rgb) / 0.95) 92%, rgb(var(--home-accent-rgb) / 0) 100%)",
              maskImage: "linear-gradient(100deg, #000 8%, rgb(0 0 0 / 0.55) 34%, transparent 58%)",
              WebkitMaskImage: "linear-gradient(100deg, #000 8%, rgb(0 0 0 / 0.55) 34%, transparent 58%)",
            }}
          />
          {/* The glow pooled behind the shoulder, low on the left. */}
          <div
            className="absolute bottom-[-16%] left-[3%] aspect-square w-[78%] rounded-full"
            style={{ background: "radial-gradient(closest-side, rgb(var(--home-accent-rgb) / 0.92) 0%, rgb(var(--home-accent-rgb) / 0.55) 55%, rgb(var(--home-accent-rgb) / 0) 100%)" }}
          />
          <Image src="/aj-portrait-bw.webp" alt="" fill priority sizes="(max-width: 1536px) 50vw, 750px" className="object-contain" />
          {/* The shirt fades into the page so the strip below starts on a clean ground. */}
          <div className="absolute inset-x-[-20%] bottom-[-22%] h-[46%] bg-gradient-to-t from-[#f2f2f0] from-[46%] to-transparent dark:from-[#08060e]" />
        </div>
      </div>

      {/* ---- copy and stats ---- */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-center px-5 pb-10 pt-24 sm:px-8 lg:px-9 xl:pb-6 xl:pt-[84px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center xl:grid-cols-[41%_1fr_auto] xl:gap-0">
          {/* Holds the portrait's column open on wide screens. */}
          <div aria-hidden="true" className="hidden xl:block" />

          <div className="flex min-w-0 flex-col xl:pr-10">
            <span className="inline-flex w-fit items-center gap-2.5 rounded-full border border-black/15 bg-black/[0.04] px-4 py-2 text-[13px] font-semibold text-black/75 backdrop-blur-sm dark:border-white/25 dark:bg-white/[0.04] dark:text-white/90">
              <span className="h-2 w-2 rounded-full bg-(--home-accent)" />
              {HERO.availability}
            </span>

            <p className={`${SCRIPT_CLASS} mt-6 text-[clamp(1.9rem,3.6vw,3.4rem)] leading-none text-black/75 dark:text-white`}>
              {HERO.hello}
            </p>
            <h1 className="mt-1 text-[clamp(2.7rem,min(6.9vw,12.5vh),6.6rem)] font-black leading-[0.94] tracking-[-0.045em] text-[#14101f] dark:text-white xl:whitespace-nowrap xl:text-[clamp(2.7rem,min(5.9vw,12.5vh),6.2rem)]">
              {HERO.firstName} <span data-hero-surname className={ACCENT_TEXT}>{HERO.lastName}</span>
            </h1>
            <p className="mt-4 text-[clamp(0.8rem,1.6vw,1.15rem)] font-bold uppercase tracking-[0.1em] text-[#14101f] dark:text-white xl:whitespace-nowrap xl:text-[clamp(0.78rem,1.05vw,1.09rem)]">
              {HERO.role}
            </p>
            <span aria-hidden="true" className="mt-3 block h-[3px] w-40 bg-gradient-to-r from-(--home-accent) from-60% to-transparent" />

            <p className="mt-5 max-w-[52ch] text-[clamp(1rem,1.3vw,1.3rem)] leading-relaxed text-black/65 dark:text-white/80">
              {HERO.pitch}
            </p>

            <PrimaryActions className="mt-7" />

            {/* Below xl the portrait has no room, so phones and tablets get the photo fan instead. */}
            <HeroFan className="mt-12 xl:hidden" />

            <ToolsMarquee className="mt-8" />
          </div>

          {/* ---- stats: a column behind a rule on desktop, a row on small screens ---- */}
          <div className="flex flex-row justify-between gap-5 lg:flex-col lg:justify-center lg:gap-0 lg:border-l lg:border-black/15 lg:pl-10 dark:lg:border-white/20">
            {HERO_STATS.map((stat, i) => (
              <div key={stat.l} data-hero-stat className={i > 0 ? "lg:mt-7 lg:border-t lg:border-black/15 lg:pt-7 dark:lg:border-white/20" : ""}>
                <p className={`text-[clamp(2.2rem,4.5vw,4.1rem)] font-black leading-none tracking-[-0.02em] ${ACCENT_TEXT}`}>{stat.n}</p>
                <p className="mt-2 max-w-[11ch] text-[clamp(0.7rem,1.15vw,1.05rem)] font-semibold uppercase leading-[1.25] tracking-[0.04em] text-black/65 dark:text-white">
                  {stat.l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---- foot: what I build ---- */}
      {/* The bottom margin is the next section's overlap: its rounded sheet slides 2rem (3rem from lg) over the hero's foot. */}
      <nav data-hero-strip aria-label="What I build" className="relative z-10 mx-auto mb-8 w-full max-w-[1500px] px-5 pb-10 sm:px-8 lg:mb-12 lg:px-9 xl:h-[104px] xl:pb-0">
        <div className="flex flex-col gap-5 xl:h-full xl:flex-row xl:items-center xl:gap-0">
          <p className="flex shrink-0 items-center gap-4 text-[12px] font-bold uppercase tracking-[0.24em] text-[#14101f] dark:text-white xl:w-[17%]">
            What I build
            <span aria-hidden="true" className="h-px w-14 bg-(--home-accent)" />
          </p>
          <ul className="grid flex-1 gap-4 sm:grid-cols-3 xl:gap-0">
            {buildOptions.map((option, i) => (
              <li key={option.id} className={i > 0 ? "xl:border-l xl:border-black/15 xl:pl-8 dark:xl:border-white/20" : ""}>
                <Link href={option.href} className={`group flex items-center gap-4 rounded-xl ${FOCUS}`}>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-(--home-accent) text-[#14101f] transition-transform duration-300 group-hover:-translate-y-[3px]">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {STRIP_LINES[option.id].icon}
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span data-strip-title className="block text-[clamp(1.05rem,1.45vw,1.45rem)] font-bold leading-tight tracking-[-0.01em] text-[#14101f] dark:text-white">
                      {option.title}
                    </span>
                    <span className="mt-1 block text-[13.5px] leading-snug text-black/60 dark:text-white/70">{STRIP_LINES[option.id].line}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </section>
  );
}
