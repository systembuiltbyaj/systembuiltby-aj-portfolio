"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useInView } from "framer-motion";
import { sheetClass } from "./sheet";

const EYEBROW = "My 6-step automation process";
const HEADLINE = ["From Manual Operations To", "Connected Business Systems."];
const INTRO = "A structured approach to building, integrating, and launching business systems that actually work.";

const STEPS = [
  {
    word: "DIAGNOSE",
    title: "Audit your current system.",
    body: "Find what's working, what's broken, and where automation can save time and revenue.",
  },
  {
    word: "MAP",
    title: "Design the automation flow.",
    body: "Map the customer journey, triggers, and workflows from lead to sale.",
  },
  {
    word: "DESIGN",
    title: "Build a high-converting system.",
    body: "Create the funnels, automations, and digital assets that turn leads into appointments and customers.",
  },
  {
    word: "BUILD",
    title: "Set it up inside GoHighLevel.",
    body: "Build workflows, pipelines, automations, forms, and integrations that actually work.",
  },
  {
    word: "CONNECT",
    title: "Integrate your business tools.",
    body: "Connect GoHighLevel with n8n, Claude, Zapier, Make, and other tools for a seamless and automated operation.",
  },
  {
    word: "LAUNCH",
    title: "Test, optimize, and scale.",
    body: "Run tests, fix issues, and make sure your system generates consistent leads, appointments, and revenue.",
  },
];

/** How long the yellow line takes to cross all six steps. It moves at a steady pace, so step i lights at i/6 of it. */
const LINE_MS = 2500;

// The line plays only where the steps sit in a row and the visitor accepts motion.
const PLAY_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

function subscribePlay(onChange: () => void) {
  const query = window.matchMedia(PLAY_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * The six-step process, after About me: all six steps on one screen.
 *
 * Desktop: one row of six under a yellow line. The first time the section comes
 * into view the line draws left to right and each step lights as the line
 * reaches its dot; it never replays. Phones and tablets: a vertical timeline.
 *
 * Everything renders lit by default (server render, no script, phones, reduced
 * motion). Only on a desktop that accepts motion does the client "arm" the
 * section, dimming the steps until the line passes, so the copy never depends
 * on the effect. Shrinking the window below desktop disarms it.
 */
export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const motionOk = useSyncExternalStore(subscribePlay, () => window.matchMedia(PLAY_QUERY).matches, () => false);
  // Assume the section is on screen until measured, so nothing dims early. A section
  // already visible when the page loads (deep link, reload mid-page) is left lit:
  // dimming it in front of the visitor and relighting it reads as a glitch.
  const [startedInView, setStartedInView] = useState(true);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const box = sectionRef.current?.getBoundingClientRect();
      setStartedInView(Boolean(box && box.top < window.innerHeight && box.bottom > 0));
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const armed = motionOk && !startedInView;
  const inView = useInView(sectionRef, { once: true, amount: 0.35 });
  const playing = armed && inView;
  // Index of the last step the line has reached while playing; -1 before it starts.
  const [reached, setReached] = useState(-1);

  useEffect(() => {
    if (!playing) return;
    const timers = STEPS.map((_, i) => window.setTimeout(() => setReached((r) => Math.max(r, i)), (i / STEPS.length) * LINE_MS));
    return () => timers.forEach(window.clearTimeout);
  }, [playing]);

  const isLit = (i: number) => !armed || reached >= i;
  const lineFull = !armed || playing;

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-title"
      data-sheet="base"
      className={`${sheetClass("base")} py-20 lg:flex lg:min-h-[100dvh] lg:flex-col lg:justify-center lg:py-24`}
    >
      <div
        data-process-head
        className="mx-auto grid w-full max-w-[1412px] gap-6 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:items-end lg:gap-16 lg:px-9"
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

      <div className="relative mx-auto mt-12 w-full max-w-[1412px] px-5 sm:px-8 lg:mt-16 lg:px-9">
        {/* The desktop line the steps hang from. Decoration: the ordered list already carries the sequence. */}
        <div aria-hidden="true" className="absolute inset-x-5 top-[5px] hidden h-[2px] bg-black/10 sm:inset-x-8 lg:inset-x-9 lg:block dark:bg-white/12">
          <span
            data-process-line
            style={{ transform: `scaleX(${lineFull ? 1 : 0})`, transitionDuration: playing ? `${LINE_MS}ms` : "0ms" }}
            className="absolute inset-0 origin-left bg-(--home-accent) transition-transform ease-linear"
          />
        </div>

        {/* Below desktop the left border is the timeline. */}
        <ol className="ml-[7px] grid gap-y-10 border-l-2 border-black/10 dark:border-white/12 lg:ml-0 lg:grid-cols-6 lg:gap-x-6 lg:border-l-0 xl:gap-x-8">
          {STEPS.map((step, i) => {
            const lit = isLit(i);
            return (
              <li
                key={step.word}
                data-step
                data-state={lit ? "lit" : "dim"}
                className={`relative min-w-0 pl-7 transition-opacity duration-500 lg:pl-0 lg:pt-9 ${lit ? "opacity-100" : "opacity-[0.32]"}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full transition-colors duration-500 lg:left-0 lg:top-0 ${
                    lit ? "bg-(--home-accent)" : "bg-black/25 dark:bg-white/30"
                  }`}
                />
                {/* The list is ordered, so the number is decoration for sighted readers. */}
                <span data-step-num aria-hidden="true" className="block text-[15px] font-black tracking-[-0.02em] text-(--home-accent)">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  data-step-word
                  className="mt-1.5 whitespace-nowrap text-[clamp(2rem,9vw,2.75rem)] font-black leading-[1] tracking-[-0.05em] text-[#14101f] dark:text-white lg:text-[min(2.2vw,2rem)]"
                >
                  {step.word}
                  <span className="text-(--home-accent)">.</span>
                </h3>
                <p data-step-title className="mt-3 text-[1.05rem] font-extrabold leading-[1.25] tracking-[-0.02em] text-[#14101f] dark:text-white lg:text-[clamp(0.95rem,1.05vw,1.1rem)]">
                  {step.title}
                </p>
                <p data-step-body className="mt-2 max-w-[40ch] text-[0.92rem] leading-[1.55] text-black/60 dark:text-white/60 lg:text-[clamp(0.82rem,0.9vw,0.95rem)]">
                  {step.body}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
