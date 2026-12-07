"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { SHEET_RADIUS, sheetClass } from "./sheet";

const LINES = [
  "The system.",
  "The workflow.",
  "The data.",
  "The integrations.",
  "The bottlenecks.",
  "The outcome.",
];
const OUTRO = "Then I automate what actually needs to work.";

// One stage of scroll per line, plus a last one for the closing sentence.
const STAGES = LINES.length + 1;
const TOTAL = String(LINES.length).padStart(2, "0");

// The section pins only on screens wide enough for it and only for visitors who
// accept motion. This must stay the same condition as the `md:motion-safe:`
// classes below: the CSS makes the room to scroll, the script reads the scroll.
const PINNED_QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

function subscribePinned(onChange: () => void) {
  const query = window.matchMedia(PINNED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

type LineState = "idle" | "lit" | "active";

/**
 * Second band of the scrolling home. On desktop it pins to the screen while the
 * visitor scrolls, and the lines light up one at a time, the current one
 * highlighted in the home's yellow (`--home-accent`); the closing sentence
 * arrives last. Everywhere else (phones,
 * reduced motion, no script, the server render) it is an ordinary block with
 * every line lit, so the copy never depends on the effect.
 */
export function ThinkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinned = useSyncExternalStore(subscribePinned, () => window.matchMedia(PINNED_QUERY).matches, () => false);
  const [scrollStage, setScrollStage] = useState(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setScrollStage(Math.min(STAGES - 1, Math.floor(progress * STAGES)));
  });

  const last = LINES.length - 1;
  const activeLine = pinned ? Math.min(scrollStage, last) : last;
  const outroShown = !pinned || scrollStage > last;
  const stateOf = (i: number): LineState => (i === activeLine ? "active" : i < activeLine || !pinned ? "lit" : "idle");

  return (
    <section id="think" ref={sectionRef} aria-labelledby="think-label" data-sheet="lifted" className={`${sheetClass("lifted")} md:motion-safe:h-[330vh]`}>
      <div data-think-pin className={`relative overflow-hidden ${SHEET_RADIUS} md:motion-safe:sticky md:motion-safe:top-0 md:motion-safe:h-[100dvh]`}>
        {/* Backdrop: tall panels with a wash of the home's yellow from the right, fainter on the dark theme where it would otherwise turn muddy. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            data-think-wash
            className="absolute inset-0 opacity-100 dark:opacity-60"
            style={{ backgroundImage: "radial-gradient(ellipse 70% 95% at 92% 32%, rgb(var(--home-accent-rgb) / 0.34), transparent 72%)" }}
          />
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0,transparent_71px,rgba(20,16,31,0.05)_71px,rgba(20,16,31,0.05)_72px)] dark:bg-[repeating-linear-gradient(90deg,transparent_0,transparent_71px,rgba(255,255,255,0.04)_71px,rgba(255,255,255,0.04)_72px)]" />
          {/* Soft edges, so the band grows out of the page instead of starting on a line. */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#e7e6e2] to-transparent dark:from-[#110d1d]" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#e7e6e2] to-transparent dark:from-[#110d1d]" />
        </div>

        <div className="relative mx-auto flex h-full max-w-[1500px] flex-col justify-center px-5 py-20 sm:px-8 md:pb-0 md:pt-[72px] lg:px-9">
          <h2 id="think-label" className="text-[clamp(1rem,1.5vw,1.35rem)] font-bold tracking-[-0.01em] text-black/55 dark:text-white/60">
            I think about
          </h2>

          <ul className="mt-4 md:mt-5">
            {LINES.map((line, i) => {
              const state = stateOf(i);
              return (
                <li
                  key={line}
                  data-line
                  data-state={state}
                  className={`relative w-fit text-[clamp(2rem,10.5vw,3.2rem)] font-black leading-[1.06] tracking-[-0.045em] transition-colors duration-500 md:text-[min(5.4vw,9.4vh)] ${
                    state === "idle"
                      ? "text-black/[0.13] dark:text-white/[0.14]"
                      : state === "active"
                        ? "text-[#14101f]"
                        : "text-[#14101f] dark:text-white"
                  }`}
                >
                  <span
                    data-think-bar
                    aria-hidden="true"
                    // A full-height highlight, not a half bar: white text over yellow has no
                    // contrast, so the current line is ink on a solid block in both themes.
                    className={`absolute -inset-x-[0.14em] bottom-[0.04em] top-[0.1em] origin-left bg-(--home-accent) transition-transform duration-500 ease-out ${
                      state === "active" ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                  <span className="relative">{line}</span>
                </li>
              );
            })}
          </ul>

          <p
            data-think-outro
            className={`mt-6 max-w-[46ch] text-[clamp(0.95rem,1.25vw,1.2rem)] leading-relaxed text-black/60 transition-opacity duration-500 dark:text-white/65 ${
              outroShown ? "opacity-100" : "opacity-0"
            }`}
          >
            {OUTRO}
          </p>
        </div>

        {/* Outlined counter, bottom right. Decoration: the list already carries the order. */}
        <p
          data-think-counter
          aria-hidden="true"
          className="pointer-events-none absolute bottom-7 right-5 hidden select-none items-end gap-3 sm:right-8 md:bottom-16 md:flex lg:right-9"
        >
          {/* Stroking this font draws the overlaps inside each glyph too. Filling with the
              sheet's colour (lifted) on top of the stroke (paint-order) hides them, and only
              the outer half of the stroke shows, hence the doubled width. Raised clear of the
              next sheet, which rides 3rem up over this section's foot. */}
          <span className="text-[min(21vw,36vh)] font-black leading-[0.8] tracking-[-0.05em] text-[#e7e6e2] [paint-order:stroke_fill] [-webkit-text-stroke:3px_rgba(20,16,31,0.2)] dark:text-[#110d1d] dark:[-webkit-text-stroke:3px_rgba(255,255,255,0.17)]">
            {String(activeLine + 1).padStart(2, "0")}
          </span>
          <span className="pb-1 text-[clamp(1.3rem,2.4vw,2.2rem)] font-black text-black/40 dark:text-white/40">/ {TOTAL}</span>
        </p>
      </div>
    </section>
  );
}
