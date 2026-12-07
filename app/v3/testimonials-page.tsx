"use client";

import Image from "next/image";
import { useState } from "react";
import {
  TESTIMONIALS_INTRO, TestimonialLightbox, TestimonialThumb, visibleTestimonials, type VideoTestimonial,
} from "@/app/v2/v2-sections";
import { Gold, PageHeader } from "./page-header";
import { faceOf } from "./testimonials-section";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-(--home-accent)";

type Item = (typeof visibleTestimonials)[number];

function Card({ t, onPlay }: { t: Item; onPlay: (t: VideoTestimonial) => void }) {
  const face = faceOf(t);
  return (
    <article
      data-testimonial
      className="flex flex-col rounded-[22px] border-2 border-(--home-accent)/80 bg-white p-4 shadow-[0_18px_50px_-30px_rgba(20,16,31,0.4)] dark:border-(--home-accent)/70 dark:bg-[#0c0912] dark:shadow-[0_0_40px_-14px_rgb(var(--home-accent-rgb)/0.75)] sm:p-5"
    >
      {t.type === "video" && (
        <button
          type="button"
          onClick={() => onPlay(t)}
          aria-label={`Play ${t.name}'s testimonial`}
          data-dark-surface
          className={`group relative aspect-[2/1] w-full overflow-hidden rounded-2xl bg-black ${FOCUS}`}
        >
          <TestimonialThumb t={t} />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-(--home-accent) text-[#14101f] shadow-[0_8px_26px_-6px_rgb(var(--home-accent-rgb)/0.8)] transition-transform duration-300 group-hover:scale-110">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-1">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </button>
      )}

      <div className="flex flex-1 flex-col px-1.5 pt-5">
        <p data-stars className="flex gap-1 text-(--home-accent)" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5-4.9-4.5 6.6-.8z" />
            </svg>
          ))}
        </p>
        {t.title && (
          <h2 className="mt-3 text-[clamp(1.25rem,1.75vw,1.6rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#14101f] dark:text-white">{t.title}</h2>
        )}
        {t.tag && (
          <span data-tag className="mt-3 w-fit rounded-full border-2 border-(--home-accent) bg-(--home-accent) px-3 py-0.5 text-[13.5px] font-bold text-[#14101f] dark:bg-transparent dark:text-(--home-accent)">
            {t.tag}
          </span>
        )}
        <blockquote className="mt-5 border-l-[3px] border-(--home-accent) pl-4 text-[15px] italic leading-[1.6] text-black/75 dark:text-white/85">
          &ldquo;{t.quote}&rdquo;
        </blockquote>

        <div className="mt-auto pt-6">
          <div className="flex items-center gap-4 border-t border-black/10 pt-4 dark:border-white/12">
            <span data-face className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-(--home-accent)/50">
              <Image src={face.src} alt="" fill sizes="48px" unoptimized={face.external} className="object-cover" />
            </span>
            <span className="min-w-0">
              <span data-name className="block text-[15.5px] font-black uppercase tracking-[0.02em] text-[#14101f] dark:text-white">{t.name}</span>
              <span className="block text-[13.5px] text-black/65 dark:text-white/75">{t.role}</span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

/** /testimonials, built to AJ's mockup: the clients' own words, two to a row. */
export function TestimonialsPage() {
  const [playing, setPlaying] = useState<VideoTestimonial | null>(null);
  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHeader eyebrow="Testimonials" lines={[<>In their <Gold>words</Gold>.</>]} accentSecondLine={false} upper intro={TESTIMONIALS_INTRO} />
      <div className="mt-10 grid max-w-[1160px] gap-6 md:grid-cols-2 lg:mt-12 lg:gap-7">
        {visibleTestimonials.map((t) => (
          <Card key={t.name} t={t} onPlay={setPlaying} />
        ))}
      </div>
      {playing && <TestimonialLightbox t={playing} onClose={() => setPlaying(null)} />}
    </div>
  );
}
