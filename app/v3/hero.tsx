"use client";

import Image from "next/image";
import Link from "next/link";
import { HERO, SCRIPT_CLASS, ToolsMarquee, heroSocials, heroStats } from "@/app/v2/v2-sections";
import { anchorClick } from "./home-nav";

// The two ribbons across the hero's foot. Keywords, not sentences: what the work is and what it runs on.
const BASE_WORDS = ["SYSTEMS", "AUTOMATION", "FUNNELS", "WEBSITES", "n8n", "CLAUDE", "TRIGGER.DEV", "ZAPIER"];
const ACCENT_WORDS = ["AI AUTOMATION", "BUSINESS SYSTEMS", "GOHIGHLEVEL", "WORKFLOW AUTOMATION"];

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian";

/** Violet in dark mode; light mode has no violet, so numbers and the surname fall back to ink. */
const GRADIENT_TEXT = "dark:bg-gradient-to-b dark:from-[#c4a5ff] dark:to-persian dark:bg-clip-text dark:text-transparent";

/**
 * One marquee ribbon. The track holds three identical runs and the shared
 * `marquee` keyframe slides it by exactly a third, so the loop has no seam.
 * Each run repeats the words until it is wider than any screen. Decorative:
 * hidden from assistive tech, and the global reduced-motion rule stops it.
 */
function Ribbon({ kind, words, className }: { kind: "base" | "accent"; words: string[]; className: string }) {
  const run = [...words, ...words, ...words];
  const accent = kind === "accent";
  return (
    <div
      data-ribbon={kind}
      aria-hidden="true"
      className={`absolute left-[-6%] top-1/2 flex h-[44px] w-[112%] -translate-y-1/2 items-center overflow-hidden md:h-[56px] ${
        accent
          ? "bg-yellow text-[#14101f] shadow-[0_14px_44px_-14px_rgba(0,0,0,0.55)] dark:bg-persian dark:text-white"
          : "border-y border-white/10 bg-[#14101f] text-white/90 dark:bg-[#0d0a18]"
      } ${className}`}
    >
      {/* Animation set inline: the site's `.marquee-scroll` class is unlayered CSS, so
          utilities cannot change its direction or speed. The two ribbons run opposite ways. */}
      <div
        data-ribbon-track
        className="flex w-max items-center"
        style={{ animation: `marquee ${accent ? "38s" : "46s"} linear infinite ${accent ? "reverse" : "normal"}` }}
      >
        {[0, 1, 2].map((copy) =>
          run.map((word, i) => (
            <span key={`${copy}-${i}`} className="flex shrink-0 items-center whitespace-nowrap text-[clamp(0.95rem,1.75vw,1.6rem)] font-black tracking-[-0.03em]">
              <span className="px-[0.7em]">{word}</span>
              <span className={accent ? "text-[#14101f]/45 dark:text-white/55" : "text-yellow dark:text-persian-light"}>✦</span>
            </span>
          )),
        )}
      </div>
    </div>
  );
}

/**
 * Hero of the scrolling home. Same words as the rail home's hero (`HERO`,
 * `heroStats`, `heroSocials`), staged differently: a two-tone name, the portrait
 * on a glowing disc, the proof column down the right, and two ribbons crossing
 * the foot. Dark mode is violet throughout; light mode is the gold version.
 */
export function Hero() {
  return (
    <section data-hero className="relative isolate min-h-[100dvh] overflow-hidden lg:h-[100dvh] lg:min-h-[820px]">
      {/* ---- backdrop: washes of colour and two arcs of light at the edges ---- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-12%] top-[-22%] h-[62%] w-[52%] rounded-full bg-yellow/25 blur-[130px] dark:bg-persian/30" />
        <div className="absolute bottom-[6%] left-[-18%] h-[46%] w-[40%] rounded-full bg-yellow/20 blur-[130px] dark:bg-persian/[0.22]" />
        <div className="absolute left-[-1075px] top-[-8%] h-[1100px] w-[1100px] rounded-full border border-yellow/60 shadow-[0_0_44px_rgba(246,203,31,0.3)] dark:border-persian-light/70 dark:shadow-[0_0_50px_rgba(124,58,237,0.5),inset_0_0_50px_rgba(124,58,237,0.22)]" />
        <div className="absolute right-[-1050px] top-[18%] h-[1100px] w-[1100px] rounded-full border border-yellow/60 shadow-[0_0_44px_rgba(246,203,31,0.3)] dark:border-persian-light/70 dark:shadow-[0_0_50px_rgba(124,58,237,0.5),inset_0_0_50px_rgba(124,58,237,0.22)]" />
      </div>

      {/* ---- wordmark and portrait: placed against the same max width as the copy ---- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto max-w-[1500px]">
        <span className="absolute left-[4%] top-[92px] select-none text-[clamp(5rem,17.5vw,16.5rem)] font-black leading-none tracking-[-0.055em] text-black/[0.05] dark:text-persian/[0.13] lg:left-[15%] lg:top-[9%]">
          PORTFOLIO
        </span>

        {/* The whole cut-out is shown (contain, not cover): cropping it left hard vertical
            edges where the shoulders met the box, which the disc behind made obvious.
            Only from `xl`: between `lg` and `xl` the two columns leave it no room and
            it would sit on top of the copy. */}
        <div className="absolute bottom-0 left-[43%] hidden h-[85%] w-[43%] xl:block min-[1400px]:left-[39%]">
          <div
            data-hero-disc
            className="absolute bottom-[5%] left-1/2 aspect-square w-[82%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_32%_26%,#fde68a_0%,#f6cb1f_55%,#d4a800_100%)] shadow-[0_0_90px_10px_rgba(246,203,31,0.38)] dark:bg-[radial-gradient(circle_at_32%_26%,#8b5cf6_0%,#5e17eb_50%,#3a0d9c_100%)] dark:shadow-[0_0_120px_16px_rgba(94,23,235,0.55)]"
          />
          <Image src="/aj-hero-cutout.webp" alt="" fill priority sizes="(max-width: 1536px) 43vw, 650px" className="object-contain object-bottom" />
        </div>
      </div>

      {/* ---- copy ---- */}
      <div className="relative z-10 mx-auto h-full max-w-[1500px] px-5 pb-[180px] pt-24 sm:px-8 lg:px-9 lg:pb-[150px] lg:pt-[84px]">
        <div className="grid h-full content-start gap-9 lg:grid-cols-[1.22fr_0.78fr] lg:content-center lg:gap-10">
          <div className="flex min-w-0 flex-col">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-black/15 bg-black/[0.04] px-3.5 py-1.5 text-[12.5px] font-semibold text-black/70 backdrop-blur-sm dark:border-white/20 dark:bg-white/[0.05] dark:text-white/85">
              <span className="h-1.5 w-1.5 rounded-full bg-yellow dark:bg-persian-light" />
              {HERO.availability}
            </span>

            <p className={`${SCRIPT_CLASS} mt-5 text-[clamp(1.8rem,4vw,3.4rem)] leading-none text-black/70 dark:text-white/85`}>
              {HERO.hello}
            </p>
            <h1 className="mt-1.5 text-[clamp(2.7rem,min(8vw,13vh),6.8rem)] font-black leading-[0.92] tracking-[-0.05em] text-[#14101f] dark:text-white">
              {HERO.firstName} <span className={GRADIENT_TEXT}>{HERO.lastName}</span>
            </h1>
            <p className="mt-4 w-fit rounded-md border border-yellow bg-yellow/25 px-3 py-1.5 text-[clamp(0.8rem,1.5vw,1.15rem)] font-bold uppercase tracking-[0.12em] text-[#14101f] dark:border-persian-light/90 dark:bg-persian/[0.14] dark:text-white">
              {HERO.role}
            </p>

            <p className="mt-5 max-w-[50ch] text-[clamp(1rem,1.3vw,1.3rem)] leading-relaxed text-black/60 dark:text-white/70">
              {HERO.pitch}
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                href="/consult"
                className={`cta-primary inline-flex h-[3.4rem] items-center gap-2 rounded-full bg-yellow px-8 text-[15.5px] font-bold text-[#14101f] dark:bg-persian dark:text-white ${FOCUS}`}
              >
                {HERO.book}
              </Link>
              <a
                href="#work"
                onClick={anchorClick("work")}
                className={`cta-lift inline-flex h-[3.4rem] items-center rounded-full border border-black/20 bg-black/[0.03] px-8 text-[15.5px] font-bold text-[#14101f] hover:bg-black/[0.07] dark:border-white/30 dark:bg-black/30 dark:text-white dark:hover:bg-white/[0.09] ${FOCUS}`}
              >
                {HERO.seeWork}
              </a>
            </div>

            <ToolsMarquee className="mt-7" />
          </div>

          {/* ---- proof column: centred as a stack, pushed to the right edge on desktop ---- */}
          <div className="flex min-w-0 flex-col gap-6 lg:items-end lg:justify-center">
            <div className="flex flex-col gap-6 lg:w-[250px] lg:items-center lg:gap-7">
              <div className="flex flex-row justify-between gap-5 lg:flex-col lg:items-center lg:gap-0">
                {heroStats.map((stat, i) => (
                  <div key={stat.l} data-hero-stat className="lg:text-center">
                    {i > 0 && <span aria-hidden="true" className="mx-auto my-5 hidden h-px w-36 bg-black/15 dark:bg-white/15 lg:block" />}
                    <p className={`text-[clamp(2.1rem,4.6vw,4rem)] font-black leading-none text-[#14101f] underline decoration-yellow decoration-[5px] underline-offset-[10px] dark:no-underline ${GRADIENT_TEXT}`}>
                      {stat.n}
                    </p>
                    <p className="mt-2 text-[clamp(0.68rem,0.95vw,0.9rem)] font-bold uppercase tracking-[0.06em] text-black/60 dark:text-white">
                      {stat.l}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/credentials"
                className={`cta-lift inline-flex h-[3.1rem] w-fit items-center gap-2 rounded-full border border-black/25 bg-white/60 px-6 text-[14.5px] font-bold text-[#14101f] dark:border-white/35 dark:bg-black/30 dark:text-white ${FOCUS}`}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm-3 11.5 3 1.8 3-1.8V22l-3-1.8L9 22z" />
                </svg>
                {HERO.credentials}
              </Link>

              <div className="flex flex-wrap gap-2.5">
                {heroSocials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className={`flex h-12 w-12 items-center justify-center rounded-full border border-black/20 bg-white/60 text-black/60 transition-colors hover:border-yellow hover:text-[#14101f] dark:border-white/30 dark:bg-black/30 dark:text-white/85 dark:hover:border-persian-light dark:hover:text-white ${FOCUS}`}
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{social.icon}</svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---- foot: two ribbons crossing, over a fade that ends the hero on the page colour ---- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[150px]">
        <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-[#f2f2f0] via-[#f2f2f0]/85 to-transparent dark:from-[#08060e] dark:via-[#08060e]/85" />
        <Ribbon kind="base" words={BASE_WORDS} className="rotate-[5deg] md:rotate-[3deg]" />
        <Ribbon kind="accent" words={ACCENT_WORDS} className="-rotate-[5deg] md:-rotate-[3deg]" />
      </div>
    </section>
  );
}
