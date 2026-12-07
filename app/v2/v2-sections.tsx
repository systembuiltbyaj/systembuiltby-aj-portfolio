"use client";

import Image from "next/image";
import Link from "next/link";
import { Children, Fragment, cloneElement, isValidElement, useEffect, useState } from "react";
import { Dancing_Script } from "next/font/google";
import { SECTIONS, isPlainClick, type SectionId } from "./v2-shell";
import { coachingFunnels, premiumWebsites } from "@/app/projects/projects-content";
import {
  clientProjects, ajTutorials, claudeProjects, zapierTutorials, n8nProjects, motionPresentations, mvpApps,
  mvpOverviewVideoId, AJ_AUTOMATE_SIGNUP_URL, type EcosystemApp, type SystemBuild,
} from "@/app/system-builds/system-builds-content";
import { services } from "@/app/services/services-content";
import { testimonials } from "@/components/sections/testimonials";
import { aiStack } from "@/lib/ai-stack";
import { techStack } from "@/components/sections/certificates-explorer";
import { screens } from "@/components/sections/workflow-screens";

// Script face is used for the single "Hello, I'm" line only, matching v1.
const script = Dancing_Script({ subsets: ["latin"], weight: ["600", "700"] });
/** Class for the one approved script line. next/font instances must be created in one module, so it is shared from here. */
export const SCRIPT_CLASS = script.className;

/* ------------------------------------------------------------------ */
/*  Shared                                                             */
/* ------------------------------------------------------------------ */

/** Card surface. One constant so light and dark stay in step everywhere. */
export const CARD =
  "rounded-2xl border border-black/[0.08] bg-white shadow-[0_2px_14px_-6px_rgba(20,16,31,0.16)] dark:border-white/[0.09] dark:bg-[#120e20] dark:shadow-none";

export const MUTED = "text-black/55 dark:text-white/55";
export const FAINT = "text-black/40 dark:text-white/40";

/** Rail pages show one section each, so its title is the h1; the scrolling home asks for h2. */
type HeadingLevel = "h1" | "h2";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="v2-rise text-[11px] font-bold uppercase tracking-[0.2em] text-[#14101f] dark:text-persian-light">
      {/* light mode marks eyebrows with a gold block, the way the print collateral does */}
      <span aria-hidden="true" className="mr-2 inline-block h-2 w-2 bg-yellow align-[1px] dark:hidden" />
      {children}
    </p>
  );
}

/** Each route renders one section, so its title is that page's only h1. */
export function Title({ children, as: Heading = "h1" }: { children: React.ReactNode; as?: HeadingLevel }) {
  return (
    <Heading className="v2-rise mt-2.5 max-w-[20ch] text-[clamp(1.7rem,3.4vw,2.8rem)] font-black uppercase leading-[1.04] tracking-[-0.01em] text-[#14101f] dark:text-white" style={{ animationDelay: "70ms" }}>
      {children}
    </Heading>
  );
}

const ABOUT_TABS: { id: SectionId; label: string }[] = [
  { id: "about", label: "Who I am" },
  { id: "services", label: "Services" },
  { id: "credentials", label: "Credentials" },
  { id: "stack", label: "AI Stack" },
];

/**
 * Services, Credentials and AI Stack live under About in the rail. Each keeps
 * its own URL, so these are real links; a plain click swaps the panel in place.
 * Pages carrying this bar are top-aligned, not centered, so it holds still
 * when switching between tabs of different heights.
 */
function AboutTabs({ active, go }: { active: SectionId; go: (id: SectionId) => void }) {
  return (
    <nav aria-label="About me" className="-mx-1 mb-6 overflow-x-auto px-1 pb-1">
      <div className="inline-flex w-fit gap-1 rounded-full border border-black/10 bg-black/[0.03] p-1 dark:border-white/12 dark:bg-white/[0.04]">
        {ABOUT_TABS.map((t) => {
          const on = t.id === active;
          return (
            <a
              key={t.id}
              href={SECTIONS.find((s) => s.id === t.id)?.href}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                go(t.id);
              }}
              aria-current={on ? "page" : undefined}
              className={`inline-flex h-9 items-center whitespace-nowrap rounded-full px-3 text-[12.5px] font-bold transition-colors sm:px-4 sm:text-[13px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian ${
                on
                  ? "bg-yellow text-[#14101f] dark:bg-persian dark:text-white"
                  : "text-black/55 hover:text-black dark:text-white/55 dark:hover:text-white"
              }`}
            >
              {t.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

/**
 * Sections are one viewport tall, so a long list scrolls inside its own grid
 * rather than behind next/next arrows. Everything is reachable in one place.
 */
function ScrollGrid({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="-mx-1 mt-7 max-h-[calc(100dvh-19rem)] overflow-y-auto overscroll-contain px-1 pb-1">
      <div className={className}>
        {/* Cards arrive in reading order. Cloning rather than wrapping keeps
            each card the grid item, so no layout changes. The delay is capped
            so a 23-item list does not leave the last card waiting a second. */}
        {Children.map(children, (child, i) =>
          isValidElement<{ className?: string; style?: React.CSSProperties }>(child)
            ? cloneElement(child, {
                className: `${child.props.className ?? ""} v2-rise`,
                style: { ...child.props.style, animationDelay: `${110 + Math.min(i, 8) * 45}ms` },
              })
            : child,
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  1 · Home                                                           */
/* ------------------------------------------------------------------ */

const tools = [
  { name: "GoHighLevel", src: "/logos/gohighlevel.png" },
  { name: "n8n", src: "/logos/n8n.svg" },
  { name: "Zapier", src: "/logos/zapier.svg" },
  { name: "Claude", src: "/logos/claude.svg" },
  { name: "OpenAI", src: "/logos/openai.svg" },
  { name: "Trigger.dev", src: "/logos/trigger.svg" },
  { name: "ClickUp", src: "/logos/clickup.svg" },
  { name: "Notion", src: "/logos/notion.svg" },
];

/**
 * Tools strip as a continuous marquee. The track holds the list twice so the
 * loop is seamless, it pauses on hover, and prefers-reduced-motion stops it
 * outright rather than slowing it down.
 */
export function ToolsMarquee({ className = "mt-9 lg:mt-14" }: { className?: string }) {
  const doubled = [...tools, ...tools];
  return (
    <div className={`${className} max-w-[560px] overflow-hidden rounded-2xl border border-black/[0.07] bg-black/[0.02] py-4 backdrop-blur-sm dark:border-white/[0.07] dark:bg-white/[0.03]`}>
      <p className={`mb-3 px-4 text-[11px] font-bold uppercase tracking-[0.16em] ${FAINT}`}>
        Tools I build with
      </p>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#f2f2f0] to-transparent dark:from-[#0d0a18]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#f2f2f0] to-transparent dark:from-[#0d0a18]" />
        <ul className="marquee-scroll flex w-max gap-2.5 motion-reduce:[animation:none]">
          {doubled.map((t, i) => (
            <li
              key={`${t.name}-${i}`}
              aria-hidden={i >= tools.length}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-black/[0.08] bg-white px-3 py-2 dark:border-white/[0.08] dark:bg-white/[0.05]"
            >
              <Image src={t.src} alt="" width={17} height={17} className="h-[17px] w-[17px] object-contain" />
              <span className="whitespace-nowrap text-[13px] font-medium text-black/75 dark:text-white/80">{t.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export const heroStats = [
  { n: "5+", l: "Years experience" },
  { n: "10+", l: "Projects completed" },
  { n: "5+", l: "Happy clients" },
];

const heroSocials = [
  { name: "Facebook", href: "https://www.facebook.com/Ajbactad29/", icon: <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /> },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/ajbactad29/", icon: <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /> },
  { name: "WhatsApp", href: "https://wa.me/639100809837", icon: <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.743-.981z" /> },
  { name: "GitHub", href: "https://github.com/systembuiltbyaj", icon: <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /> },
];

/** The hero's words. The rail home and the scrolling home lay them out differently but must say the same thing. */
export const HERO = {
  availability: "Available for projects",
  hello: "Hello, I'm",
  firstName: "AJ",
  lastName: "BACTAD",
  role: "AI Automation & Business Systems Engineer",
  pitch:
    "I build the systems behind the business. GoHighLevel, n8n, AI, APIs and custom tools, connected so leads get followed up, work gets routed, and your team stops doing it by hand.",
  book: "Book a Free Consultation →",
  seeWork: "See What I've Built",
  credentials: "Certificates & Badges",
};

/** Where a hero button leads. The rail home swaps a panel in `onClick`; the scrolling home just links. */
export type HeroLink = { href: string; onClick?: React.MouseEventHandler<HTMLAnchorElement> };

export function HomeSection({ seeWork, credentials }: { seeWork: HeroLink; credentials: HeroLink }) {
  return (
    <div className="relative mx-auto min-h-full max-w-[1500px]">
      {/* Oversized wordmark, same device as v1. Sits behind everything and is
          hidden from assistive tech — it is texture, not content. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-6 select-none text-[clamp(5rem,19vw,17rem)] font-black leading-none tracking-[-0.055em] text-black/[0.045] dark:text-persian/[0.22]"
      >
        PORTFOLIO
      </span>

      {/* Portrait sits between the two columns like v1. Decorative, and hidden
          below lg where there is no room for it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 top-[13%] hidden w-[34%] -translate-x-[6%] dark:lg:block 2xl:w-[37%] 2xl:-translate-x-[10%]"
      >
        <Image
          src="/aj-hero-cutout.webp"
          alt=""
          fill
          priority
          sizes="600px"
          className="object-cover object-top opacity-95"
        />
      </div>

      <div className="relative grid min-h-full content-start gap-8 lg:h-full lg:grid-cols-[1.22fr_0.78fr] lg:content-center lg:gap-10">
        {/* ---- left: the pitch ---- */}
        <div className="relative z-10 flex min-w-0 flex-col lg:h-full lg:justify-center lg:py-4">
          <span className="inline-flex w-fit shrink-0 items-center gap-2 self-start rounded-full border border-black/10 bg-black/[0.04] px-3.5 py-1.5 text-[12.5px] font-semibold text-black/70 backdrop-blur-sm dark:border-white/12 dark:bg-white/[0.06] dark:text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-yellow" />
            {HERO.availability}
          </span>

          <p className={`${script.className} mt-5 text-[clamp(1.8rem,4vw,3.4rem)] leading-none text-black/70 dark:text-white/80`}>
            {HERO.hello}
          </p>
          <h1 className="mt-1.5 text-[clamp(2.7rem,8vw,6.8rem)] font-black leading-[0.9] tracking-[-0.05em] text-[#14101f] dark:text-white">
            {HERO.firstName} {HERO.lastName}
          </h1>
          <p className="mt-3.5 text-[clamp(0.9rem,1.75vw,1.35rem)] font-bold uppercase tracking-[0.12em] text-[#14101f] dark:text-yellow">
            <span aria-hidden="true" className="mr-3 inline-block h-[0.7em] w-[0.7em] bg-yellow align-[0.02em] dark:hidden" />
            {HERO.role}
          </p>

          <p className={`mt-5 max-w-[50ch] text-[clamp(1rem,1.3vw,1.3rem)] leading-relaxed ${MUTED}`}>
            {HERO.pitch}
          </p>

          <div className="mt-7 flex flex-wrap gap-3.5">
            <Link
              href="/consult"
              className="cta-primary inline-flex h-[3.4rem] items-center gap-2 rounded-full bg-yellow px-8 text-[15.5px] font-bold text-[#14101f] dark:bg-persian dark:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian"
            >
              {HERO.book}
            </Link>
            <Link
              href={seeWork.href}
              onClick={seeWork.onClick}
              className="cta-lift inline-flex h-[3.4rem] items-center rounded-full border border-black/12 bg-black/[0.03] px-8 text-[15.5px] font-bold text-[#14101f] hover:bg-black/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.09]"
            >
              {HERO.seeWork}
            </Link>
          </div>

          <ToolsMarquee />
        </div>

        {/* ---- right: proof column ---- */}
        <div className="relative z-10 flex min-w-0 flex-col gap-6 lg:h-full lg:items-end lg:justify-center lg:gap-10 lg:pt-14">
          <div className="flex flex-row justify-between gap-5 lg:flex-col lg:items-end lg:gap-8">
            {heroStats.map((st) => (
              <div key={st.l} className="lg:text-right">
                <p className="text-[clamp(2.1rem,5.2vw,4.2rem)] font-black leading-none text-[#14101f] underline decoration-yellow decoration-[5px] underline-offset-[10px] dark:text-yellow dark:no-underline">
                  {st.n}
                </p>
                <p className={`mt-1.5 text-[clamp(0.68rem,0.85vw,0.8rem)] font-medium uppercase tracking-wider ${FAINT}`}>{st.l}</p>
              </div>
            ))}
          </div>

          <Link
            href={credentials.href}
            onClick={credentials.onClick}
            className="cta-lift inline-flex h-[3.1rem] items-center gap-2 rounded-full bg-yellow px-6 text-[14.5px] font-bold text-[#14101f] dark:bg-persian dark:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm-3 11.5 3 1.8 3-1.8V22l-3-1.8L9 22z" />
            </svg>
            {HERO.credentials}
          </Link>

          <div className="flex flex-wrap gap-2.5 lg:justify-end">
            {heroSocials.map((so) => (
              <a
                key={so.name}
                href={so.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={so.name}
                title={so.name}
                className="flex h-[3.1rem] w-[3.1rem] items-center justify-center rounded-xl border border-black/10 bg-white text-black/50 transition-colors hover:border-yellow dark:hover:border-persian/50 hover:text-[#14101f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-white/45 dark:hover:text-white"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{so.icon}</svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  2 · System builds — Funnels | Automations | Apps                   */
/* ------------------------------------------------------------------ */

type BuildTab = "funnels" | "automations" | "apps";
type FunnelTab = "funnels" | "websites";

/**
 * The view comes from the URL (/live-system/<tab>/<sub>), so every level can be
 * linked to directly. Unknown segments fall back to the level above.
 */
export function BuildsSection({ path, onPath }: { path: string[]; onPath: (path: string[]) => void }) {
  const [tab, sub] = path;

  // MVP apps and motion presentations both moved; their old URLs still land on them.
  if (tab === "apps" || (tab === "automations" && sub === "mvp")) {
    return <MvpPanel onBack={() => onPath([])} />;
  }
  const legacyMotion = tab === "funnels" && sub === "motion";
  if (tab === "funnels" && !legacyMotion) {
    return (
      <FunnelsPanel
        view={sub === "websites" ? "websites" : "funnels"}
        onView={(v) => onPath(v === "funnels" ? ["funnels"] : ["funnels", v])}
        onBack={() => onPath([])}
      />
    );
  }
  if (tab === "automations" || legacyMotion) {
    const group = legacyMotion ? "motion" : sub;
    if (group && AUTOMATION_GROUPS.some((g) => g.id === group)) {
      return <AutomationsPanel catId={group} onBack={() => onPath(["automations"])} />;
    }
    return <AutomationsChooser onBack={() => onPath([])} onPick={(id) => onPath(["automations", id])} />;
  }
  return <BuildsChooser onPick={(t: BuildTab) => onPath([t])} />;
}

/* The groups mirror the sections on the v1 /system-builds page, accent
   colours included, so both pages describe the work the same way. Client work
   and the motion case studies lead; AJ's own apps have their own top-level tab. */
export const AUTOMATION_GROUPS: {
  id: string; label: string; accent: string; builds: SystemBuild[]; blurb: string;
}[] = [
  {
    id: "client",
    label: "GHL Project",
    accent: "#f6cb1f",
    builds: clientProjects,
    blurb: "Real client builds — planning and funnel setup through CRM automation, testing and handover. Each one is designed around an actual business process, not a demo.",
  },
  {
    id: "motion",
    label: "Motion Presentations",
    accent: "#8b5cf6",
    builds: motionPresentations,
    blurb: "Short motion case studies of the custom websites. Each one walks through a build screen by screen, the way a visitor would see it.",
  },
  {
    id: "n8n",
    label: "N8N Project",
    accent: "#EA4B71",
    builds: n8nProjects,
    blurb: "n8n experiments for heavier logic — API integrations, data transformation, AI workflows and scalable self-hosted orchestration.",
  },
  {
    id: "ghl",
    label: "GHL Test Project",
    accent: "#5B9DF9",
    builds: ajTutorials,
    blurb: "GoHighLevel walkthroughs covering funnels, workflows, pipelines, calendars, subaccounts and reusable snapshots for service businesses and agencies.",
  },
  {
    id: "zapier",
    label: "Zapier Test Project",
    accent: "#FF8A3D",
    builds: zapierTutorials,
    blurb: "Zapier automations connecting forms, email, Slack, Discord, Sheets and CRMs — multi-step workflows, webhooks, filters, paths and reliable data routing.",
  },
  {
    id: "claude",
    label: "Claude Test Project",
    accent: "#D97757",
    builds: claudeProjects,
    blurb: "Claude-powered builds for research, content systems, documentation, knowledge management and AI-assisted workflows that support real operations.",
  },
];

/** The three ways into the work. Each is a real URL, so the scrolling home links to them directly. */
export const buildOptions: {
  id: BuildTab; href: string; title: string; blurb: string; count: string; art: string; icon: React.ReactNode;
}[] = [
  {
    id: "funnels",
    href: "/live-system/funnels",
    title: "Funnels & Websites",
    blurb: "What the customer clicks through. Opt-ins, webinars and booking funnels built in GoHighLevel, plus custom-coded sites.",
    count: `${coachingFunnels.length + premiumWebsites.length} live builds`,
    art: coachingFunnels.find((f) => f.title === "Self Love Co")?.thumbnail ?? coachingFunnels[0]?.thumbnail ?? "",
    icon: <path d="M3 5h18l-7 8v6l-4 2v-8z" />,
  },
  {
    id: "automations",
    href: "/live-system/automations",
    title: "Automations & Systems",
    blurb: "What runs underneath. GHL workflows, n8n, APIs and AI chasing leads at 2am, recorded end to end with nothing edited out.",
    // Recorded walkthroughs only, so apps still waiting on a video don't inflate it.
    count: `${AUTOMATION_GROUPS.flatMap((g) => g.builds).filter((b) => b.videoId || b.vimeoId).length} walkthroughs`,
    art: "/system-builds/ghl-proposal-walkthrough.webp",
    icon: <path d="M4 5h16v14H4zM10 9l5 3-5 3z" />,
  },
  {
    id: "apps",
    href: "/live-system/apps",
    title: "Apps & Products",
    blurb: "What I ship under my own name. The AJ Automate apps: the Learning Hub is live and free, Creative Studio and Call Assist are coming soon.",
    count: `${mvpApps.length} apps`,
    art: "/real-apps/aj-automate-overview.webp",
    icon: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  },
];

export const BUILDS_INTRO =
  "Start with the funnels and websites customers click through, go behind them to the workflows doing the follow-up, or open the apps I ship myself.";

export function BuildOptionCard({
  option: o, onClick, className = "", style,
}: {
  option: (typeof buildOptions)[number];
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <Link
      href={o.href}
      onClick={onClick}
      style={style}
      className={`group block overflow-hidden text-left transition-all duration-300 hover:-translate-y-[3px] hover:border-yellow dark:hover:border-persian/50 hover:shadow-[0_14px_38px_-16px_rgba(20,16,31,0.22)] dark:hover:shadow-[0_14px_38px_-16px_rgba(94,23,235,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian ${CARD} ${className}`}
    >
      <span className="relative block aspect-[16/8] overflow-hidden bg-black/5 dark:bg-black/40">
        {o.art && <Image src={o.art} alt="" fill sizes="(max-width: 1024px) 92vw, 440px" className="object-cover opacity-85 transition-opacity group-hover:opacity-100" />}
        {/* Heavy at the foot so the title stays readable over art with its own lettering. */}
        <span className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 via-35% to-transparent" />
        <span className="absolute bottom-4 left-4 flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow text-[#14101f] dark:bg-persian dark:text-white">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{o.icon}</svg>
          </span>
          <span className="text-[20px] font-black tracking-[-0.02em] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.95),0_1px_3px_rgba(0,0,0,0.9)]">{o.title}</span>
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-black/65 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
          {o.count}
        </span>
      </span>
      <span className="flex items-center justify-between gap-4 p-5">
        <span className={`text-[13.5px] leading-relaxed ${MUTED}`}>{o.blurb}</span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/12 text-black/50 transition-colors group-hover:bg-yellow group-hover:text-[#14101f] dark:group-hover:bg-persian dark:group-hover:text-white dark:border-white/15 dark:text-white/60">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </span>
      </span>
    </Link>
  );
}

function BuildsChooser({ onPick }: { onPick: (t: BuildTab) => void }) {
  return (
    <div className="mx-auto flex min-h-full max-w-[1340px] flex-col justify-start lg:justify-center">
      <Eyebrow>System builds</Eyebrow>
      <Title>What I build.<br />How it runs.</Title>
      <p className={`mt-3 max-w-[58ch] text-[14.5px] leading-relaxed ${MUTED}`}>{BUILDS_INTRO}</p>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {buildOptions.map((o, i) => (
          <BuildOptionCard
            key={o.id}
            option={o}
            className="v2-rise"
            style={{ animationDelay: `${110 + i * 90}ms` }}
            // A plain click swaps the panel in place; modified clicks open the URL in a new tab.
            onClick={(e) => {
              if (!isPlainClick(e)) return;
              e.preventDefault();
              onPick(o.id);
            }}
          />
        ))}
      </div>
    </div>
  );
}

function BackBar({ onBack, label }: { onBack: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onBack}
      className="mb-4 inline-flex h-11 items-center gap-2 self-start rounded-full border border-black/10 bg-black/[0.03] pl-3 pr-4 text-[13px] font-bold text-[#14101f] transition-colors hover:bg-black/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.09]"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
      {label}
    </button>
  );
}

/** Both tabs render the same card, so each list is mapped onto one shape. */
export type LiveCard = {
  key: string; title: string; subtitle: string; url: string; thumbnail: string;
  badge: string; background?: string; cover: boolean;
};

export const FUNNEL_TABS: {
  id: FunnelTab; label: string; eyebrow: string; title: string; blurb: string; footer: string; cards: LiveCard[];
}[] = [
  {
    id: "funnels",
    label: "GoHighLevel funnels",
    eyebrow: "Funnels",
    title: "Live client funnels.",
    blurb: "Opt-ins, webinars, applications and core offers built in GoHighLevel for real clients. Every one opens live.",
    footer: `All ${coachingFunnels.length} live client funnels`,
    cards: coachingFunnels.map((f) => ({
      key: `${f.title}-${f.subtitle}`,
      title: f.title,
      subtitle: f.subtitle,
      url: f.url,
      thumbnail: f.thumbnail,
      badge: "GoHighLevel build",
      background: `linear-gradient(135deg, ${f.gradientFrom}, ${f.gradientTo})`,
      // Mockup art has its own framing, so it is contained rather than cropped.
      cover: false,
    })),
  },
  {
    id: "websites",
    label: "Custom websites",
    eyebrow: "Websites",
    title: "Custom-coded websites.",
    blurb: "Concept builds, one per industry, coded from scratch for when a brand needs more than a page builder allows.",
    footer: `All ${premiumWebsites.length} custom websites`,
    cards: premiumWebsites.map((w) => ({
      key: w.url,
      title: w.title,
      subtitle: w.subtitle,
      url: w.url,
      thumbnail: w.thumbnail,
      badge: w.industry,
      // Full-bleed hero screenshots, captured at the card's own 16:10.
      cover: true,
    })),
  },
];

function FunnelsPanel({ view, onView, onBack }: { view: FunnelTab; onView: (v: FunnelTab) => void; onBack: () => void }) {
  const active = FUNNEL_TABS.find((t) => t.id === view) ?? FUNNEL_TABS[0];

  return (
    <div className="mx-auto flex min-h-full max-w-[1340px] flex-col justify-start lg:justify-center">
      <BackBar onBack={onBack} label="System builds" />
      <Eyebrow>{active.eyebrow}</Eyebrow>
      <Title>{active.title}</Title>
      <p className={`mt-3 max-w-[58ch] text-[14.5px] leading-relaxed ${MUTED}`}>{active.blurb}</p>

      <div role="tablist" aria-label="Live build type" className="mt-5 inline-flex w-fit gap-1 rounded-full border border-black/10 bg-black/[0.03] p-1 dark:border-white/12 dark:bg-white/[0.04]">
        {FUNNEL_TABS.map((t) => {
          const on = t.id === active.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onView(t.id)}
              className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[12.5px] font-bold transition-colors sm:gap-2 sm:px-4 sm:text-[13px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian ${
                on
                  ? "bg-yellow text-[#14101f] dark:bg-persian dark:text-white"
                  : "text-black/55 hover:text-black dark:text-white/55 dark:hover:text-white"
              }`}
            >
              {t.label}
              <span className={`text-[11px] ${on ? "text-[#14101f]/60 dark:text-white/70" : FAINT}`}>{t.cards.length}</span>
            </button>
          );
        })}
      </div>

      {/* Keyed on the tab so the cards replay their entrance when it switches. */}
      <ScrollGrid key={active.id} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {active.cards.map((f) => (
          <LiveLinkCard key={f.key} card={f} />
        ))}
      </ScrollGrid>
      <p className={`mt-3 text-center text-[12.5px] ${FAINT}`}>{active.footer}</p>
    </div>
  );
}

/** A live funnel or website: the whole card opens it in a new tab. `className`/`style` come from ScrollGrid. */
export function LiveLinkCard({ card: f, className = "", style }: { card: LiveCard; className?: string; style?: React.CSSProperties }) {
  return (
    <a
      href={f.url}
      target="_blank"
      rel="noopener noreferrer"
      style={style}
      className={`group block overflow-hidden transition-all hover:-translate-y-[3px] hover:border-yellow dark:border-persian/40 dark:hover:border-persian/80 dark:hover:shadow-[0_0_40px_-14px_#5e17eb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian ${CARD} ${className}`}
    >
      <span className="relative block aspect-[16/10] overflow-hidden bg-black/[0.06] dark:bg-black/50" style={f.background ? { background: f.background } : undefined}>
        {f.thumbnail && (
          <Image
            src={f.thumbnail}
            alt=""
            fill
            sizes="420px"
            className={f.cover ? "object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" : "object-contain"}
          />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-yellow px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#14101f] dark:bg-persian dark:text-white shadow-lg">
          {f.badge}
        </span>
      </span>
      <span className="flex items-center justify-between gap-3 p-4">
        <span className="min-w-0">
          <span className="block truncate text-[14.5px] font-bold text-[#14101f] dark:text-white">{f.title}</span>
          <span className={`mt-0.5 block text-[12.5px] leading-snug ${MUTED}`}>{f.subtitle}</span>
        </span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/12 text-black/50 transition-colors group-hover:bg-yellow group-hover:text-[#14101f] dark:group-hover:bg-persian dark:group-hover:text-white dark:border-white/15 dark:text-white/60">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M7 17L17 7M17 7H8M17 7v9" /></svg>
        </span>
      </span>
    </a>
  );
}

/** Second level: pick which stack of automations to browse. */
function AutomationsChooser({ onBack, onPick }: { onBack: () => void; onPick: (id: string) => void }) {
  return (
    <div className="mx-auto flex min-h-full max-w-[1340px] flex-col justify-start lg:justify-center">
      <BackBar onBack={onBack} label="System builds" />
      <Eyebrow>Automations</Eyebrow>
      <Title>Pick a stack.</Title>
      <p className={`mt-3 max-w-[58ch] text-[14.5px] leading-relaxed ${MUTED}`}>
        Client work and motion case studies first, then the builds I broke on purpose to learn each tool.
      </p>

      <ScrollGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {AUTOMATION_GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => onPick(g.id)}
            disabled={g.builds.length === 0}
            style={{ "--accent": g.accent } as React.CSSProperties}
            className={`group overflow-hidden text-left transition-all hover:-translate-y-[3px] hover:border-yellow dark:border-(--accent)/40 dark:hover:border-(--accent)/80 dark:hover:shadow-[0_0_40px_-14px_var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian disabled:cursor-not-allowed disabled:opacity-50 ${CARD}`}
          >
            <span className="relative block aspect-[16/9] overflow-hidden bg-black/[0.06] dark:bg-black/50">
              {g.builds[0]?.image ? (
                <Image src={g.builds[0].image} alt="" fill sizes="420px" className="object-contain" />
              ) : (
                /* No artwork yet: an unrecorded build, or a group with none. */
                <span className="absolute inset-0 flex items-center justify-center text-5xl opacity-60">
                  {g.builds[0]?.emoji ?? "✨"}
                </span>
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <span
                className="absolute right-3 top-3 rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#08060e]"
                style={{ background: g.accent }}
              >
                {g.builds.length === 0
                  ? "Coming soon"
                  : `${g.builds.length} ${g.builds.length === 1 ? "build" : "builds"}`}
              </span>
              <span className="absolute bottom-3 left-4 right-4 block text-[16px] font-black leading-tight text-white">
                {g.label}
              </span>
            </span>
            <span className={`flex items-center justify-between gap-3 p-4 text-[12.5px] leading-relaxed ${MUTED}`}>
              {g.blurb}
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-black/50 dark:text-white/60"
                style={{ borderColor: g.accent + "66" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </span>
          </button>
        ))}
      </ScrollGrid>
    </div>
  );
}

const MVP_POINTS = [
  { label: "Build skills faster", icon: <path d="M13 2 4 14h7l-1 8 9-12h-7z" /> },
  { label: "Turn ideas into outputs", icon: <path d="M12 3 3 8l9 5 9-5zM3 13l9 5 9-5" /> },
  { label: "Be more prepared", icon: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01" /> },
];

const PLAY_BADGE = (
  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/55 backdrop-blur-sm transition-colors group-hover:bg-yellow dark:group-hover:bg-persian">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="ml-1 text-white group-hover:text-[#14101f] dark:group-hover:text-white"><path d="M8 5v14l11-7z" /></svg>
  </span>
);

/**
 * The overview video. Until it's on YouTube, its thumbnail sends people to the
 * sign-up page instead, so the click still goes somewhere useful.
 */
function MvpVideo() {
  const [playing, setPlaying] = useState(false);
  const frame = "relative block aspect-video overflow-hidden rounded-2xl border border-black/10 bg-black shadow-[0_18px_50px_-20px_rgba(20,16,31,0.45)] dark:border-persian/60 dark:shadow-[0_0_44px_-10px_rgba(94,23,235,0.7)]";

  if (!mvpOverviewVideoId) {
    return (
      <a
        href={AJ_AUTOMATE_SIGNUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="AJ Automate overview video, coming soon. Open the sign-up page"
        className={`v2-rise group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian ${frame}`}
      >
        <Image src="/real-apps/aj-automate-overview.webp" alt="" fill priority sizes="(max-width: 1024px) 92vw, 720px" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          Video coming soon
        </span>
      </a>
    );
  }

  return (
    <div className={`v2-rise ${frame}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${mvpOverviewVideoId}?autoplay=1`}
          title="Meet the AJ Automate apps"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label="Play: meet the AJ Automate apps"
          className="group absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian"
        >
          <Image src="/real-apps/aj-automate-overview.webp" alt="" fill priority sizes="(max-width: 1024px) 92vw, 720px" className="object-cover" />
          <span className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/5" />
          <span className="relative">{PLAY_BADGE}</span>
        </button>
      )}
    </div>
  );
}

/**
 * One AJ Automate app. The whole card links to the shared sign-up page; apps it
 * can't sign people up for yet say so rather than implying they're open.
 */
function EcosystemCard({ app, style }: { app: EcosystemApp; style?: React.CSSProperties }) {
  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ ...style, "--accent": app.accent } as React.CSSProperties}
      className={`v2-rise group flex flex-col overflow-hidden transition-all hover:-translate-y-[3px] hover:border-yellow dark:border-(--accent)/40 dark:hover:border-(--accent)/80 dark:hover:shadow-[0_0_40px_-14px_var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian ${CARD}`}
    >
      <span className="relative block aspect-video overflow-hidden bg-black">
        {app.image && (
          <Image src={app.image} alt="" fill sizes="(max-width: 640px) 92vw, 440px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        )}
      </span>
      <span className="flex flex-1 flex-col p-5">
        <span className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-black/[0.06] px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#14101f] dark:bg-(--accent)/15 dark:text-(--accent)">
            {app.category}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider ${
              app.available
                ? "bg-yellow text-[#14101f]"
                : "border border-black/12 text-black/55 dark:border-white/15 dark:text-white/60"
            }`}
          >
            {app.available ? "Live · Free" : "Coming soon"}
          </span>
        </span>
        <span className="mt-3 block text-[19px] font-black leading-tight text-[#14101f] dark:text-white">{app.brand}</span>
        <span className="mt-0.5 block text-[13px] font-bold text-black/60 dark:text-(--accent)">{app.title}</span>
        <span className={`mt-2 block flex-1 text-[13px] leading-relaxed ${MUTED}`}>{app.description}</span>
        <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-[13px] font-bold text-[#14101f] transition-colors group-hover:border-yellow group-hover:bg-yellow dark:border-(--accent)/60 dark:text-white dark:group-hover:border-(--accent) dark:group-hover:bg-(--accent) dark:group-hover:text-[#08060e]">
          {app.cta}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </span>
      </span>
    </a>
  );
}

/**
 * Apps & Products: the AJ Automate overview video and pitch, then the three apps,
 * with connectors on desktop showing every card ends at the same sign-up page.
 */
function MvpPanel({ onBack }: { onBack: () => void }) {
  return (
    <div className="mx-auto flex min-h-full max-w-[1340px] flex-col justify-start lg:justify-center">
      <BackBar onBack={onBack} label="System builds" />

      <div className="grid items-center gap-7 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <MvpVideo />
        <div className="min-w-0">
          <Eyebrow>The AJ Automate ecosystem</Eyebrow>
          <Title>
            Three tools.
            <br />
            <span className="underline decoration-yellow decoration-[5px] underline-offset-[8px] dark:text-yellow dark:no-underline">
              One ecosystem.
            </span>
          </Title>
          <p className={`v2-rise mt-4 max-w-[54ch] text-[14.5px] leading-relaxed ${MUTED}`} style={{ animationDelay: "140ms" }}>
            A growing suite of AI and automation tools to help you learn new skills, create content
            faster, and prepare for important conversations, built to be practical, simple, and
            beginner-friendly.
          </p>
          <ul className="v2-rise mt-6 grid gap-3 sm:grid-cols-3" style={{ animationDelay: "210ms" }}>
            {MVP_POINTS.map((p) => (
              <li key={p.label} className="flex items-center gap-2.5 text-[13px] font-bold leading-snug text-[#14101f] dark:text-white">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-yellow text-[#14101f] dark:bg-persian/20 dark:text-yellow">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {p.icon}
                  </svg>
                </span>
                {p.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 flex items-center gap-4">
        <span className="h-px flex-1 bg-black/10 dark:bg-gradient-to-r dark:from-transparent dark:to-persian/50" />
        <p className={`text-[11px] font-bold uppercase tracking-[0.24em] ${FAINT}`}>Explore the apps</p>
        <span className="h-px flex-1 bg-black/10 dark:bg-gradient-to-l dark:from-transparent dark:to-persian/50" />
      </div>

      {/* The page scrolls as a whole here, so the cards skip ScrollGrid's inner scroll. */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {mvpApps.map((app, i) => (
          <EcosystemCard key={app.title} app={app} style={{ animationDelay: `${260 + i * 60}ms` }} />
        ))}
      </div>

      {/* Connectors from the outer cards' centres and the middle card down into the pill. */}
      <div aria-hidden="true" className="relative mx-auto hidden h-10 w-[calc(200%/3)] lg:block">
        <span className="absolute left-0 top-0 h-full w-[calc(50%-9.5rem)] rounded-bl-2xl border-b-2 border-l-2 border-black/15 dark:border-persian/70" />
        <span className="absolute right-0 top-0 h-full w-[calc(50%-9.5rem)] rounded-br-2xl border-b-2 border-r-2 border-black/15 dark:border-persian/70" />
        <span className="absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 bg-black/15 dark:bg-persian/70" />
      </div>
      <a
        href={AJ_AUTOMATE_SIGNUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mx-auto mt-5 inline-flex items-center gap-2.5 rounded-full border border-black/12 bg-white px-5 py-2.5 text-[13px] font-bold text-[#14101f] transition-colors hover:border-yellow hover:bg-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:border-white/12 dark:bg-[#140f26] dark:text-white dark:hover:border-persian dark:hover:bg-persian dark:focus-visible:outline-persian lg:-mt-5"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#14101f] dark:text-yellow" aria-hidden="true"><path d="M3 4h18l-7 8.5V19l-4 2v-8.5z" /></svg>
        Click any app to go to the sign-up page
      </a>
    </div>
  );
}

function AutomationsPanel({ catId, onBack }: { catId: string; onBack: () => void }) {
  const [playing, setPlaying] = useState<string | null>(null);
  const group = AUTOMATION_GROUPS.find((g) => g.id === catId) ?? AUTOMATION_GROUPS[0];

  return (
    <div className="mx-auto flex min-h-full max-w-[1340px] flex-col justify-start lg:justify-center">
      <BackBar onBack={onBack} label="Automations" />
      <Eyebrow>{group.label}</Eyebrow>
      <Title>The actual build.</Title>

      <ScrollGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {group.builds.map((b) => (
          <WalkthroughCard key={b.title} build={b} accent={group.accent} playing={playing === b.title} onPlay={() => setPlaying(b.title)} />
        ))}
      </ScrollGrid>
      <p className={`mt-3 text-center text-[12.5px] ${FAINT}`}>
        {group.builds.length} in {group.label}
      </p>
    </div>
  );
}

/**
 * One recorded build: plays its video in place, or opens its live app when it has
 * a `url`. `className`/`style` come from ScrollGrid's staggered entrance.
 */
export function WalkthroughCard({
  build: b, accent, playing, onPlay, className = "", style,
}: {
  build: SystemBuild; accent: string; playing: boolean; onPlay: () => void;
  className?: string; style?: React.CSSProperties;
}) {
  const hasVideo = Boolean(b.videoId || b.vimeoId);
  // The group's accent drives the category label and the dark-mode hover glow.
  const rootStyle = { ...style, "--accent": accent } as React.CSSProperties;
  const glow = "transition-all dark:border-(--accent)/40 dark:hover:border-(--accent)/80 dark:hover:shadow-[0_0_40px_-14px_var(--accent)]";
  const card = (
    <>
      {/* Thumbnails are designed graphics with text on them, so they are
          contained rather than cropped — object-cover cut the titles off. */}
      <div className="relative aspect-[16/9] bg-black/[0.06] dark:bg-black/50">
        {playing && hasVideo ? (
          <iframe
            src={
              b.vimeoId
                ? `https://player.vimeo.com/video/${b.vimeoId}?autoplay=1`
                : `https://www.youtube.com/embed/${b.videoId}?autoplay=1`
            }
            title={b.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <>
            {b.image ? (
              <Image src={b.image} alt="" fill sizes="420px" className="object-contain" />
            ) : (
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <span className="text-5xl opacity-70">{b.emoji}</span>
                <span className={`text-[11px] font-bold uppercase tracking-wider ${FAINT}`}>
                  Recording in progress
                </span>
              </span>
            )}
            {b.url && (
              <span className="absolute left-3 top-3 rounded-full bg-yellow px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#14101f] dark:bg-persian dark:text-white shadow-lg">
                Live app
              </span>
            )}
            {hasVideo && (
              <button
                type="button"
                onClick={onPlay}
                aria-label={`Play ${b.title}`}
                className="group absolute inset-0 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/15 backdrop-blur-sm transition-colors group-hover:bg-yellow dark:group-hover:bg-persian">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="ml-1 text-white group-hover:text-[#14101f] dark:group-hover:text-white"><path d="M8 5v14l11-7z" /></svg>
                </span>
              </button>
            )}
            {b.duration && (
              <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">{b.duration}</span>
            )}
            {/* Placeholder until the walkthrough is on YouTube: the screenshot stands in as the thumbnail. */}
            {!hasVideo && b.image && (
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                Video coming soon
              </span>
            )}
          </>
        )}
      </div>
      <div className="flex items-center justify-between gap-3 p-4">
        <span className="min-w-0">
          {/* Group accents are tool colours; light mode keeps text ink, per the gold + gray rule. */}
          <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#14101f] dark:text-(--accent)">
            {b.category}
          </span>
          <p className="mt-1.5 text-[14.5px] font-bold leading-snug text-[#14101f] dark:text-white">{b.title}</p>
          <p className={`mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed ${MUTED}`}>{b.description}</p>
        </span>
        {b.url && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/12 text-black/50 transition-colors group-hover:bg-yellow group-hover:text-[#14101f] dark:group-hover:bg-persian dark:group-hover:text-white dark:border-white/15 dark:text-white/60">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M7 17L17 7M17 7H8M17 7v9" /></svg>
          </span>
        )}
      </div>
    </>
  );

  if (b.url) {
    return (
      <a
        href={b.url}
        target="_blank"
        rel="noopener noreferrer"
        style={rootStyle}
        className={`group overflow-hidden hover:-translate-y-[3px] hover:border-yellow ${glow} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian ${CARD} ${className}`}
      >
        {card}
      </a>
    );
  }

  return (
    <div style={rootStyle} className={`overflow-hidden hover:border-yellow ${glow} ${CARD} ${className}`}>
      {card}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Under the hood — real screens                                      */
/* ------------------------------------------------------------------ */

type ScreenItem = (typeof screens)[number];

export function ScreensSection() {
  const [open, setOpen] = useState<ScreenItem | null>(null);

  return (
    <div className="mx-auto flex min-h-full max-w-[1340px] flex-col justify-start lg:justify-center">
      <Eyebrow>Real results</Eyebrow>
      <Title>The work behind<br />the funnel.</Title>
      <p className={`mt-3 max-w-[58ch] text-[14.5px] leading-relaxed ${MUTED}`}>
        Dashboards, workflows, lead routers and automations from real client builds. The part
        customers never see, and the part that does the work.
      </p>

      <ScrollGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {screens.map((sc) => (
          <figure key={sc.label} className={`group overflow-hidden transition-all duration-300 hover:-translate-y-[3px] hover:border-yellow dark:hover:border-persian/50 hover:shadow-[0_14px_34px_-16px_rgba(20,16,31,0.22)] dark:hover:shadow-[0_14px_34px_-16px_rgba(94,23,235,0.45)] ${CARD}`}>
            <button
              type="button"
              onClick={() => setOpen(sc)}
              aria-label={`View ${sc.label} full size`}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#14101f] dark:focus-visible:outline-persian dark:bg-black/40"
            >
              {sc.image && (
                <Image
                  src={sc.image}
                  alt={sc.label}
                  fill
                  sizes="420px"
                  className={`transition-transform duration-500 group-hover:scale-[1.04] ${sc.pos === "center" ? "object-cover object-center" : "object-cover object-top"}`}
                />
              )}
              {/* These screenshots are dense; the cue says the full view exists. */}
              <span className="absolute inset-0 flex items-center justify-center bg-[#08060e]/0 opacity-0 transition-all duration-300 group-hover:bg-[#08060e]/45 group-hover:opacity-100">
                <span className="inline-flex items-center gap-2 rounded-full bg-yellow px-4 py-2 text-[12.5px] font-bold text-[#14101f] dark:bg-persian dark:text-white shadow-lg">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="7" /><path d="M20 20l-4.3-4.3M11 8v6M8 11h6" />
                  </svg>
                  View full size
                </span>
              </span>
            </button>
            <figcaption className="p-4">
              <p className="text-[14px] font-bold text-[#14101f] dark:text-white">{sc.label}</p>
              <p className={`mt-1 truncate font-mono text-[11.5px] ${FAINT}`}>{sc.url}</p>
            </figcaption>
          </figure>
        ))}
      </ScrollGrid>
      <p className={`mt-3 text-center text-[12.5px] ${FAINT}`}>All {screens.length} screens</p>

      {open && <ScreenLightbox screen={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

/** Full-size screenshot. Escape and the backdrop both close it. */
function ScreenLightbox({ screen, onClose }: { screen: ScreenItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // capture-phase stop, so the shell's arrow-key section nav does not also fire
      e.stopPropagation();
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={screen.label}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
    >
      <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-[1180px]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-12 right-0 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow dark:focus-visible:outline-persian"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
        {screen.image && (
          // Some workflows are 10,000px tall: fit them to the width and scroll,
          // instead of shrinking the whole canvas into an unreadable strip.
          <div className="max-h-[78dvh] overflow-y-auto overscroll-contain rounded-xl">
            <Image
              src={screen.image}
              alt={screen.label}
              width={2400}
              height={1500}
              sizes="(max-width: 1240px) 96vw, 1180px"
              className="h-auto w-full"
            />
          </div>
        )}
        <div className="mt-3 text-center">
          <p className="text-[15px] font-bold text-white">{screen.label}</p>
          <p className="mt-0.5 font-mono text-[12px] text-white/45">{screen.url}</p>
          {screen.image && (
            <a
              href={screen.image}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-[12.5px] font-semibold text-yellow underline-offset-4 dark:text-persian-light hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow dark:focus-visible:outline-persian"
            >
              Open full resolution
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Services                                                       */
/* ------------------------------------------------------------------ */

export function ServicesSection({ go }: { go: (id: SectionId) => void }) {
  return (
    <div className="mx-auto flex min-h-full max-w-[1340px] flex-col">
      <AboutTabs active="services" go={go} />
      <Eyebrow>Services</Eyebrow>
      <Title>Built to run<br />without you.</Title>
      <p className={`mt-3 max-w-[58ch] text-[14.5px] leading-relaxed ${MUTED}`}>
        CRM, funnels, booking, AI agents and custom integrations. Fix the one piece that&apos;s
        breaking, or have the whole system built.
      </p>

      <ScrollGrid className="grid gap-4 sm:grid-cols-2">
        {services.map((s) => (
          <div
            key={s.title}
            className={`v2-wired group relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-[3px] hover:border-yellow dark:hover:border-persian/50 hover:shadow-[0_10px_30px_-12px_rgba(20,16,31,0.22)] dark:hover:shadow-[0_10px_30px_-12px_rgba(94,23,235,0.35)] ${CARD}`}
          >
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-black/[0.08] bg-black/[0.03] text-xl transition-transform duration-300 group-hover:scale-110 dark:border-white/10 dark:bg-white/[0.06]">
                {s.icon}
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[#14101f] dark:text-white">{s.title}</p>
                <p className={`mt-1 text-[13px] leading-relaxed ${MUTED}`}>{s.subtitle}</p>
              </div>
            </div>
            <ul className="mt-4 space-y-1.5 border-t border-black/[0.07] pt-3.5 dark:border-white/[0.06]">
              {s.items.slice(0, 3).map((it: string, i: number) => (
                <li key={it} className={`flex gap-2.5 text-[12.5px] leading-relaxed ${MUTED}`}>
                  <span
                    className="v2-step mt-[7px] h-1 w-1 shrink-0 rounded-full bg-yellow"
                    style={{ animationDelay: `${i * 110}ms` }}
                  />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </ScrollGrid>
      <p className={`mt-3 text-center text-[12.5px] ${FAINT}`}>
        All {services.length} service categories
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  4 · Credentials                                                    */
/* ------------------------------------------------------------------ */

type BadgeItem = { src: string; label: string };

export function CredentialsSection({ go }: { go: (id: SectionId) => void }) {
  const total = techStack.reduce((n, t) => n + t.badges.length, 0);
  const [tool, setTool] = useState(techStack[0]);
  const [zoom, setZoom] = useState<BadgeItem | null>(null);

  return (
    <div className="mx-auto flex min-h-full max-w-[1340px] flex-col">
      <AboutTabs active="credentials" go={go} />
      <Eyebrow>Credentials &amp; recognition</Eyebrow>
      <Title>Certified across<br />the stack.</Title>
      <p className={`mt-3 max-w-[58ch] text-[14.5px] leading-relaxed ${MUTED}`}>
        Certificates cover the fundamentals. The builds show how I use them.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-[300px_1fr]">
        <div className="space-y-2.5">
          {techStack.map((t) => {
            const on = t.id === tool.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTool(t)}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian ${
                  on
                    ? "border-yellow bg-yellow/15 dark:border-persian/60 dark:bg-persian/15"
                    : "border-black/[0.08] bg-white hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-white/[0.035] dark:hover:bg-white/[0.07]"
                }`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/[0.06] bg-white dark:border-0">
                  <Image src={t.logo} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-bold text-[#14101f] dark:text-white">{t.name}</span>
                  <span className={`block text-[12px] ${MUTED}`}>{t.badges.length} credentials</span>
                </span>
                {on && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-yellow" />}
              </button>
            );
          })}
          <p className={`pt-1 text-center text-[12.5px] ${FAINT}`}>
            <span className="font-bold text-[#14101f] dark:text-yellow">{total}</span> verified in total
          </p>
        </div>

        <div className={`p-5 ${CARD}`}>
          <div className="grid max-h-[46vh] grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-3 lg:grid-cols-4">
            {tool.badges.map((b) => (
              <button
                key={b.src}
                type="button"
                onClick={() => setZoom(b)}
                aria-label={`View ${b.label} full size`}
                className="group rounded-xl border border-black/[0.06] bg-black/[0.02] p-2.5 text-left transition-all hover:-translate-y-[2px] hover:border-yellow dark:hover:border-persian/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian dark:border-white/[0.07] dark:bg-white/[0.03]"
              >
                <span className="relative block aspect-square">
                  <Image src={b.src} alt="" fill sizes="150px" className="object-contain transition-transform group-hover:scale-105" />
                </span>
                <p className={`mt-2 line-clamp-2 text-center text-[10.5px] leading-snug ${FAINT}`}>{b.label}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {zoom && <BadgeLightbox badge={zoom} onClose={() => setZoom(null)} />}
    </div>
  );
}

/** Full-size badge view. Escape and the backdrop both close it. */
function BadgeLightbox({ badge, onClose }: { badge: BadgeItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // capture-phase stop, so the shell's arrow-key section nav does not also fire
      e.stopPropagation();
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={badge.label}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-6 backdrop-blur-sm"
    >
      <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-[520px]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-12 right-0 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow dark:focus-visible:outline-persian"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
        <Image
          src={badge.src}
          alt={badge.label}
          width={900}
          height={900}
          className="mx-auto h-auto max-h-[72vh] w-auto max-w-full object-contain"
        />
        <p className="mt-4 text-center text-[13.5px] font-semibold text-white">{badge.label}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  4b · AI Stack                                                      */
/* ------------------------------------------------------------------ */

export function AiStackSection({ go }: { go: (id: SectionId) => void }) {
  return (
    <div className="mx-auto flex min-h-full max-w-[1340px] flex-col">
      <AboutTabs active="stack" go={go} />
      <Eyebrow>My AI dev stack</Eyebrow>
      <Title>The skills I build with.</Title>
      <p className={`mt-3 max-w-[64ch] text-[14.5px] leading-relaxed ${MUTED}`}>
        The Claude Code skills and frameworks behind how I ship automations, funnels and AI
        systems, fast and production-grade. Every one is installed and switched on in my own
        setup, ordered by GitHub stars. Tap any to view it on GitHub.
      </p>

      <ScrollGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {aiStack.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex flex-col p-5 transition-all duration-300 hover:-translate-y-[3px] hover:border-yellow hover:shadow-[0_14px_34px_-16px_rgba(20,16,31,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:hover:border-persian/50 dark:hover:shadow-[0_14px_34px_-16px_rgba(94,23,235,0.45)] dark:focus-visible:outline-persian ${CARD}`}
          >
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-lg dark:border-white/10 dark:bg-white/[0.06]">
                {s.icon}
              </span>
              <span className="truncate rounded-full border border-yellow/80 bg-yellow/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#14101f] dark:border-persian/35 dark:bg-persian/15 dark:text-persian-light">
                {s.tag}
              </span>
              <span className={`ml-auto inline-flex shrink-0 items-center gap-1 text-[12px] font-bold ${FAINT}`} title={`${s.stars} GitHub stars`}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
                </svg>
                {s.stars}
              </span>
            </div>
            <h3 className="mt-4 text-[17px] font-extrabold leading-tight text-[#14101f] dark:text-white">{s.name}</h3>
            <p className={`mt-0.5 text-[12px] ${FAINT}`}>by {s.author}</p>
            <p className={`mt-2.5 flex-1 text-[13.5px] leading-relaxed ${MUTED}`}>{s.description}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#14101f] underline decoration-yellow decoration-2 underline-offset-4 dark:text-yellow dark:no-underline">
              View on GitHub
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </a>
        ))}
      </ScrollGrid>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  5 · Testimonials                                                   */
/* ------------------------------------------------------------------ */

const HIDDEN_TESTIMONIALS = ["Patricia Villanueva", "Daniel Reyes"];

type Testimonial = (typeof testimonials)[number];
export type VideoTestimonial = Extract<Testimonial, { type: "video" }>;

export const visibleTestimonials = testimonials.filter((t) => !HIDDEN_TESTIMONIALS.includes(t.name));

export const TESTIMONIALS_INTRO = "What working with me looks like, from the people who hired me.";

/** `className`/`style` come from ScrollGrid's staggered entrance on the rail page. */
export function TestimonialCard({
  t, onPlay, className = "", style,
}: {
  t: Testimonial; onPlay: (t: VideoTestimonial) => void; className?: string; style?: React.CSSProperties;
}) {
  return (
    <article style={style} className={`flex flex-col p-4 sm:p-5 ${CARD} ${className}`}>
      {t.type === "video" && (
        <button
          type="button"
          onClick={() => onPlay(t)}
          aria-label={`Play ${t.name}'s testimonial`}
          className="group relative aspect-video w-full overflow-hidden rounded-xl bg-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian dark:bg-black/40"
        >
          <TestimonialThumb t={t} />
          <span className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/0">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-yellow text-[#14101f] shadow-[0_10px_30px_-6px_rgba(20,16,31,0.45)] dark:bg-persian dark:text-white dark:shadow-[0_10px_30px_-6px_rgba(94,23,235,0.7)] ring-4 ring-white/15 transition-transform duration-300 group-hover:scale-110">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-1"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </span>
        </button>
      )}

      <div className="flex flex-1 flex-col px-1 pt-5">
        <p className="flex gap-1 text-yellow" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5-4.9-4.5 6.6-.8z" />
            </svg>
          ))}
        </p>

        {t.title && (
          <h3 className="mt-3.5 text-[clamp(1.15rem,1.7vw,1.45rem)] font-extrabold leading-snug text-[#14101f] dark:text-white">
            {t.title}
          </h3>
        )}
        {t.tag && (
          <span className="mt-3 w-fit rounded-full border border-yellow/80 bg-yellow/25 px-3 py-1 text-[12px] font-semibold text-[#14101f] dark:border-persian-light/35 dark:bg-persian/15 dark:text-persian-light">
            {t.tag}
          </span>
        )}
        {t.quote && (
          <blockquote className="mt-5 border-l-2 border-yellow pl-4 text-[14.5px] italic leading-relaxed text-black/70 dark:border-persian-light/60 dark:text-white/75">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
        )}

        <div className="mt-auto flex items-center gap-3 border-t border-black/[0.08] pt-4 dark:border-white/[0.08]">
          {t.type === "text" && (
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
              <Image src={t.avatar} alt="" fill sizes="36px" className="object-cover" />
            </span>
          )}
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-black uppercase tracking-[0.08em] text-[#14101f] dark:text-white">{t.name}</span>
            <span className={`block truncate text-[12px] ${MUTED}`}>{t.role}</span>
          </span>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  const [playing, setPlaying] = useState<VideoTestimonial | null>(null);
  return (
    <div className="mx-auto flex min-h-full max-w-[1340px] flex-col justify-start lg:justify-center">
      <Eyebrow>Testimonials</Eyebrow>
      <Title>In their words.</Title>
      <p className={`mt-3 max-w-[58ch] text-[14.5px] leading-relaxed ${MUTED}`}>{TESTIMONIALS_INTRO}</p>

      <ScrollGrid className="grid max-w-[1180px] gap-5 md:grid-cols-2">
        {visibleTestimonials.map((t) => (
          <TestimonialCard key={t.name} t={t} onPlay={setPlaying} />
        ))}
      </ScrollGrid>

      {playing && <TestimonialLightbox t={playing} onClose={() => setPlaying(null)} />}
    </div>
  );
}

/**
 * The 16:9 card image. A portrait video's clean poster sits contained over a
 * blurred copy of itself so faces are never cropped; anything else falls back to
 * YouTube's own still.
 */
export function TestimonialThumb({ t }: { t: VideoTestimonial }) {
  if (t.vertical && t.poster) {
    return (
      <>
        <Image src={t.poster} alt="" fill sizes="560px" className="scale-110 object-cover opacity-80 blur-xl" />
        <Image src={t.poster} alt="" fill sizes="(max-width: 768px) 92vw, 560px" className="object-contain" />
      </>
    );
  }
  return (
    <Image
      src={t.poster ?? `https://i.ytimg.com/vi/${t.videoId}/hqdefault.jpg`}
      alt=""
      fill
      sizes="(max-width: 768px) 92vw, 560px"
      unoptimized={!t.poster}
      className="object-cover"
    />
  );
}

/**
 * Plays the video full-size, in its own shape: portrait videos stay vertical instead of
 * shrinking inside the 16:9 card. Escape and the backdrop both close it.
 */
export function TestimonialLightbox({ t, onClose }: { t: VideoTestimonial; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // capture-phase stop, so the shell's arrow-key section nav does not also fire
      e.stopPropagation();
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${t.name} testimonial`}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={t.vertical ? "relative aspect-[9/16] h-[min(80dvh,760px)] max-w-full" : "relative aspect-video w-full max-w-[1100px]"}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-12 right-0 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow dark:focus-visible:outline-persian"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
        <iframe
          src={`https://www.youtube.com/embed/${t.videoId}?autoplay=1&rel=0`}
          title={`${t.name} testimonial`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
          allowFullScreen
          className="h-full w-full rounded-xl bg-black"
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  6 · About                                                          */
/* ------------------------------------------------------------------ */

export const aboutStats = [
  { n: "5+", l: "Years experience" },
  { n: "10+", l: "Projects completed" },
  { n: "43", l: "Certifications" },
  { n: "5+", l: "Happy clients" },
];

const INTRO_VIDEO_ID = "0QT3jCMCT74";

/** Same 90-second intro the v1 About page runs. */
export function IntroVideoCard() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`mt-7 w-full overflow-hidden ${CARD}`}>
      <div className="relative aspect-video bg-black/10 dark:bg-black/40">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${INTRO_VIDEO_ID}?autoplay=1`}
            title="AJ Bactad — introduction"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <>
            <Image
              src={`https://i.ytimg.com/vi/${INTRO_VIDEO_ID}/maxresdefault.jpg`}
              alt=""
              fill
              sizes="(max-width: 1024px) 90vw, 780px"
              unoptimized
              className="object-cover"
            />
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play AJ's introduction"
              className="group absolute inset-0 flex items-center justify-center bg-black/30 transition-colors hover:bg-black/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/55 backdrop-blur-sm transition-colors group-hover:bg-yellow dark:group-hover:bg-persian">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="ml-1 text-white group-hover:text-[#14101f] dark:group-hover:text-white"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </button>
          </>
        )}
      </div>
      <p className={`px-5 py-4 text-[13.5px] ${MUTED}`}>
        <span className="font-bold text-[#14101f] dark:text-white">Watch my intro</span> — 90 seconds
        on how I work and why the builds keep running.
      </p>
    </div>
  );
}

/** `core` tools get the accent underline: the ones the day-to-day builds actually run on. */
const aboutStack = [
  { group: "Frontend", tools: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS"], core: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { group: "Backend & APIs", tools: ["Node.js", "Python", "REST APIs", "Webhooks", "Next.js API Routes"], core: ["Python", "REST APIs", "Webhooks"] },
  { group: "Database & Cloud", tools: ["Supabase", "PostgreSQL", "SQL", "Vercel", "Git", "GitHub"], core: ["Supabase", "PostgreSQL", "Vercel"] },
  { group: "AI Engineering", tools: ["Claude Code", "OpenAI", "Anthropic API", "RAG", "AI Agents", "MCP"], core: ["Claude Code", "Anthropic API", "RAG"] },
  { group: "Automation & Business Systems", tools: ["GoHighLevel", "n8n", "Zapier", "Make", "Trigger.dev", "Slack API"], core: ["GoHighLevel", "n8n", "Zapier", "Trigger.dev"] },
  { group: "SaaS & Integrations", tools: ["Stripe", "Authentication", "REST APIs", "GA4", "Meta Pixel", "UTM Attribution"], core: ["Stripe", "GA4"] },
];

function TechStackCard() {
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
    <section aria-labelledby="tech-stack-title" className="pt-4 lg:pt-6">
      <div className="relative flex items-end justify-between gap-4 border-b border-black/[0.1] pb-4 dark:border-white/[0.1]">
        <h3 id="tech-stack-title" className="text-[clamp(1.35rem,2.2vw,1.85rem)] font-black uppercase leading-none tracking-[-0.01em] text-[#14101f] dark:text-white">
          Technical Stack
        </h3>
        <span aria-hidden="true" className="absolute -bottom-px left-0 h-[2px] w-40 bg-yellow" />
        <button
          type="button"
          onClick={copyStack}
          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-black/70 transition-colors hover:border-yellow dark:hover:border-persian/50 hover:text-[#14101f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian dark:border-white/12 dark:text-white/75 dark:hover:text-persian-light"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {copied ? <path d="M20 6 9 17l-5-5" /> : <><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></>}
          </svg>
          <span aria-live="polite">{copied ? "Copied" : "Copy stack"}</span>
        </button>
      </div>

      <div className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
        {aboutStack.map((s) => (
          <div key={s.group} className="border-b border-black/[0.1] py-7 dark:border-white/[0.1]">
            <h4 className="text-[clamp(1.15rem,1.6vw,1.4rem)] font-extrabold leading-tight text-[#14101f] dark:text-white">
              {s.group}
            </h4>
            <p className="mt-4 text-[15px] font-medium leading-[2.2] text-black/80 dark:text-white/85">
              {s.tools.map((tool, i) => (
                <Fragment key={tool}>
                  {/* tool + its comma never split across lines; the space after is the break point */}
                  <span className="whitespace-nowrap pr-1.5">
                    <span
                      className={
                        s.core.includes(tool)
                          ? "underline decoration-yellow decoration-[2.5px] underline-offset-[7px]"
                          : undefined
                      }
                    >
                      {tool}
                    </span>
                    {i < s.tools.length - 1 && <span className={FAINT}>,</span>}
                  </span>
                  {i < s.tools.length - 1 && " "}
                </Fragment>
              ))}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

const aboutPhotos = [
  { src: "/about/aj-black-blazer.webp", alt: "AJ Bactad in a black blazer", aspect: "aspect-[3/4]" },
  { src: "/about/aj-portrait-hands.webp", alt: "AJ Bactad, close-up portrait", aspect: "aspect-square" },
  { src: "/about/aj-mono.webp", alt: "AJ Bactad, black-and-white portrait", aspect: "aspect-[4/5]" },
  { src: "/about/aj-brown-suit.webp", alt: "AJ Bactad seated in a brown suit", aspect: "aspect-square" },
  { src: "/about/aj-street.webp", alt: "AJ Bactad on the street in a beige suit", aspect: "aspect-[3/4]" },
  { src: "/about/aj-studio.webp", alt: "AJ Bactad in a black tee at a desk", aspect: "aspect-[4/5]" },
];

/**
 * Two staggered columns of photos; the right column sits lower so the collage
 * reads as a scattered set rather than a grid. The caller sets its width.
 */
export function AboutPhotos({ className = "" }: { className?: string }) {
  return (
    <div className={`grid w-full grid-cols-2 gap-3 sm:gap-4 ${className}`}>
      {[aboutPhotos.slice(0, 3), aboutPhotos.slice(3)].map((column, i) => (
        <div key={i} className={`space-y-3 sm:space-y-4 ${i === 1 ? "pt-10 sm:pt-14" : ""}`}>
          {column.map((photo) => (
            <div
              key={photo.src}
              className={`group relative overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/[0.09] ${photo.aspect}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 45vw, 220px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * The About story's words, in the pieces the two layouts need. The rail page runs
 * `turn`, `mindset` and `motto` together as one paragraph; the scrolling home
 * stops the paragraph at `turn` and lifts `motto` out as a pull quote.
 */
export const ABOUT = {
  title: "Operator first. Builder second.",
  story:
    "Before automation, I spent five years in eCommerce operations, eventually handling Team Lead and Purchasing Manager responsibilities for an online arbitrage business. I reviewed products, monitored performance, approved purchases, tracked KPIs, and helped keep daily operations organized.",
  turn:
    "In late 2025, I barely knew GoHighLevel, n8n, Zapier, Trigger.dev, or Claude. Ten months later, I’m using them to build real business systems that save time, reduce repetitive work, improve follow-ups, and keep operations moving without constant manual intervention.",
  mindset:
    "But the mindset stayed the same: understand the process, find the bottleneck, define who owns the next action, then build around it.",
  motto: "Process first. Tools second.",
};

/** The About story: heading, the two paragraphs and the four stats. */
export function AboutIntro({ as = "h1" }: { as?: HeadingLevel }) {
  return (
    <>
      <Eyebrow>About</Eyebrow>
      <Title as={as}>{ABOUT.title}</Title>

      <div className={`mt-5 space-y-3.5 text-[14.5px] leading-relaxed ${MUTED}`}>
        <p>{ABOUT.story}</p>
        <p>{ABOUT.turn} {ABOUT.mindset} {ABOUT.motto}</p>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {aboutStats.map((s) => (
          <div key={s.l} className="rounded-xl border border-black/[0.08] bg-white px-4 py-3 dark:border-white/[0.08] dark:bg-white/[0.035]">
            <p className="text-2xl font-black leading-none text-[#14101f] underline decoration-yellow decoration-[3px] underline-offset-[6px] dark:text-yellow dark:no-underline">{s.n}</p>
            <p className={`mt-1.5 text-[11.5px] leading-snug ${MUTED}`}>{s.l}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export function AboutSection({ go }: { go: (id: SectionId) => void }) {
  return (
    <div className="mx-auto flex min-h-full max-w-[1340px] flex-col">
      <AboutTabs active="about" go={go} />
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        {/* On phones the collage follows the copy so the story comes first. On
            desktop its width tracks the viewport height (less the tab bar) so
            the whole collage fits on a laptop screen. */}
        <AboutPhotos className="order-last mx-auto max-w-[400px] lg:order-none lg:max-w-[min(400px,calc((100dvh_-_272px)*0.558_+_16px))] lg:self-start" />

        <div className="min-w-0">
          <AboutIntro />
          <IntroVideoCard />
        </div>

        {/* Full width under both columns; on phones it follows the photo collage. */}
        <div className="order-last min-w-0 lg:order-none lg:col-span-2">
          <TechStackCard />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  7 · Contact                                                        */
/* ------------------------------------------------------------------ */

/** AJ's public profiles. Rendered on /contact and in the home's footer. */
export const socials = [
  {
    name: "GitHub",
    href: "https://github.com/systembuiltbyaj",
    icon: <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2 0-.4-.5-1.6.2-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/Ajbactad29/",
    icon: <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ajbactad29/",
    icon: <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@AjBactad29",
    icon: <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />,
  },
];

/** The contact pitch's words: shared by the rail's Contact page and the scrolling home's closing section. */
export const CONTACT = {
  title: "Tell me what breaks.",
  titleAccent: "I'll map the fix.",
  pitch:
    "A free 30-minute call. Bring the process that eats the most time and we will work out whether it is worth automating, before anyone talks about building anything.",
};

/** The contact pitch: heading, paragraph, the two buttons and socials. Centred by its caller. */
export function ContactBlock({ as: Heading = "h1" }: { as?: HeadingLevel }) {
  return (
    <>
      <Eyebrow>Contact</Eyebrow>
      <Heading className="mt-3 text-[clamp(1.9rem,4.4vw,3.2rem)] font-black uppercase leading-[1.02] tracking-[-0.015em] text-[#14101f] dark:text-white">
        {CONTACT.title}
        <br />
        <span className="text-[#14101f] underline decoration-yellow decoration-[6px] underline-offset-[10px] dark:text-yellow dark:no-underline">{CONTACT.titleAccent}</span>
      </Heading>
      <p className={`mt-5 max-w-[52ch] text-[15px] leading-relaxed ${MUTED}`}>{CONTACT.pitch}</p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/consult"
          className="cta-primary inline-flex h-12 items-center rounded-full bg-yellow px-7 text-[14.5px] font-bold text-[#14101f] dark:text-[#08060e]"
        >
          Book a free consult
        </Link>
        <a
          href="https://wa.me/639100809837"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center rounded-full border border-black/12 bg-black/[0.03] px-7 text-[14.5px] font-bold text-[#14101f] transition-colors hover:bg-black/[0.07] dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.09]"
        >
          Message on WhatsApp
        </a>
      </div>

      <div className="mt-9 flex items-center gap-3">
        {socials.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.name}
            title={s.name}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-black/10 bg-white text-black/55 transition-colors hover:border-yellow dark:hover:border-persian/50 hover:text-[#14101f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14101f] dark:focus-visible:outline-persian dark:border-white/12 dark:bg-white/[0.05] dark:text-white/60 dark:hover:text-white"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{s.icon}</svg>
          </a>
        ))}
      </div>
    </>
  );
}

export function ContactSection() {
  return (
    <div className="mx-auto flex min-h-full max-w-[860px] flex-col items-center justify-start text-center lg:justify-center">
      <ContactBlock />
    </div>
  );
}
