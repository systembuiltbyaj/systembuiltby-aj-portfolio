import { AUTOMATION_STACKS, FUNNELS_BLURB, KIND_BLURBS, WEBSITES_BLURB, type StackId } from "@/app/v2/build-copy";

/**
 * The Build Room's filters and their URLs. Plain module (no "use client") so the
 * server page can read a URL into a filter and title it.
 */
export type Kind = "funnel" | "website" | "automation" | "app";
export type Filter = { kind: Kind | "all"; stack?: StackId };

const STACK_IDS = AUTOMATION_STACKS.map((s) => s.id) as readonly string[];
const isStack = (id: string | undefined): id is StackId => Boolean(id && STACK_IDS.includes(id));

/**
 * `/live-system/<path>` → filter. Behaves as the old views did: unknown tabs and
 * stacks fall back to their parent, and the two moved views keep their old URLs
 * (`funnels/motion` → the Motion stack, `automations/mvp` → Apps).
 */
export function filterFromPath(path: string[]): Filter {
  const [tab, sub] = path;
  if (tab === "apps" || (tab === "automations" && sub === "mvp")) return { kind: "app" };
  if (tab === "funnels" && sub === "motion") return { kind: "automation", stack: "motion" };
  if (tab === "funnels") return { kind: sub === "websites" ? "website" : "funnel" };
  if (tab === "automations") return isStack(sub) ? { kind: "automation", stack: sub } : { kind: "automation" };
  return { kind: "all" };
}

/** Filter → its canonical URL. */
export function pathFor({ kind, stack }: Filter): string {
  switch (kind) {
    case "funnel": return "/live-system/funnels";
    case "website": return "/live-system/funnels/websites";
    case "automation": return stack ? `/live-system/automations/${stack}` : "/live-system/automations";
    case "app": return "/live-system/apps";
    default: return "/live-system";
  }
}

/** Title and description for a filter's URL, built only from existing copy. */
export function metaFor({ kind, stack }: Filter): { title: string; description: string } {
  switch (kind) {
    case "funnel": return { title: "Live GoHighLevel Funnels · The Build Room", description: FUNNELS_BLURB };
    case "website": return { title: "Custom-Coded Websites · The Build Room", description: WEBSITES_BLURB };
    case "automation": {
      const s = AUTOMATION_STACKS.find((x) => x.id === stack);
      return s
        ? { title: `${s.label} Walkthroughs · The Build Room`, description: s.blurb }
        : { title: "Automations & Systems · The Build Room", description: KIND_BLURBS.automations };
    }
    case "app": return { title: "Apps & Products · The Build Room", description: KIND_BLURBS.apps };
    default:
      return {
        title: "The Build Room: GoHighLevel, n8n and AI Automation Builds",
        description:
          "Working systems AJ Bactad has built: GoHighLevel funnels and websites, n8n and Zapier automations, AI agents and full-stack apps, each with a walkthrough video.",
      };
  }
}
