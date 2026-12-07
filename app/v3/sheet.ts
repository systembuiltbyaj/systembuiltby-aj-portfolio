/**
 * Stacked sheets: every home section after the hero is a panel with rounded top
 * corners pulled up over the section before it, so the earlier section's colour
 * shows in the corners. Later sections paint above earlier ones by DOM order.
 *
 * Tones alternate so neighbours never match: `base` is the page colour,
 * `lifted` a step up (violet-charcoal in dark, a darker neutral gray in light,
 * with no violet). `photo` is the shape alone, for a section with its own image.
 *
 * Never put the sheet's overflow rules on an ancestor of a sticky element:
 * `hidden`, `auto` or `scroll` there would stop it pinning.
 */
export type SheetTone = "base" | "lifted";

const SHAPE =
  "relative -mt-8 rounded-t-[2rem] border-t border-black/[0.06] shadow-[0_-24px_48px_-24px_rgba(0,0,0,0.25)] lg:-mt-12 lg:rounded-t-[3rem] dark:border-white/10 dark:shadow-[0_-24px_48px_-20px_rgba(0,0,0,0.9)]";

const TONE: Record<SheetTone | "photo", string> = {
  base: "bg-[#f2f2f0] dark:bg-[#08060e]",
  lifted: "bg-[#e7e6e2] dark:bg-[#110d1d]",
  photo: "",
};

/** The overlap a sheet takes from the section before it: that section's last 2rem (3rem from `lg`) sit under this sheet's corners. */
export function sheetClass(tone: SheetTone | "photo"): string {
  return `${SHAPE} ${TONE[tone]}`;
}

/** The radius alone, for a pinned frame inside a sheet that must round its own backdrop. */
export const SHEET_RADIUS = "rounded-t-[2rem] lg:rounded-t-[3rem]";
