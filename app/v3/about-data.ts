import { aboutStats } from "@/app/v2/v2-sections";
import { counts } from "./build-room-data";

export type AboutStatIcon = "calendar" | "layers" | "award" | "people";

/**
 * The About figures for the v3 pages (home and /about): `aboutStats` with its
 * second figure swapped for the live-builds count The Build Room shows. Kept
 * here rather than in v2-sections because build-room-data imports that file.
 */
export const ABOUT_STATS: { n: string; l: string; icon: AboutStatIcon }[] = [
  { ...aboutStats[0], icon: "calendar" },
  { n: String(counts().live), l: "Live builds", icon: "layers" },
  { ...aboutStats[2], icon: "award" },
  { ...aboutStats[3], icon: "people" },
];

/** The home hero's three figures: years, live builds and client video reviews. */
export const HERO_STATS = [ABOUT_STATS[0], ABOUT_STATS[1], ABOUT_STATS[3]].map(({ n, l }) => ({ n, l }));
