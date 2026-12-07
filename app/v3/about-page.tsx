"use client";

import Image from "next/image";
import { useState } from "react";
import { ABOUT, INTRO_VIDEO_ID, aboutStack } from "@/app/v2/v2-sections";
import { ABOUT_STATS, type AboutStatIcon } from "./about-data";
import { CtaBand } from "./cta-band";
import { Gold, PageHeader } from "./page-header";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-(--home-accent)";

const MAIN_PHOTO = { src: "/about/aj-black-blazer.webp", alt: "AJ Bactad in a black blazer" };
const THUMBS = [
  { src: "/about/aj-brown-suit.webp", alt: "AJ Bactad seated in a brown suit" },
  { src: "/about/aj-street.webp", alt: "AJ Bactad on the street in a beige suit" },
  { src: "/about/aj-studio.webp", alt: "AJ Bactad in a black tee at a desk" },
  { src: "/about/aj-mono.webp", alt: "AJ Bactad, black-and-white portrait" },
];

const STAT_ICONS: Record<AboutStatIcon, React.ReactNode> = {
  calendar: <path d="M4 6h16v15H4zM4 10.5h16M8 3v5M16 3v5M8 14.5h.01M12 14.5h.01M16 14.5h.01M8 18h.01M12 18h.01" />,
  layers: <path d="M12 3 2.5 8 12 13l9.5-5zM2.5 12.5 12 17.5l9.5-5M2.5 17 12 22l9.5-5" />,
  award: <path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 13.9 7 22l5-3 5 3-1.5-8.1M10 9l1.5 1.5L14.5 7" />,
  people: <path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14a6.5 6.5 0 0 1 3.5 6" />,
};

// One icon per stack group, in `aboutStack` order.
const STACK_ICONS: React.ReactNode[] = [
  <path key="code" d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
  <path key="server" d="M4 4h16v5H4zM4 9.5h16v5H4zM4 15h16v5H4zM7.5 6.5h.01M7.5 12h.01M7.5 17.5h.01" />,
  <path key="db" d="M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />,
  <path key="chip" d="M7 7h10v10H7zM10 10h4v4h-4zM9.5 3v4M14.5 3v4M9.5 17v4M14.5 17v4M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4" />,
  <path key="gear" d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />,
  <path key="link" d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />,
];

function Photos() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row lg:gap-5">
      <div data-about-photo className="relative mx-auto w-full max-w-[360px] sm:mx-0 sm:w-[66%] sm:max-w-none">
        {/* the gold arc the mockup draws behind the portrait */}
        <span aria-hidden="true" className="absolute -left-4 -top-4 h-[62%] w-[112%] rounded-tl-[220px] border-l-2 border-t-2 border-(--home-accent)/80 shadow-[-6px_-6px_24px_-6px_rgb(var(--home-accent-rgb)/0.6)] lg:-left-5 lg:-top-5" />
        {/* On desktop it fills the column, so it ends level with the last thumbnail. */}
        <div className="relative aspect-[9/17] overflow-hidden rounded-[26px] lg:aspect-auto lg:h-full border-2 border-(--home-accent) shadow-[0_0_44px_-8px_rgb(var(--home-accent-rgb)/0.75)]">
          <Image src={MAIN_PHOTO.src} alt={MAIN_PHOTO.alt} fill priority sizes="(max-width: 640px) 90vw, 340px" className="object-cover object-[50%_20%]" />
        </div>
      </div>
      <ul className="grid grid-cols-4 gap-3 sm:flex sm:flex-1 sm:flex-col sm:justify-between sm:gap-4">
        {THUMBS.map((t) => (
          <li key={t.src} data-about-photo data-about-thumb className="relative aspect-square overflow-hidden rounded-2xl border border-(--home-accent)/60 sm:aspect-auto sm:flex-1">
            <Image src={t.src} alt={t.alt} fill sizes="(max-width: 640px) 22vw, 150px" className="object-cover object-top" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function IntroVideo() {
  const [playing, setPlaying] = useState(false);
  return (
    <div data-dark-surface className={`relative mt-6 overflow-hidden rounded-[22px] border-2 border-(--home-accent) bg-black shadow-[0_0_44px_-12px_rgb(var(--home-accent-rgb)/0.7)] ${playing ? "aspect-video" : "aspect-video sm:aspect-[2.5/1]"}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${INTRO_VIDEO_ID}?autoplay=1&rel=0`}
          title="AJ Bactad, introduction"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <>
          <Image src={`https://i.ytimg.com/vi/${INTRO_VIDEO_ID}/maxresdefault.jpg`} alt="" fill unoptimized sizes="(max-width: 1024px) 92vw, 720px" className="object-cover" />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/10" />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Play AJ's introduction"
            className={`group absolute inset-0 flex items-center justify-center ${FOCUS}`}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] sm:h-16 sm:w-16 border-(--home-accent) bg-black/45 text-(--home-accent) backdrop-blur-sm transition-transform group-hover:scale-110">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-1">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
          <div className="pointer-events-none absolute bottom-3 left-4 flex items-stretch gap-4 sm:bottom-6 sm:left-7">
            <span aria-hidden="true" className="w-[4px] rounded-full bg-(--home-accent)" />
            <span>
              <span className="block text-[15px] font-extrabold text-white sm:text-[21px]">Watch My Intro</span>
              <span className="mt-1 hidden text-[14px] text-white/85 sm:block">90 seconds on how I work and why the builds keep running.</span>
            </span>
          </div>
        </>
      )}
    </div>
  );
}

function TechStack() {
  const [copied, setCopied] = useState(false);
  const copyStack = async () => {
    const text = aboutStack.map((s) => `${s.group}: ${s.tools.join(", ")}`).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard can be blocked (insecure context, permissions); the list stays readable on the page
    }
  };

  return (
    <section aria-labelledby="stack-title" className="mt-20 lg:mt-24">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h2 id="stack-title" className="relative pb-3 text-[clamp(1.7rem,2.6vw,2.4rem)] font-black uppercase leading-none tracking-[-0.02em] text-[#14101f] dark:text-white">
            Technical <Gold>Stack</Gold>
            <span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] w-24 rounded-full bg-(--home-accent)" />
          </h2>
          <span aria-hidden="true" className="mb-3 hidden h-[2px] w-20 rounded-full bg-(--home-accent) sm:block" />
        </div>
        <button
          type="button"
          data-copy-stack
          onClick={copyStack}
          className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-black/15 px-4 text-[13.5px] font-bold text-[#14101f] transition-colors hover:border-(--home-accent) dark:border-white/20 dark:text-white ${FOCUS}`}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {copied ? <path d="M20 6 9 17l-5-5" /> : <><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></>}
          </svg>
          <span aria-live="polite">{copied ? "Copied" : "Copy Stack"}</span>
        </button>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {aboutStack.map((s, i) => (
          <div key={s.group} data-stack-card className="flex gap-4 rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#0e0b15] lg:p-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-(--home-accent)/50 bg-(--home-accent) text-[#14101f] dark:bg-(--home-accent)/10 dark:text-(--home-accent)">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {STACK_ICONS[i]}
              </svg>
            </span>
            <span className="min-w-0">
              <span className="block text-[18px] font-extrabold leading-tight tracking-[-0.02em] text-[#14101f] dark:text-white lg:text-[19px]">{s.group}</span>
              <span className="mt-2 block text-[14px] leading-[1.5] text-black/70 dark:text-white/75">{s.tools.join(", ")}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/** /about, built to AJ's mockup: operator first, builder second. */
export function AboutPage() {
  return (
    <div className="mx-auto max-w-[1240px]">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">
        <Photos />
        <div className="min-w-0">
          <PageHeader eyebrow="About me" lines={["Operator first.", <>Builder <Gold>Second.</Gold></>]} accentSecondLine={false} upper />
          <div data-about-story className="mt-5 space-y-4 text-[15.5px] leading-[1.6] text-black/75 dark:text-white/85">
            <p>{ABOUT.story}</p>
            <p>
              {ABOUT.turn} {ABOUT.mindset} {ABOUT.motto}
            </p>
          </div>
          {/* four across only from xl: at 1024–1279 the column is too narrow for "Certifications" */}
          <div className="mt-7 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {ABOUT_STATS.map((s) => (
              <div key={s.l} data-stat className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white px-3.5 py-3.5 dark:border-white/12 dark:bg-white/[0.03]">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-[#14101f] dark:text-(--home-accent)">
                  {STAT_ICONS[s.icon]}
                </svg>
                <span className="min-w-0">
                  <span className="block text-[21px] font-black leading-none text-[#14101f] dark:text-(--home-accent)">{s.n}</span>
                  <span className="mt-1 block text-[11.5px] leading-tight text-black/65 dark:text-white/75">{s.l}</span>
                </span>
              </div>
            ))}
          </div>
          <IntroVideo />
        </div>
      </div>

      <TechStack />

      <CtaBand
        lines={["Let's Build a Smarter,", "More Efficient Business."]}
        text={
          <>
            Want a setup like this for your business?
            <br className="max-md:hidden" /> Let&apos;s build your system.
          </>
        }
      />
    </div>
  );
}
