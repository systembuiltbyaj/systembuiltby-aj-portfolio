"use client";

import Image from "next/image";
import Link from "next/link";
import { SCRIPT_CLASS } from "@/app/v2/v2-sections";
import { sheetClass } from "./sheet";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--home-accent)";

/** AJ's copy for the home's closing section, from his mockup. /contact keeps its own (`CONTACT`). */
const TITLE = "Your business deserves smarter systems.";
const TITLE_ACCENT = "Let's build that automation!";
const PITCH =
  "You've already done the hard part running your business. Now let's turn your daily tasks into a simple, automated flow that saves time, reduces manual work, and helps your business grow on autopilot.";
// What the button leads to: /consult opens with a short discovery form, then the calendar.
const NOTE = "Click here to answer a few quick questions before we book a call.";

/**
 * The home's closing section, laid out from AJ's reference: his corridor photo
 * fills the screen with him on the left, and the invitation sits on the dark
 * right side: headline, one paragraph, one button, signed with his name.
 * The copy is AJ's own for this section; the button reads "Let's Build Now".
 * The signature uses the one approved script face (the hero's "Hello, I'm").
 *
 * The photo is dark in both themes, so the copy here is always light.
 * Below `lg` there is no room beside him, so the photo sits above the copy.
 * The photo is never cropped to fill the screen, so he stays at a natural size.
 */
export function BookSection() {
  return (
    <section
      id="book"
      tabIndex={-1}
      data-sheet="photo"
      className={`${sheetClass("photo")} isolate flex scroll-mt-16 flex-col overflow-clip bg-[#050505] outline-none md:scroll-mt-[72px] lg:min-h-[100dvh] lg:flex-row lg:items-center`}
    >
      <div className="relative w-full lg:absolute lg:inset-0 lg:-z-10">
        {/* Shown whole rather than cropped to cover: covering a wide screen blew AJ up past life size.
            On desktop it stands on the section's floor at a fixed share of its height, and its top edge fades into the dark. */}
        <div className="relative aspect-[1671/941] w-full lg:absolute lg:bottom-0 lg:left-0 lg:h-[86%] lg:w-auto lg:[mask-image:linear-gradient(to_bottom,transparent,#000_16%)]">
          <Image src="/book/corridor.webp" alt="" fill sizes="(min-width: 1024px) 85vw, 100vw" className="object-cover" />
        </div>
        {/* Darkens the right side for the copy, and the foot of the photo on phones where the copy follows it. */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#050505]/60 lg:via-[52%] lg:to-[#050505]/95" />
        {/* A soft top edge, so the section grows out of the page above it. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#f2f2f0] to-transparent opacity-0 dark:from-[#08060e] dark:opacity-100" />
      </div>

      <div className="mx-auto w-full max-w-[1500px] px-5 pb-16 pt-2 sm:px-8 lg:px-9 lg:py-16">
        <div className="lg:ml-auto lg:w-[46%] xl:w-[44%]">
          <h2 className="text-[clamp(2.5rem,10.5vw,4rem)] font-black leading-[0.96] tracking-[-0.045em] text-white lg:text-[clamp(2.3rem,3.5vw,4rem)]">
            {TITLE}
            <br />
            <span data-book-accent className="text-(--home-accent)">{TITLE_ACCENT}</span>
          </h2>

          <p data-book-pitch className="mt-6 max-w-[50ch] text-[clamp(1rem,1.15vw,1.2rem)] leading-[1.55] text-white/85">
            {PITCH}
          </p>

          <Link
            href="/consult"
            className={`mt-8 inline-flex h-[3.7rem] items-center gap-3 rounded-2xl bg-(--home-accent) px-8 text-[17px] font-bold text-[#14101f] shadow-[0_16px_40px_-14px_rgb(var(--home-accent-rgb)/0.8)] transition-transform duration-300 hover:-translate-y-[3px] ${FOCUS}`}
          >
            Let&apos;s Build Now
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>

          <p data-book-note className="mt-5 max-w-[40ch] text-[14.5px] leading-[1.5] text-white/65">{NOTE}</p>

          <div data-book-signature className="relative mt-4 ml-auto mr-[8%] w-fit -rotate-[4deg] max-lg:mr-2">
            <p className={`${SCRIPT_CLASS} text-[clamp(2.4rem,3.4vw,3.6rem)] font-bold leading-none text-white`}>AJ Bactad</p>
            {/* Brush swash under the surname, as in AJ's mockup. */}
            <svg aria-hidden="true" viewBox="0 0 200 18" className="absolute -bottom-3 right-0 h-[0.9rem] w-[62%] text-(--home-accent)" fill="none">
              <path d="M2 14C48 8 120 3 198 4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
