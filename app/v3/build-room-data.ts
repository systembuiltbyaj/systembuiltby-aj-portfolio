import { coachingFunnels, premiumWebsites } from "@/app/projects/projects-content";
import { mvpApps } from "@/app/system-builds/system-builds-content";
import { AUTOMATION_GROUPS } from "@/app/v2/v2-sections";
import type { StackId } from "@/app/v2/build-copy";
import type { Filter, Kind } from "./build-room-filter";

/**
 * Every tile on The Build Room wall, built from the existing data. The data files
 * are client modules, so this is imported only by the client wall (which still
 * renders on the server); server-side URL and title logic is in build-room-filter.
 */
export type Tile = {
  id: string;
  kind: Kind;
  title: string;
  line: string;
  image: string;
  /** Funnels, websites and apps open a URL; walkthroughs play a video instead. */
  href?: string;
  videoId?: string;
  vimeoId?: string;
  stack?: StackId;
  /** Apps only: false shows "Coming soon" and a waitlist link. */
  available?: boolean;
  /** Painted behind contained mockup art, as the funnel cards always were. */
  background?: string;
};

const funnels: Tile[] = coachingFunnels.map((f) => ({
  id: `funnel-${f.url}`, kind: "funnel", title: f.title, line: f.subtitle, image: f.thumbnail, href: f.url,
  background: `linear-gradient(135deg, ${f.gradientFrom}, ${f.gradientTo})`,
}));

const websites: Tile[] = premiumWebsites.map((w) => ({
  id: `website-${w.url}`, kind: "website", title: w.title, line: w.subtitle, image: w.thumbnail, href: w.url,
}));

// Only recorded walkthroughs: a build with no video would be a blank tile on the wall.
const automations: Tile[] = AUTOMATION_GROUPS.flatMap((group) =>
  group.builds
    .filter((b) => b.videoId || b.vimeoId)
    .map((b) => ({
      id: `automation-${group.id}-${b.title}`, kind: "automation" as const, title: b.title, line: b.description,
      image: b.image ?? "", videoId: b.videoId, vimeoId: b.vimeoId, stack: group.id as StackId,
    })),
);

const apps: Tile[] = mvpApps.map((a) => ({
  id: `app-${a.brand}`, kind: "app", title: a.brand, line: a.title, image: a.image ?? "", href: a.url, available: a.available,
}));

/** All tiles, the kinds taken in turn so the wall reads mixed, starting with automation. */
export function allTiles(): Tile[] {
  const lanes = [automations, funnels, apps, websites];
  const out: Tile[] = [];
  for (let i = 0; out.length < lanes.reduce((n, lane) => n + lane.length, 0); i += 1) {
    for (const lane of lanes) if (lane[i]) out.push(lane[i]);
  }
  return out;
}

const BY_KIND: Record<Kind, Tile[]> = { funnel: funnels, website: websites, automation: automations, app: apps };

export function tilesFor({ kind, stack }: Filter): Tile[] {
  if (kind === "all") return allTiles();
  const tiles = BY_KIND[kind];
  return stack ? tiles.filter((t) => t.stack === stack) : tiles;
}

export function counts() {
  const byStack = Object.fromEntries(AUTOMATION_GROUPS.map((g) => [g.id, automations.filter((t) => t.stack === g.id).length])) as Record<StackId, number>;
  return {
    all: funnels.length + websites.length + automations.length + apps.length,
    live: funnels.length + websites.length,
    walkthroughs: automations.length,
    apps: apps.length,
    byKind: { funnel: funnels.length, website: websites.length, automation: automations.length, app: apps.length } as Record<Kind, number>,
    byStack,
  };
}
