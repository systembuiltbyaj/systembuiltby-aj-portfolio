"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ScreenLightbox } from "@/app/v2/v2-sections";
import { CtaBand } from "./cta-band";
import { PageHeader } from "./page-header";
import { RESULT_STATS, matchScreens, type ResultScreen, type StatIcon } from "./results-data";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-(--home-accent)";

const STAT_ICONS: Record<StatIcon, React.ReactNode> = {
  bars: <path d="M5 20v-6M10 20V10M15 20V6M20 20V3" />,
  people: <path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14a6.5 6.5 0 0 1 3.5 6" />,
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  layers: <path d="M12 3 2.5 8 12 13l9.5-5zM2.5 12.5 12 17.5l9.5-5M2.5 17 12 22l9.5-5" />,
};

function StatPill({ value, label, icon }: (typeof RESULT_STATS)[number]) {
  return (
    <div data-stat className="flex items-center gap-2.5 rounded-xl border border-black/10 bg-white px-3 py-3 dark:border-white/12 dark:bg-white/[0.03]">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-[#14101f] dark:text-(--home-accent)">
        {STAT_ICONS[icon]}
      </svg>
      <span className="min-w-0">
        <span className="block text-[18px] font-black leading-none tracking-[-0.02em] text-[#14101f] dark:text-white">{value}</span>
        <span className="mt-1 block text-[11px] leading-tight text-black/60 dark:text-white/65">{label}</span>
      </span>
    </div>
  );
}

/**
 * A laptop drawn in CSS, tilted toward the page, with the real Revenue Dashboard
 * on its screen and gold light on its rim, as the mockup shows.
 */
function Laptop() {
  return (
    <div data-dark-surface aria-hidden="true" className="relative mx-auto w-full max-w-[640px] [perspective:1800px]">
      <span className="absolute inset-x-[8%] top-[12%] h-[70%] rounded-full bg-(--home-accent)/30 blur-[70px]" />
      <div className="relative [transform:rotateY(-30deg)_rotateX(12deg)_rotateZ(-3deg)] [transform-style:preserve-3d]">
        <div className="rounded-[18px] border border-white/15 bg-[#0c0a10] p-[2.2%] shadow-[0_0_0_1px_rgb(var(--home-accent-rgb)/0.55),18px_0_50px_-8px_rgb(var(--home-accent-rgb)/0.65),0_40px_80px_-30px_rgba(0,0,0,0.9)]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-black">
            <Image src="/workflow-screens/revenue-dashboard.webp" alt="" fill sizes="(max-width: 1024px) 90vw, 620px" className="object-cover object-left-top" priority />
          </div>
        </div>
        <div className="mx-[-5%] h-[14px] rounded-b-[18px] rounded-t-[3px] bg-gradient-to-b from-[#3a3640] to-[#121016] shadow-[0_18px_30px_-10px_rgba(0,0,0,0.8),0_4px_24px_-6px_rgb(var(--home-accent-rgb)/0.6)]" />
      </div>
    </div>
  );
}

function ResultCard({ s, onOpen }: { s: ResultScreen; onOpen: () => void }) {
  return (
    <button
      type="button"
      data-result-card
      onClick={onOpen}
      aria-label={`View ${s.label} full size`}
      className={`group flex flex-col rounded-2xl border border-black/10 bg-white p-2 text-left transition-all duration-300 hover:-translate-y-[3px] hover:border-(--home-accent) hover:shadow-[0_0_0_1px_var(--home-accent),0_14px_40px_-14px_rgb(var(--home-accent-rgb)/0.6)] dark:border-white/12 dark:bg-[#0e0b15] ${FOCUS}`}
    >
      <span className="relative block aspect-[2.15/1] w-full overflow-hidden rounded-xl bg-black/5 dark:bg-white/5">
        {s.image && (
          <Image
            src={s.image}
            alt=""
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 300px"
            className={`transition-transform duration-500 group-hover:scale-[1.04] object-cover ${s.pos === "center" ? "object-center" : "object-top"}`}
          />
        )}
      </span>
      <span className="flex items-center gap-3 px-1.5 pb-1 pt-3">
        <span className="min-w-0 flex-1">
          <span className="block text-[13.5px] font-bold leading-snug tracking-[-0.01em] text-[#14101f] dark:text-white">{s.label}</span>
          <span className="mt-0.5 block truncate text-[12px] text-black/60 dark:text-white/65">{s.blurb}</span>
        </span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-black/50 text-[#14101f] transition-colors group-hover:border-(--home-accent) group-hover:bg-(--home-accent) dark:border-white/70 dark:text-white dark:group-hover:text-[#14101f]">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </span>
    </button>
  );
}

function BuildRoomTile() {
  return (
    <Link
      href="/live-system"
      data-buildroom-tile
      className={`group relative flex flex-col justify-center gap-5 overflow-hidden rounded-2xl border border-(--home-accent)/70 bg-white p-6 transition-shadow hover:shadow-[0_0_40px_-10px_rgb(var(--home-accent-rgb)/0.7)] dark:bg-[#120d08] dark:shadow-[0_0_34px_-14px_rgb(var(--home-accent-rgb)/0.7)] ${FOCUS}`}
    >
      <span aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-(--home-accent)/20 blur-3xl" />
      <span className="relative flex items-center gap-3">
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-[#14101f] dark:text-(--home-accent)">
          {STAT_ICONS.layers}
        </svg>
        <span className="text-[19px] font-extrabold leading-tight tracking-[-0.01em] text-[#14101f] dark:text-white">
          See More Builds
          <br />
          in <span className="[box-shadow:inset_0_-0.26em_0_var(--home-accent)] dark:text-(--home-accent) dark:[box-shadow:none]">The Build Room.</span>
        </span>
      </span>
      <span className="relative mx-auto inline-flex h-10 items-center gap-2 rounded-full bg-(--home-accent) px-6 text-[14px] font-extrabold text-[#14101f] shadow-[0_8px_24px_-8px_rgb(var(--home-accent-rgb)/0.8)] transition-transform group-hover:-translate-y-0.5">
        Explore All Builds
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}

/** /real-result, built to AJ's mockup: the work behind the funnel, searchable. */
export function ResultsPage() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<ResultScreen | null>(null);
  const shown = useMemo(() => matchScreens(query), [query]);

  return (
    <div className="mx-auto max-w-[1240px]">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <div>
          <PageHeader
            eyebrow="Real results"
            lines={["The Work Behind", "The Funnel."]}
            intro="Dashboards, workflows, lead routers and automations from real client builds. The part customers never see, and the part that gets the results."
          />
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {RESULT_STATS.map((s) => (
              <StatPill key={s.label} {...s} />
            ))}
          </div>
        </div>
        <Laptop />
      </div>

      <div className="mt-12 flex justify-end lg:mt-10">
        <label className="relative w-full sm:w-[320px]">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-black/55 dark:text-white/70">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a result…"
            aria-label="Search results"
            className="h-12 w-full rounded-full border border-black/15 bg-white pl-11 pr-5 text-[14.5px] text-[#14101f] placeholder:text-black/45 focus:border-(--home-accent) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--home-accent)/60 dark:border-white/20 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-white/50"
          />
        </label>
      </div>

      <p aria-live="polite" className="sr-only">
        {query.trim() ? `${shown.length} results` : ""}
      </p>
      {shown.length === 0 && (
        <p className="mt-6 text-center text-[15px] text-black/65 dark:text-white/70">
          No results for &ldquo;{query.trim()}&rdquo;. Try another word, or explore The Build Room.
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5">
        {shown.map((s) => (
          <ResultCard key={s.label} s={s} onOpen={() => setOpen(s)} />
        ))}
        <BuildRoomTile />
      </div>

      <CtaBand
        lines={["From Automations to", "Real Business Results."]}
        text={
          <>
            Want a setup like this for your business?
            <br className="max-md:hidden" /> Let&apos;s build your system.
          </>
        }
      />

      {open && <ScreenLightbox screen={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
