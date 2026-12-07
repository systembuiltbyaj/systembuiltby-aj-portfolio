import { screens } from "@/components/sections/workflow-screens";
import { counts } from "./build-room-data";

export type ResultScreen = (typeof screens)[number] & { blurb: string };

/**
 * One line per screen for the Results cards, written from what each screenshot
 * shows. Keyed by the screen's label, so the v1 data stays untouched.
 */
export const SCREEN_BLURBS: Record<string, string> = {
  "Monthly Revenue Report": "Monthly revenue and transactions.",
  "Sales Command Center": "Leads, appointments and closed deals.",
  "Post-Purchase Router": "Automated onboarding after payment.",
  "Multi-Path Lead Router": "Routes leads by source and intent.",
  "Funnel Analytics": "Views, opt-ins and funnel drop-off.",
  "Scheduled Content Tasks": "Scheduled LinkedIn post jobs.",
  "Course-Access Automation": "Grants course access on a tag.",
  "Revenue Dashboard": "Revenue and transactions at a glance.",
  "Form → Sheet Sync Suite": "Sends form data to Google Sheets.",
  "Workflow Library": "Central view of active automations.",
  "Webinar Registration & Reminders": "Registration, reminders and follow-ups.",
  "Quiz Result Nurture, 4 Paths": "Follow-up matched to each quiz result.",
  "Onboarding + MOA Follow-Up": "Onboarding and agreement follow-up.",
  "MOA Signed → Tiered Welcome": "A welcome matched to the client's tier.",
  "Purchase Onboarding Router": "Onboards customers after purchase.",
  "Payment Router": "Routes payments, updates contacts.",
  "Course Access + Opportunity Sync": "Keeps access and pipeline in step.",
  "Lead Intake & Assignment": "Captures, assigns and routes leads.",
  "Lead SLA Monitor": "Tracks lead response time vs SLA.",
  "Weekly Lead Report": "Automated weekly lead summary.",
  "AI Contract Review": "AI-assisted contract review.",
  "Batch Order Summary": "Order tracking and status summary.",
  "Customer Change Tracker": "Tracks changes to accounts.",
  "Supplier File Intake": "Collects and organises supplier files.",
  "Employee Onboarding Orchestrator": "Automates new hire setup.",
  "UGC Script Approval": "Script review and approval flow.",
  "UGC Video Scheduling": "Schedules content production.",
};

export const RESULT_SCREENS: ResultScreen[] = screens.map((s) => ({ ...s, blurb: SCREEN_BLURBS[s.label] ?? "" }));

/**
 * Case-insensitive match on the title, the line and the source (so "zapier" or
 * "n8n" finds that tool's builds); extra spaces in the query are ignored.
 */
export function matchScreens(query: string): ResultScreen[] {
  const q = query.trim().replace(/\s+/g, " ").toLowerCase();
  if (!q) return RESULT_SCREENS;
  return RESULT_SCREENS.filter((s) => `${s.label} ${s.blurb} ${s.url}`.toLowerCase().includes(q));
}

export type StatIcon = "bars" | "people" | "bolt" | "layers";

/**
 * The four pills under the Results title. Each figure is either read off a
 * screenshot on this page or counted from the site's data (AJ approved these
 * on 2026-12-07 in place of the mockup's unverified figures).
 */
export const RESULT_STATS: { value: string; label: string; icon: StatIcon }[] = [
  // revenue-report.webp: a client's GoHighLevel dashboard, July 2026.
  { value: "₱917K", label: "Client revenue tracked, 1 month", icon: "bars" },
  // funnel-analytics.webp: unique website views.
  { value: "2.61K", label: "Site visitors tracked", icon: "people" },
  { value: String(counts().walkthroughs), label: "Video walkthroughs", icon: "bolt" },
  { value: String(screens.length), label: "Real build screens", icon: "layers" },
];
