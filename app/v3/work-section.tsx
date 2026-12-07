"use client";

import Image from "next/image";
import Link from "next/link";
import { buildOptions } from "@/app/v2/v2-sections";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-(--home-accent)";

const INTRO =
  "From customer-facing funnels to backend automations and custom apps, I build the systems that make the business run, simple and effective.";
const CHOOSE_NOTE = "Explore real projects, walkthroughs, and the systems behind them.";

const ICONS = {
  funnel: <path d="M3 5h18l-7 8v6l-4 2v-8z" />,
  layers: <path d="M12 3 3 8l9 5 9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5" />,
  code: <path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" />,
};

/* ---- one drawing per card, placed in the empty part of that card's photo ---- */

/** A slash of colour down the right edge, fading out before it reaches the shoulder. */
const SLASH = (
  <span
    aria-hidden="true"
    className="absolute right-[-7%] top-[-6%] h-[64%] w-[27%] -skew-x-[21deg] bg-(--home-accent) [mask-image:linear-gradient(to_bottom,#000_42%,transparent_96%)]"
  />
);

/** A small workflow: people, a decision, then mail and calendar. */
const FLOW = (
  <svg
    aria-hidden="true"
    viewBox="0 0 150 124"
    fill="none"
    stroke="var(--home-accent)"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="absolute right-[4%] top-[6%] w-[28%] drop-shadow-[0_0_10px_rgb(var(--home-accent-rgb)/0.45)]"
  >
    <rect x="50" y="2" width="50" height="34" rx="6" />
    <circle cx="69" cy="14" r="4.2" />
    <path d="M61 27c1-5 4.2-7 8-7s7 2 8 7M80 11.5a3.6 3.6 0 1 1 3 6.4M84 20.5c2.8.8 4.6 3 5.2 6.5" />
    <path d="M75 36v10M75 46l-8 8 8 8 8-8zM67 54H27v24M83 54h40v24" />
    <path d="M23 74l4 4 4-4M119 74l4 4 4-4" />
    <rect x="4" y="82" width="46" height="34" rx="6" />
    <path d="M14 92h26v14H14zM14 93l13 8 13-8" />
    <rect x="100" y="82" width="46" height="34" rx="6" />
    <path d="M111 92h24v15h-24zM111 97h24M116 89v5M130 89v5" />
  </svg>
);

/** A pane of code: the tag mark, then lines of different lengths. */
const CODE_PANE = (
  <span aria-hidden="true" className="absolute left-[7%] top-[7%] block w-[27%] rounded-xl border border-white/15 bg-black/25 p-[3.5%] backdrop-blur-[2px]">
    <svg viewBox="0 0 24 24" fill="none" stroke="var(--home-accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="w-[24%]">
      {ICONS.code}
    </svg>
    <span className="mt-[10%] flex flex-col gap-[6px]">
      {[62, 88, 74, 46, 82, 58].map((width, i) => (
        <span key={i} className={`h-[3px] rounded-full ${i % 3 === 1 ? "bg-white/30" : "bg-(--home-accent)/80"}`} style={{ width: `${width}%`, marginLeft: i % 2 ? "9%" : 0 }} />
      ))}
    </span>
  </span>
);

// The three roles, one per Live System category (matched by id to `buildOptions` for the link).
const BUILDERS = [
  {
    id: "funnels",
    title: ["The Funnel", "Builder"],
    line: "Funnels, websites, and conversion systems.",
    image: "/builders/funnel-builder.webp",
    art: SLASH,
    view: "View Funnels",
    icon: ICONS.funnel,
  },
  {
    id: "automations",
    title: ["The Automation", "Engineer"],
    line: "Workflows, integrations, and business process automation.",
    image: "/builders/automation-engineer.webp",
    art: FLOW,
    view: "View Automations",
    icon: ICONS.layers,
  },
  {
    id: "apps",
    title: ["The App", "Developer"],
    line: "AI apps, internal tools, and custom solutions.",
    image: "/builders/app-developer.webp",
    art: CODE_PANE,
    view: "View Apps",
    icon: ICONS.code,
  },
].map((builder) => ({ ...builder, href: buildOptions.find((option) => option.id === builder.id)?.href ?? "/live-system" }));

/** The builder AJ leads with: its card is lit at rest and its button is the filled one. */
const FEATURED = "automations";

const ARROW = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/**
 * "What I build" on the scrolling home, laid out from AJ's mockup: a three-line
 * heading with its intro, three builder cards (one per Live System category),
 * and a closing bar with a button for each.
 *
 * The Automation card carries the highlight at rest (AJ leads with automation), and
 * its button is the filled one; hovering or focusing another card moves the highlight. The photos are full frames on dark
 * studio backdrops, so each card's drawing sits beside AJ, not behind him.
 */
export function WorkSection() {
  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16">
        <div>
          <p data-work-eyebrow className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.3em] text-[#14101f] dark:text-white">
            <span aria-hidden="true" className="h-3 w-3 shrink-0 bg-(--home-accent)" />
            What I build
            <span aria-hidden="true" className="ml-2 h-px w-24 bg-black/35 dark:bg-white/35" />
          </p>
          <h2 className="mt-5 text-[clamp(2.5rem,5.5vw,5.4rem)] font-black leading-[0.98] tracking-[-0.045em] text-[#14101f] dark:text-white">
            One Operator.
            <br />
            Three Builders.
            <br />
            <span data-work-accent className="text-(--home-accent)">Zero Fluff.</span>
          </h2>
        </div>
        <p data-work-intro className="max-w-[40ch] border-black/25 text-[clamp(1.05rem,1.6vw,1.55rem)] leading-[1.4] text-black/70 dark:border-white/25 dark:text-white/80 lg:border-l lg:pl-14">
          {INTRO}
        </p>
      </div>

      <div className="builders mt-10 grid gap-5 lg:mt-12 lg:grid-cols-3">
        {BUILDERS.map((builder, i) => (
          <Link
            key={builder.id}
            href={builder.href}
            data-builder-card
            // The featured card is lit until the visitor points at another one.
            className={`group relative block aspect-[4/5] overflow-hidden rounded-[22px] border-2 bg-[#0b0b0d] transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-(--home-accent) hover:shadow-[0_0_44px_-12px_rgb(var(--home-accent-rgb)/0.7)] focus-visible:border-(--home-accent) sm:aspect-[16/11] lg:aspect-[465/495] ${FOCUS} ${
              builder.id === FEATURED
                ? "border-(--home-accent) [.builders:hover_&:not(:hover)]:border-white/12"
                : "border-black/15 dark:border-white/12 dark:hover:border-(--home-accent) dark:focus-visible:border-(--home-accent)"
            }`}
          >
            <Image src={builder.image} alt="" fill sizes="(max-width: 1024px) 92vw, 460px" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
            {builder.art}
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 via-[38%] to-transparent" />

            <span className="absolute inset-x-0 bottom-0 block p-[6%]">
              <span data-builder-n className="block text-[clamp(1.7rem,2.7vw,2.6rem)] font-black leading-none text-(--home-accent)">
                {String(i + 1).padStart(2, "0")}
              </span>
              {/* Two set lines, as in the mockup; sized so the longest ("The Automation") fits the card. */}
              <span data-builder-title className="mt-2 block text-[clamp(1.45rem,6.6vw,2.35rem)] font-black uppercase leading-[1.02] tracking-[-0.02em] text-white lg:text-[clamp(1.3rem,2.35vw,2.35rem)]">
                <span className="block whitespace-nowrap">{builder.title[0]}</span>
                <span className="block whitespace-nowrap">{builder.title[1]}</span>
              </span>
              <span data-builder-line className="mt-3 block max-w-[78%] text-[clamp(0.95rem,1.25vw,1.2rem)] leading-[1.35] text-white/85">
                {builder.line}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-[6%] right-[6%] flex h-12 w-12 items-center justify-center rounded-full border-2 border-(--home-accent) text-(--home-accent) transition-colors duration-300 group-hover:bg-(--home-accent) group-hover:text-[#14101f]"
            >
              {ARROW}
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-7 border-t border-black/15 pt-9 dark:border-white/20 xl:flex-row xl:items-center xl:gap-7">
        <p data-work-choose className="shrink-0 text-[clamp(1.6rem,2.25vw,2.2rem)] font-black leading-[1.05] tracking-[-0.03em] text-[#14101f] dark:text-white">
          Choose a builder.
          <br />
          <span data-work-accent-2 className="text-(--home-accent)">See the actual work.</span>
        </p>
        <p data-work-note className="max-w-[30ch] border-black/25 text-[14.5px] leading-[1.55] text-black/65 dark:border-white/25 dark:text-white/75 xl:border-l xl:pl-7">
          {CHOOSE_NOTE}
        </p>
        <div data-work-buttons className="grid gap-2.5 sm:flex sm:flex-wrap xl:ml-auto">
          {BUILDERS.map((builder) => (
            <Link
              key={builder.id}
              href={builder.href}
              className={`inline-flex h-[3.2rem] items-center gap-2.5 rounded-full px-5 text-[14.5px] font-bold max-sm:justify-center transition-[background-color,translate] duration-300 hover:-translate-y-[3px] ${FOCUS} ${
                builder.id === FEATURED
                  ? "bg-(--home-accent) text-[#14101f]"
                  : "border-2 border-black/70 text-[#14101f] hover:bg-black/[0.06] dark:border-white/85 dark:text-white dark:hover:bg-white/[0.08]"
              }`}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {builder.icon}
              </svg>
              {builder.view}
              {ARROW}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
