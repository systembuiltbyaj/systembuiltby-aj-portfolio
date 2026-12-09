"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { SCRIPT_CLASS } from "@/app/v2/v2-sections";

/** AJ's three roles, one photo each (AJ's picks, 2026-12-09). The front photo's title shows in the badge. */
const PHOTOS = [
  { src: "/hero-fan/aj-black-suit.webp", title: "Certified GoHighLevel Admin" },
  { src: "/hero-fan/aj-navy-suit.webp", title: "AI Automation Engineer" },
  { src: "/hero-fan/aj-street-suit.webp", title: "Full-Stack Developer" },
] as const;

type Slot = "front" | "left" | "right";

// Geometry lives in inline styles so one transition covers position, size and tilt together.
const SLOT_STYLE: Record<Slot, CSSProperties> = {
  front: { left: "calc(50% - 95px)", top: 0, width: 190, height: 254, transform: "rotate(0deg)", zIndex: 2 },
  left: { left: 6, top: 40, width: 160, height: 214, transform: "rotate(-11deg)", zIndex: 1 },
  right: { left: "calc(100% - 166px)", top: 40, width: 160, height: 214, transform: "rotate(11deg)", zIndex: 1 },
};

const AUTO_ADVANCE_MS = 3500;
// After a swipe or a tap, the visitor is in charge for a while.
const PAUSE_AFTER_TOUCH_MS = 8000;
// Shorter than this counts as a tap, not a swipe.
const SWIPE_THRESHOLD_PX = 40;

const slotOf = (index: number, front: number): Slot => {
  if (index === front) return "front";
  return index === (front + 1) % PHOTOS.length ? "right" : "left";
};

/**
 * The phone hero's photo fan: three photos of AJ fanned like cards, the front one
 * gold-framed with its role in a badge on top and "Hi, I'm AJ!" underneath. Swipe left
 * for the next photo (the right-hand card comes forward), right for the previous; the
 * dots jump straight to one. It also moves on its own every few seconds, except under
 * reduced motion or while it is hidden (it only shows below `xl`, where the hero has no
 * portrait).
 */
export function HeroFan({ className = "" }: { className?: string }) {
  const [front, setFront] = useState(0);
  const [dragX, setDragX] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | null>(null);
  const pausedUntil = useRef(0);

  const step = (direction: 1 | -1) => setFront((current) => (current + direction + PHOTOS.length) % PHOTOS.length);
  const pause = () => {
    pausedUntil.current = Date.now() + PAUSE_AFTER_TOUCH_MS;
  };

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      const hidden = !rootRef.current || rootRef.current.getClientRects().length === 0;
      if (hidden || document.hidden || reducedMotion.matches || Date.now() < pausedUntil.current) return;
      step(1);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, []);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragStart.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
    pause();
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStart.current !== null) setDragX(event.clientX - dragStart.current);
  };
  const onPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    dragStart.current = null;
    setDragX(null);
    if (Math.abs(distance) > SWIPE_THRESHOLD_PX) step(distance < 0 ? 1 : -1);
    pause();
  };

  return (
    <div ref={rootRef} role="group" aria-roledescription="carousel" aria-label="AJ's roles" className={className}>
      {/* pan-y: vertical swipes still scroll the page; horizontal ones turn the fan. */}
      <div
        data-hero-fan
        className="relative mx-auto h-[290px] w-full max-w-[360px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        {PHOTOS.map((photo, i) => {
          const slot = slotOf(i, front);
          const dragging = slot === "front" && dragX !== null;
          const style: CSSProperties = dragging
            ? { ...SLOT_STYLE.front, transform: `translateX(${dragX}px) rotate(${dragX / 20}deg)` }
            : SLOT_STYLE[slot];
          return (
            <div
              key={photo.src}
              data-fan-slot={slot}
              aria-hidden={slot !== "front"}
              style={style}
              className={`absolute overflow-hidden rounded-2xl border-[3px] bg-[#222] shadow-[0_24px_40px_-16px_rgb(0_0_0/0.9)] ${
                slot === "front" ? "border-(--home-accent)" : "border-[#fbfaf6]"
              } ${dragging ? "" : "transition-[left,top,width,height,transform,border-color] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"}`}
            >
              <Image
                src={photo.src}
                alt={slot === "front" ? `AJ Bactad, ${photo.title}` : ""}
                fill
                sizes="190px"
                draggable={false}
                className="pointer-events-none object-cover object-[50%_12%]"
              />
            </div>
          );
        })}

        {/* No aria-live: the badge changes on its own every few seconds, which would keep
            interrupting a screen reader. The front photo's alt and the dots carry the title. */}
        <p
          className="absolute left-1/2 top-[-15px] z-10 inline-flex -translate-x-1/2 items-center gap-[7px] whitespace-nowrap rounded-full border-2 border-(--home-accent) bg-[#14101f] py-1.5 pl-[9px] pr-[13px] text-[11.5px] font-extrabold tracking-[0.02em] text-white shadow-[0_10px_24px_-8px_rgb(0_0_0/0.8)]"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="var(--home-accent)" d="M12 2l2.6 2.2 3.4-.4.9 3.3 3 1.7-1.3 3.2 1.3 3.2-3 1.7-.9 3.3-3.4-.4L12 22l-2.6-2.2-3.4.4-.9-3.3-3-1.7L3.4 12 2.1 8.8l3-1.7.9-3.3 3.4.4z" />
            <path d="M8 12.2l2.6 2.6L16 9.4" stroke="#14101f" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span data-fan-title>{PHOTOS[front].title}</span>
        </p>

        <span
          aria-hidden="true"
          className={`${SCRIPT_CLASS} absolute bottom-0 left-1/2 z-10 -translate-x-1/2 -rotate-3 whitespace-nowrap rounded-lg bg-(--home-accent) px-[18px] pb-1 pt-0.5 text-[26px] font-bold text-[#14101f]`}
        >
          Hi, I&apos;m AJ!
        </span>
      </div>

      <div className="mt-3.5 flex justify-center gap-1">
        {PHOTOS.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`Show ${photo.title}`}
            aria-current={i === front}
            onClick={() => {
              setFront(i);
              pause();
            }}
            className="flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-(--home-accent)"
          >
            <span
              className={`block h-[7px] rounded-full transition-all duration-300 ${
                i === front ? "w-5 bg-(--home-accent)" : "w-[7px] bg-black/25 dark:bg-white/30"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
