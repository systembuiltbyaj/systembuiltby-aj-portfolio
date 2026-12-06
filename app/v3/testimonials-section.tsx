"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import {
  TESTIMONIALS_INTRO, TestimonialLightbox, TestimonialThumb, visibleTestimonials, type VideoTestimonial,
} from "@/app/v2/v2-sections";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-(--home-accent)";

// The fan leads with the newest client, so the list runs in reverse of the rail page's.
const ITEMS = [...visibleTestimonials].reverse();
type Item = (typeof ITEMS)[number];
const TOTAL = String(ITEMS.length).padStart(2, "0");

/** The first three sentences of a testimonial: an excerpt, never a rewrite. */
function opening(quote: string) {
  const sentences = quote.match(/[^.!?]+[.!?]+/g) ?? [quote];
  return sentences.slice(0, 3).join("").trim();
}

/** A face for the footer: the text testimonials have an avatar, the video ones use their own still. */
function faceOf(t: Item) {
  if (t.type === "text") return { src: t.avatar, external: false };
  return t.poster ? { src: t.poster, external: false } : { src: `https://i.ytimg.com/vi/${t.videoId}/hqdefault.jpg`, external: true };
}

const TAG_ICONS: Record<string, React.ReactNode> = {
  "Funnel Build": <path d="M3 5h18l-7 8v6l-4 2v-8z" />,
  "CRM Setup": <path d="M12 3 3 8l9 5 9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5" />,
  "Coaching System": <path d="M12 4 2 9l10 5 10-5zM6 11.5V16c1.5 1.6 3.6 2.4 6 2.4s4.5-.8 6-2.4v-4.5M22 9v6" />,
};
const DEFAULT_TAG_ICON = <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5-4.9-4.5 6.6-.8z" />;

// Where a card sits by how far it is behind the front one: shift (in its own widths), scale, and tilt.
const FAN = [
  { x: "0%", scale: 1, tilt: "-1.4deg", z: 30 },
  { x: "102%", scale: 0.63, tilt: "1.1deg", z: 20 },
  { x: "166%", scale: 0.5, tilt: "1.8deg", z: 10 },
];

// The fan needs room; below this the cards are a plain stack. Same breakpoint as the `lg:` classes below.
const FAN_QUERY = "(min-width: 1024px)";
function subscribeFan(onChange: () => void) {
  const query = window.matchMedia(FAN_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const ARROW_RIGHT = <path d="M5 12h14M13 6l6 6-6 6" />;
const ARROW_LEFT = <path d="M19 12H5M11 6l-6 6 6 6" />;

function PagerButton({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  const next = direction === "next";
  return (
    <button
      type="button"
      onClick={onClick}
      {...(next ? { "data-t-next": true } : { "data-t-prev": true })}
      aria-label={next ? "Next testimonial" : "Previous testimonial"}
      className={`flex h-[3.6rem] w-[3.6rem] items-center justify-center rounded-full transition-transform duration-300 hover:scale-105 ${FOCUS} ${
        next ? "bg-(--home-accent) text-[#14101f]" : "border-2 border-black/30 text-[#14101f] dark:border-white/30 dark:text-white"
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {next ? ARROW_RIGHT : ARROW_LEFT}
      </svg>
    </button>
  );
}

/**
 * Testimonials on the scrolling home, laid out from AJ's mockup: heading and pager
 * on the left, the cards fanned out on the right with the front one lit. The
 * pager (or a click on a card behind) brings another to the front; only the front
 * card's video can be played. Below `lg` there is no room for a fan, so the cards
 * are a plain stack and every one is usable.
 *
 * The cards are sized in `em` against a font size set in container units, so the
 * whole fan scales with the space it is given instead of reflowing.
 */
export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState<VideoTestimonial | null>(null);
  const fanned = useSyncExternalStore(subscribeFan, () => window.matchMedia(FAN_QUERY).matches, () => false);
  const step = (delta: number) => setActive((i) => (i + delta + ITEMS.length) % ITEMS.length);

  return (
    <>
      {/* The wedge of colour in the band's bottom-left corner. Positioned against the band itself, which the home marks `relative`. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 hidden h-[200px] w-[460px] bg-gradient-to-tr from-(--home-accent) to-[#c98a06] [clip-path:polygon(0_14%,100%_100%,0_100%)] lg:block"
      />

      <div className="relative grid gap-10 lg:grid-cols-[minmax(0,330px)_minmax(0,1fr)] lg:items-center">
        {/* ---- heading and pager ---- */}
        <div data-t-copy>
          <p data-t-eyebrow className="flex items-center gap-4 text-[13px] font-semibold uppercase tracking-[0.3em] text-black/70 dark:text-white/80">
            Testimonials
            <span aria-hidden="true" className="h-[2px] w-20 bg-(--home-accent)" />
          </p>
          <h2 className="mt-6 text-[clamp(2.6rem,11vw,4.4rem)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-[#14101f] dark:text-white lg:text-[clamp(2.6rem,4.3vw,4.1rem)]">
            In their
            <br />
            <span data-t-accent className="text-(--home-accent)">words.</span>
          </h2>
          <p data-t-sub className="mt-6 max-w-[30ch] text-[clamp(1rem,1.3vw,1.25rem)] leading-[1.45] text-black/65 dark:text-white/75">
            {TESTIMONIALS_INTRO}
          </p>

          <div data-t-pager className="mt-10 hidden items-center gap-7 lg:flex">
            <PagerButton direction="prev" onClick={() => step(-1)} />
            <p data-t-counter aria-live="polite" className="text-[1.05rem] font-semibold text-black/55 dark:text-white/60">
              <span className="font-black text-[#14101f] dark:text-(--home-accent)">{String(active + 1).padStart(2, "0")}</span> / {TOTAL}
            </p>
            <PagerButton direction="next" onClick={() => step(1)} />
          </div>
        </div>

        {/* ---- cards: a fan from `lg`, a stack below ---- */}
        <div className="[container-type:inline-size]">
          <div className="flex flex-col gap-5 lg:relative lg:block lg:h-[68cqw]">
            {ITEMS.map((t, i) => {
              const offset = (i - active + ITEMS.length) % ITEMS.length;
              const fan = FAN[Math.min(offset, FAN.length - 1)];
              const front = offset === 0;
              const face = faceOf(t);
              return (
                <article
                  key={t.name}
                  data-t-card
                  data-active={front}
                  style={{ "--x": fan.x, "--scale": fan.scale, "--tilt": fan.tilt, zIndex: fan.z } as React.CSSProperties}
                  className={`relative origin-left rounded-[1.6em] border-[0.14em] bg-[#161616] p-[1.1em] text-[15px] transition-[transform,border-color,box-shadow,filter] duration-500 ease-out lg:absolute lg:left-0 lg:top-1/2 lg:w-[46cqw] lg:text-[1.68cqw] lg:[transform:translate(var(--x),-50%)_rotate(var(--tilt))_scale(var(--scale))] ${
                    front
                      ? "border-(--home-accent) shadow-[0_0_3.4em_-0.6em_rgb(var(--home-accent-rgb)/0.7)]"
                      : "border-white/10 lg:brightness-[0.82]"
                  }`}
                >
                  {/* A card behind is one big button that brings it forward; its own controls are switched off. */}
                  {fanned && !front && (
                    <button
                      type="button"
                      data-t-bring
                      onClick={() => setActive(i)}
                      aria-label={`Show ${t.name}'s testimonial`}
                      className={`absolute inset-0 z-10 rounded-[1.5em] ${FOCUS}`}
                    />
                  )}
                  <div inert={fanned && !front}>
                    <div className="relative aspect-[16/10.4] overflow-hidden rounded-[1.1em] bg-black">
                      {t.type === "video" && (
                        <>
                          <TestimonialThumb t={t} />
                          <button
                            type="button"
                            onClick={() => setPlaying(t)}
                            aria-label={`Play ${t.name}'s testimonial`}
                            className={`group absolute inset-0 flex items-center justify-center bg-black/15 transition-colors hover:bg-black/0 ${FOCUS}`}
                          >
                            <span className="flex h-[3.6em] w-[3.6em] items-center justify-center rounded-full border-[0.14em] border-white bg-black/45 text-white transition-transform duration-300 group-hover:scale-110">
                              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-[0.2em] h-[1.4em] w-[1.4em]"><path d="M8 5v14l11-7z" /></svg>
                            </span>
                          </button>
                        </>
                      )}
                      {t.tag && (
                        <span data-t-tag className="pointer-events-none absolute left-[0.9em] top-[0.9em] inline-flex items-center gap-[0.5em] rounded-full bg-black/75 px-[0.95em] py-[0.42em] text-[0.82em] font-bold text-(--home-accent)">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-[1.15em] w-[1.15em]">
                            {TAG_ICONS[t.tag] ?? DEFAULT_TAG_ICON}
                          </svg>
                          {t.tag}
                        </span>
                      )}
                    </div>

                    <p className="mt-[1em] flex gap-[0.25em] text-(--home-accent)" aria-label="5 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <svg key={star} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[1.35em] w-[1.35em]">
                          <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5-4.9-4.5 6.6-.8z" />
                        </svg>
                      ))}
                    </p>

                    {t.title && (
                      <h3 data-t-title className="mt-[0.6em] text-[1.7em] font-extrabold leading-[1.15] tracking-[-0.01em] text-white">{t.title}</h3>
                    )}

                    <blockquote className="mt-[1em] flex gap-[0.55em] text-[1.02em] italic leading-[1.5] text-white/85">
                      <span aria-hidden="true" className="text-[2.3em] font-black not-italic leading-[0.85] text-(--home-accent)">&ldquo;</span>
                      <span data-t-quote>&ldquo;{opening(t.quote ?? "")}&rdquo;</span>
                    </blockquote>

                    <div className="mt-[1.2em] flex items-center gap-[0.9em] border-t border-white/12 pt-[1em]">
                      <span className="relative h-[3.2em] w-[3.2em] shrink-0 overflow-hidden rounded-full bg-black">
                        <Image src={face.src} alt="" fill sizes="64px" unoptimized={face.external} className="object-cover" />
                      </span>
                      <span className="min-w-0">
                        <span data-t-name className="block truncate text-[1.05em] font-black uppercase tracking-[0.08em] text-white">{t.name}</span>
                        <span data-t-role className="block truncate text-[0.88em] text-white/65">{t.role}</span>
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-10 flex justify-center lg:mt-2 lg:justify-end">
        <Link
          href="/testimonials"
          className={`inline-flex h-[3.5rem] items-center gap-3 rounded-full bg-(--home-accent) px-8 text-[15.5px] font-bold text-[#14101f] transition-transform duration-300 hover:-translate-y-[3px] ${FOCUS}`}
        >
          All testimonials
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {ARROW_RIGHT}
          </svg>
        </Link>
      </div>

      {playing && <TestimonialLightbox t={playing} onClose={() => setPlaying(null)} />}
    </>
  );
}
