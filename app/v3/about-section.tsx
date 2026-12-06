"use client";

import Image from "next/image";
import { ABOUT, HERO, aboutStats } from "@/app/v2/v2-sections";
import { PrimaryActions } from "./hero";

// "Operator first." / "Builder second.", with the first word of the second sentence picked out in the accent.
const [OPENING, CLOSING] = ABOUT.title.split(". ");
const [ACCENT_WORD, ...CLOSING_REST] = CLOSING.split(" ");

// The home's own line under the motto in the pull quote.
const QUOTE_CLOSER = "Systems that actually run the business.";
const BADGE_ROLE = "AI Automation Specialist";
// Printed down the lanyard, repeated, the way a real one carries its brand.
const STRAP_TEXT = "System Built by AJ";
// Down the yellow block beside the card: a credential the site already states.
const BLOCK_TEXT = "Certified GoHighLevel Admin";

// Bar widths in px for the badge's barcode: a fixed, made-up pattern. Decoration only.
const BARCODE = [3, 1, 2, 1, 4, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 1, 2, 1, 4, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 4, 1, 2, 1, 1, 3];

/**
 * The ID badge: a strap that runs up to the top edge of the section, a clasp,
 * and the card. The whole thing sways from the top of the strap (`.badge-sway`).
 * `strap` is the strap's height; the caller sizes it to reach the section's edge.
 */
function Badge() {
  return (
    <div data-about-sway className="badge-sway relative">
      <div
        data-badge-strap
        aria-hidden="true"
        className="mx-auto flex h-[calc(5rem+72px)] w-[50px] items-center justify-center overflow-hidden bg-(--home-accent) lg:h-[calc(7rem+72px)]"
        // Shaded edges so the strap reads as fabric with some thickness, not a flat bar.
        style={{ backgroundImage: "linear-gradient(90deg, rgb(0 0 0 / 0.16), transparent 20%, transparent 80%, rgb(0 0 0 / 0.16))" }}
      >
        {/* Runs down the strap; repeated so it fills any strap length, and the strap clips the rest. */}
        <span className="whitespace-nowrap text-[10.5px] font-black uppercase tracking-[0.2em] text-[#14101f]/80 [writing-mode:vertical-rl]">
          {Array.from({ length: 4 }, () => `${STRAP_TEXT} ✦ `).join("")}
        </span>
      </div>
      <div aria-hidden="true" className="relative z-10 mx-auto -mt-1.5 h-[34px] w-[70px] rounded-[10px] border-[5px] border-[#b4b7bd] shadow-[inset_0_1px_2px_rgba(0,0,0,0.35),0_2px_4px_rgba(0,0,0,0.25)]" />
      <div aria-hidden="true" className="relative z-10 mx-auto -mt-3 h-[34px] w-[40px] rounded-b-[7px] bg-gradient-to-b from-[#e2e4e8] via-[#c3c6cb] to-[#8e9198] shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />

      <div data-about-badge className="relative -mt-5 overflow-hidden rounded-[26px] bg-white shadow-[0_30px_60px_-24px_rgba(0,0,0,0.55)]">
        <div className="relative aspect-[366/435] bg-[#111]">
          <Image src="/about/aj-id-coat.webp" alt="AJ Bactad in a camel coat" fill sizes="(max-width: 1280px) 280px, 320px" className="object-cover" />
        </div>
        <div className="px-6 pb-6 pt-5">
          <p data-badge-role className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#14101f]/75">{BADGE_ROLE}</p>
          <p className="mt-0.5 flex items-center justify-between gap-3">
            <span data-badge-name className="text-[clamp(1.7rem,8vw,2.15rem)] font-black leading-none tracking-[-0.035em] text-[#14101f]">
              {HERO.firstName} {HERO.lastName}
            </span>
            <span aria-hidden="true" className="text-[1.8rem] font-black italic leading-none tracking-[-0.14em] text-(--home-accent)">{"///"}</span>
          </p>
          <div aria-hidden="true" className="mt-4 flex h-9 items-stretch gap-[2px]">
            {BARCODE.map((width, i) => (
              <span key={i} className="bg-[#14101f]" style={{ width }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * About me on the scrolling home, laid out from AJ's mockup: the ID badge on its
 * lanyard, the story, four stat cards behind a rule, and the home's two calls
 * to action underneath. The story's words are the rail page's (`ABOUT`,
 * `aboutStats`, `HERO.pitch`); only the pull quote's second line is the home's own.
 *
 * It renders inside the home's `#about` band, whose top padding the strap is
 * sized to cross (see the negative margins on the badge column).
 */
export function AboutSection() {
  return (
    <>
      <div className="grid gap-12 xl:grid-cols-[31%_minmax(0,1fr)_auto] xl:items-start xl:gap-0">
        {/* ---- badge: pulled up through the band's top padding so the strap starts at the section's edge ---- */}
        <div className="relative -mt-20 flex justify-center lg:-mt-28 xl:justify-start xl:pl-[22%]">
          {/* Below `xl` the badge is centred, so it is nudged right by half the block's
              overhang: the block and its text then sit fully on screen instead of off its left edge. */}
          <div className="relative w-[min(72vw,280px)] max-xl:translate-x-[36px] xl:w-[min(100%,310px)]">
            {/* The flat block behind the card, as in the mockup. It does not sway. Only its
                left 3/7 shows beside the card, and the card swings a few pixels over that,
                so the text is boxed into a strip a little narrower. */}
            <div data-badge-block className="absolute left-[-30%] top-[calc(5rem+150px)] h-[58%] w-[70%] bg-(--home-accent) lg:top-[calc(7rem+150px)]">
              <p
                data-badge-block-text
                className="absolute inset-y-0 left-0 flex w-[34%] rotate-180 items-center justify-center whitespace-nowrap text-[clamp(11px,3.4vw,14.5px)] font-black uppercase tracking-[0.2em] text-[#14101f] [writing-mode:vertical-rl]"
              >
                {BLOCK_TEXT}
              </p>
            </div>
            <Badge />
          </div>
        </div>

        {/* ---- story ---- */}
        {/* Left padding is the air between the badge and the text; the badge also swings a little toward it. */}
        <div data-about-copy className="min-w-0 xl:pl-14 xl:pr-10">
          <p data-about-eyebrow className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.3em] text-[#14101f] dark:text-white">
            <span aria-hidden="true" className="h-3 w-3 shrink-0 bg-(--home-accent)" />
            About me
            <span aria-hidden="true" className="ml-3 h-px flex-1 bg-black/35 dark:bg-white/30" />
          </p>

          <h2 className="mt-7 text-[clamp(2.1rem,8.6vw,4.2rem)] font-black uppercase leading-[0.98] tracking-[-0.035em] text-[#14101f] dark:text-white xl:whitespace-nowrap xl:text-[clamp(2.4rem,3.85vw,4.3rem)]">
            {OPENING}.
            <br />
            <span data-about-accent className="text-(--home-accent)">{ACCENT_WORD}</span> {CLOSING_REST.join(" ")}
          </h2>

          <p data-about-lead className="mt-7 text-[clamp(1.05rem,1.45vw,1.4rem)] leading-[1.3] text-[#14101f] dark:text-white">
            {HERO.pitch}
          </p>

          <div data-about-story className="mt-6 space-y-5 text-[clamp(0.95rem,1.12vw,1.12rem)] leading-[1.45] text-black/75 dark:text-white/75">
            <p>{ABOUT.story}</p>
            <p>{ABOUT.turn}</p>
          </div>

          <p data-about-quote className="mt-8 border-l-[10px] border-(--home-accent) pl-6 text-[clamp(1.15rem,1.75vw,1.7rem)] font-bold leading-[1.2] tracking-[-0.01em] text-[#14101f] dark:text-white">
            {ABOUT.motto}
            <br />
            {QUOTE_CLOSER}
          </p>
        </div>

        {/* ---- stats: dark cards in both themes, so the yellow numbers always have something to sit on ---- */}
        <div data-about-stats className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 xl:grid-cols-1 xl:gap-6 xl:border-l xl:border-black/30 xl:pl-6 dark:xl:border-white/25">
          {aboutStats.map((stat) => (
            <div
              key={stat.l}
              data-about-stat
              className="rounded-[22px] bg-[#1b1a1f] px-6 py-5 dark:bg-white/[0.07] dark:ring-1 dark:ring-white/10 xl:w-[198px]"
            >
              <p className="text-[clamp(2.1rem,3.4vw,3.2rem)] font-black leading-none tracking-[-0.02em] text-(--home-accent)">{stat.n}</p>
              <p className="mt-2.5 text-[15px] leading-tight text-white/90">{stat.l}</p>
            </div>
          ))}
        </div>
      </div>

      <PrimaryActions className="mt-12 justify-center xl:mt-10" />
    </>
  );
}
