"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AUTOMATION_STACKS, type StackId } from "@/app/v2/build-copy";
import { counts, tilesFor, type Tile } from "./build-room-data";
import { filterFromPath, metaFor, pathFor, type Filter, type Kind } from "./build-room-filter";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-gold";

const CHIPS: { kind: Filter["kind"]; label: string }[] = [
  { kind: "all", label: "All" },
  { kind: "funnel", label: "Funnels" },
  { kind: "website", label: "Websites" },
  { kind: "automation", label: "Automations" },
  { kind: "app", label: "Apps" },
];

const BADGE: Record<Kind, string> = { funnel: "Funnel", website: "Website", automation: "Automation", app: "App" };

// What a click does, said on the tile itself, so a mixed wall never surprises.
function hintFor(t: Tile) {
  if (t.kind === "automation") return "Watch ▶";
  if (t.kind === "app") return t.available ? "Open app →" : "Join waitlist →";
  return "Live site ↗";
}

// Walkthrough thumbnails are designed graphics with text, so they are contained; funnel
// mockups sit on their own gradient; site screenshots and app art fill the frame.
const FRAME: Record<Kind, string> = {
  automation: "aspect-video bg-black",
  funnel: "aspect-[16/10]",
  website: "aspect-[16/10] bg-black",
  app: "aspect-video bg-black",
};

const chipClass = (on: boolean) =>
  `inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-bold transition-colors ${FOCUS} ${
    on
      ? "bg-gold text-[#14101f]"
      : "border border-black/15 text-black/70 hover:border-black/40 hover:text-black dark:border-white/15 dark:text-white/75 dark:hover:border-gold/60 dark:hover:text-white"
  }`;

function TileCard({ tile, onPlay }: { tile: Tile; onPlay: (tile: Tile, from: HTMLElement) => void }) {
  const body = (
    <>
      <span className={`relative block overflow-hidden ${FRAME[tile.kind]}`} style={tile.background ? { background: tile.background } : undefined}>
        {tile.image ? (
          <Image
            src={tile.image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className={`transition-transform duration-500 group-hover:scale-[1.03] ${tile.kind === "website" || tile.kind === "app" ? "object-cover object-top" : "object-contain"}`}
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#1b1530] to-black px-6 text-center text-[15px] font-black text-white">
            {tile.title}
          </span>
        )}
        <span className="absolute left-3 top-3 flex gap-1.5">
          <span data-badge className="rounded-full bg-gold px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-[#14101f] shadow-lg">
            {BADGE[tile.kind]}
          </span>
          {tile.kind === "app" && (
            <span className="rounded-full bg-black/70 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-white backdrop-blur">
              {tile.available ? "Live · Free" : "Coming soon"}
            </span>
          )}
        </span>
        <span data-hint className="absolute bottom-3 right-3 rounded-full bg-black/75 px-3 py-1.5 text-[12px] font-bold text-white backdrop-blur transition-colors group-hover:bg-gold group-hover:text-[#14101f]">
          {hintFor(tile)}
        </span>
      </span>
      <span className="block px-4 pb-4 pt-3.5">
        <span className="block text-[15.5px] font-extrabold leading-snug text-[#14101f] dark:text-white">{tile.title}</span>
        <span className="mt-1 line-clamp-2 text-[13.5px] leading-snug text-black/60 dark:text-white/60">{tile.line}</span>
      </span>
    </>
  );

  const className = `group mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border-2 border-black/10 bg-white text-left transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_0_40px_-12px_rgba(244,177,26,0.7)] focus-visible:border-gold dark:border-white/10 dark:bg-[#110d1d] dark:hover:border-gold dark:focus-visible:border-gold ${FOCUS}`;
  const data = { "data-tile": "", "data-kind": tile.kind, "data-stack": tile.stack };

  if (tile.kind === "automation") {
    return (
      <button type="button" {...data} onClick={(e) => onPlay(tile, e.currentTarget)} aria-label={`Watch the ${tile.title} walkthrough`} className={className}>
        {body}
      </button>
    );
  }
  return (
    <a {...data} href={tile.href} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  );
}

/** Outside the component: the page title is the document's, not React state. */
function setTabTitle(title: string) {
  document.title = title;
}

function Player({ tile, onClose }: { tile: Tile; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const src = tile.vimeoId
    ? `https://player.vimeo.com/video/${tile.vimeoId}?autoplay=1`
    : `https://www.youtube.com/embed/${tile.videoId}?autoplay=1&rel=0`;

  return (
    <div onClick={onClose} role="dialog" aria-modal="true" aria-label={`${tile.title} walkthrough`} className="fixed inset-0 z-[120] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8">
      <div onClick={(e) => e.stopPropagation()} className="relative aspect-video w-full max-w-[1100px]">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-12 right-0 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
        <iframe src={src} title={tile.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture" allowFullScreen className="h-full w-full rounded-xl bg-black" />
      </div>
    </div>
  );
}

function AppsBanner() {
  return (
    <div data-apps-banner className="mx-auto mb-10 grid max-w-[1340px] items-center gap-7 overflow-hidden rounded-3xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#110d1d] md:grid-cols-[1.1fr_1fr] md:p-7">
      <span className="relative block aspect-video overflow-hidden rounded-2xl bg-black">
        <Image src="/real-apps/aj-automate-overview.webp" alt="AJ Automate: Learn, Create and Talk with AJ" fill sizes="(max-width: 768px) 100vw, 640px" className="object-cover" />
      </span>
      <div>
        <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-black/55 dark:text-gold">The AJ Automate ecosystem</p>
        <h2 className="mt-3 text-[clamp(1.8rem,3.2vw,2.8rem)] font-black leading-[1] tracking-[-0.04em] text-[#14101f] dark:text-white">
          Three Tools. <span className="underline decoration-gold decoration-[5px] underline-offset-[8px] dark:text-gold dark:no-underline">One Ecosystem.</span>
        </h2>
        <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-black/65 dark:text-white/70">
          A growing suite of AI and automation tools to help you learn new skills, create content faster, and prepare for
          important conversations, built to be practical, simple, and beginner-friendly.
        </p>
      </div>
    </div>
  );
}

/**
 * The Build Room (`/live-system`): every funnel, website, recorded walkthrough and
 * app on one wall, with filter chips. The filter lives in the URL: the server
 * renders `/live-system/funnels` and friends pre-filtered, chip clicks push a new
 * address (so Back steps through filters), and the page reads its filter from
 * the pathname, so there is no second copy of it to fall out of sync.
 */
export function BuildRoom() {
  const pathname = usePathname() ?? "/live-system";
  const filter = filterFromPath(pathname.split("/").filter(Boolean).slice(1));
  const tiles = tilesFor(filter);
  const total = counts();
  const [playing, setPlaying] = useState<Tile | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Chip clicks change the address without a server round trip, so the tab title follows here.
  const tabTitle = `${metaFor(filter).title} | System Built by AJ`;
  useEffect(() => setTabTitle(tabTitle), [tabTitle]);

  // Chips are real links (crawlable, open in a new tab); a plain click swaps the wall in place.
  const choose = (next: Filter): React.MouseEventHandler<HTMLAnchorElement> => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const url = pathFor(next);
    if (url !== window.location.pathname) window.history.pushState(null, "", url);
  };

  const play = useCallback((tile: Tile, from: HTMLElement) => {
    triggerRef.current = from;
    setPlaying(tile);
  }, []);
  const close = useCallback(() => {
    setPlaying(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const countOf = (kind: Filter["kind"]) => (kind === "all" ? total.all : total.byKind[kind]);

  return (
    <div className="mx-auto max-w-[1500px]">
      <header className="mx-auto max-w-[900px] text-center">
        <h1 className="text-[clamp(2.8rem,8vw,6.2rem)] font-black leading-[0.92] tracking-[-0.05em] text-[#14101f] dark:text-white">
          The Build <span className="underline decoration-gold decoration-[6px] underline-offset-[10px] dark:text-gold dark:no-underline">Room.</span>
        </h1>
        <p data-room-counts className="mt-5 text-[clamp(1rem,1.4vw,1.2rem)] text-black/65 dark:text-white/70">
          {total.live} live builds · {total.walkthroughs} walkthroughs · {total.apps} apps. Every one is real.
        </p>
      </header>

      <nav aria-label="Filter the builds" className="mt-8 flex flex-wrap justify-center gap-2">
        {CHIPS.map((c) => {
          const on = filter.kind === c.kind;
          return (
            <a key={c.kind} href={pathFor({ kind: c.kind })} data-chip={c.kind} data-count={countOf(c.kind)} aria-current={on ? "page" : undefined} onClick={choose({ kind: c.kind })} className={chipClass(on)}>
              {c.label}
              <span className={on ? "text-[#14101f]/60" : "text-black/40 dark:text-white/40"}>{countOf(c.kind)}</span>
            </a>
          );
        })}
      </nav>

      {filter.kind === "automation" && (
        <nav aria-label="Automation stacks" className="mt-3 flex flex-wrap justify-center gap-2">
          {AUTOMATION_STACKS.filter((s) => total.byStack[s.id as StackId] > 0).map((s) => {
            const on = filter.stack === s.id;
            return (
              <a
                key={s.id}
                href={pathFor(on ? { kind: "automation" } : { kind: "automation", stack: s.id })}
                data-stack-chip={s.id}
                aria-current={on ? "page" : undefined}
                onClick={choose(on ? { kind: "automation" } : { kind: "automation", stack: s.id })}
                className={`${chipClass(on)} h-9 text-[13px]`}
              >
                {s.label}
                <span className={on ? "text-[#14101f]/60" : "text-black/40 dark:text-white/40"}>{total.byStack[s.id as StackId]}</span>
              </a>
            );
          })}
        </nav>
      )}

      <div className="mt-10">
        {filter.kind === "app" && <AppsBanner />}
        <div data-wall className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
          {tiles.map((t) => (
            <TileCard key={t.id} tile={t} onPlay={play} />
          ))}
        </div>
      </div>

      {playing && <Player tile={playing} onClose={close} />}
    </div>
  );
}
