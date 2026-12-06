"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";

const EYEBROW = "My 6-step automation process";
const HEADLINE = ["From manual operations to", "connected business systems."];
const INTRO = "A structured approach to building, integrating, and launching business systems that actually work.";

const STEPS = [
  {
    word: "DIAGNOSE",
    label: "Diagnose",
    title: "Audit your current system.",
    body: "Find what's working, what's broken, and where automation can save time and revenue.",
  },
  {
    word: "MAP",
    label: "Map",
    title: "Design the automation flow.",
    body: "Map the customer journey, triggers, and workflows from lead to sale.",
  },
  {
    word: "DESIGN",
    label: "Design",
    title: "Build a high-converting system.",
    body: "Create the funnels, automations, and digital assets that turn leads into appointments and customers.",
  },
  {
    word: "BUILD",
    label: "Build",
    title: "Set it up inside GoHighLevel.",
    body: "Build workflows, pipelines, automations, forms, and integrations that actually work.",
  },
  {
    word: "CONNECT",
    label: "Connect",
    title: "Integrate your business tools.",
    body: "Connect GoHighLevel with n8n, Claude, Zapier, Make, and other tools for a seamless and automated operation.",
  },
  {
    word: "LAUNCH",
    label: "Launch",
    title: "Test, optimize, and scale.",
    body: "Run tests, fix issues, and make sure your system generates consistent leads, appointments, and revenue.",
  },
];

const LAST = STEPS.length - 1;

// The section pins only on screens wide enough for a sideways row and only for
// visitors who accept motion. This must stay the same condition as the
// `lg:motion-safe:` classes below: the CSS lays the row out, the script moves it.
const PINNED_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

// A short hold at each end of the pinned travel, so the first and the last
// step rest on screen before the page moves on.
const HOLD_START = 0.03;
const TRAVEL = 0.9;

function subscribePinned(onChange: () => void) {
  const query = window.matchMedia(PINNED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * The six-step process, after About me. On desktop it pins to the screen and
 * scrolling moves the row of steps sideways, about two and a half to a screen;
 * each step's word lights up as the progress line reaches it. Everywhere else
 * (phones, tablets, reduced motion, no script, the server render) it is a plain
 * grid with every step lit, so the copy never depends on the effect.
 *
 * The scroll position is written to a `--p` CSS variable (0 to 1) on the pinned
 * box, not to React state, so the row and the progress line move without a
 * render per frame. Only the count of lit steps is state.
 */
export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const pinned = useSyncExternalStore(subscribePinned, () => window.matchMedia(PINNED_QUERY).matches, () => false);
  const [reached, setReached] = useState(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const travelled = Math.min(1, Math.max(0, (progress - HOLD_START) / TRAVEL));
    pinRef.current?.style.setProperty("--p", travelled.toFixed(4));
    // A step lights when the line is halfway to its label, which is when its word has come into view.
    setReached(Math.round(travelled * LAST));
  });

  const isLit = (i: number) => !pinned || i <= reached;

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-title"
      className="relative border-t border-black/[0.06] dark:border-white/[0.06] lg:motion-safe:h-[400vh]"
    >
      <div
        ref={pinRef}
        data-process-pin
        className="relative overflow-clip py-20 lg:py-28 lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:flex lg:motion-safe:h-[100dvh] lg:motion-safe:flex-col lg:motion-safe:py-0"
      >
        <div
          data-process-head
          className="mx-auto grid w-full max-w-[1412px] gap-6 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:items-end lg:gap-16 lg:px-9 lg:motion-safe:max-w-none lg:motion-safe:pt-[calc(72px+3vh)]"
        >
          <div>
            <p data-process-eyebrow className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.3em] text-[#14101f] dark:text-white">
              <span aria-hidden="true" className="h-3 w-3 shrink-0 bg-(--home-accent)" />
              {EYEBROW}
            </p>
            <h2
              id="process-title"
              className="mt-4 text-[clamp(1.9rem,7.4vw,3rem)] font-black leading-[1] tracking-[-0.045em] text-[#14101f] dark:text-white lg:text-[min(3.3vw,6.4vh)]"
            >
              {HEADLINE[0]}
              <br />
              <span data-process-accent className="text-(--home-accent)">{HEADLINE[1]}</span>
            </h2>
          </div>
          <p data-process-intro className="text-[clamp(0.95rem,1.1vw,1.1rem)] leading-[1.55] text-black/65 dark:text-white/70">
            {INTRO}
          </p>
        </div>

        {/* The window the row slides behind. It is a size container, so the row can be measured in `cqw`. */}
        <div data-process-view className="mt-10 [container-type:inline-size] lg:motion-safe:mt-[2.5vh] lg:motion-safe:min-h-0 lg:motion-safe:flex-1">
          <ol
            data-process-track
            className="mx-auto grid max-w-[1412px] gap-x-10 px-5 sm:px-8 md:grid-cols-2 lg:px-9 lg:motion-reduce:grid-cols-3 lg:motion-safe:mx-0 lg:motion-safe:flex lg:motion-safe:h-full lg:motion-safe:w-max lg:motion-safe:max-w-none lg:motion-safe:gap-0 lg:motion-safe:px-0 lg:motion-safe:will-change-transform lg:motion-safe:[transform:translate3d(calc(var(--p,0)_*_(100cqw_-_100%)),0,0)]"
          >
            {STEPS.map((step, i) => {
              const lit = isLit(i);
              return (
                <li
                  key={step.word}
                  data-step
                  data-state={lit ? "lit" : "dim"}
                  className="border-t border-black/10 py-8 dark:border-white/10 lg:motion-safe:flex lg:motion-safe:w-[40cqw] lg:motion-safe:flex-col lg:motion-safe:border-l lg:motion-safe:border-t-0 lg:motion-safe:px-9 lg:motion-safe:py-0 lg:motion-safe:first:border-l-0"
                >
                  <h3
                    data-step-word
                    className={`w-fit text-[clamp(2.5rem,11vw,4rem)] font-black leading-[0.92] tracking-[-0.055em] transition-colors duration-500 lg:motion-safe:my-auto lg:motion-safe:text-[min(6.1cqw,17vh)] ${
                      lit ? "text-[#14101f] dark:text-white" : "text-black/[0.13] dark:text-white/[0.14]"
                    }`}
                  >
                    {step.word}
                    <span data-step-dot className={`transition-opacity duration-500 text-(--home-accent) ${lit ? "opacity-100" : "opacity-40"}`}>.</span>
                  </h3>

                  <div className="mt-5 flex gap-3.5 lg:motion-safe:mt-0 lg:motion-safe:min-h-[8.6em] lg:motion-safe:pb-[2.5vh]">
                    {/* The list is ordered, so the number is decoration for sighted readers. */}
                    <span data-step-num aria-hidden="true" className="text-[clamp(1.35rem,1.9cqw,1.9rem)] font-black leading-[1.05] tracking-[-0.03em] text-(--home-accent)">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p data-step-title className="text-[clamp(1.05rem,1.4cqw,1.4rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#14101f] dark:text-white">
                        {step.title}
                      </p>
                      <p data-step-body className="mt-2 max-w-[40ch] text-[clamp(0.86rem,1cqw,1rem)] leading-[1.5] text-black/60 dark:text-white/60">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Progress line with one label per step. Decoration: the list above already carries the order. */}
        <div aria-hidden="true" className="hidden px-9 pb-6 pt-1 lg:motion-safe:block">
          <div className="relative h-[2px] bg-black/10 dark:bg-white/12">
            <span data-process-fill className="absolute inset-0 origin-left bg-(--home-accent) [transform:scaleX(var(--p,0))]" />
          </div>
          <ul className="mt-3 flex justify-between">
            {STEPS.map((step, i) => (
              <li
                key={step.label}
                data-process-label
                data-state={isLit(i) ? "lit" : "dim"}
                className={`text-[12px] font-bold tracking-[0.02em] transition-colors duration-500 ${
                  isLit(i) ? "text-[#14101f] dark:text-white" : "text-black/35 dark:text-white/35"
                }`}
              >
                {step.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
