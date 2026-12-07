/**
 * Copy for the Live System / Build Room views, in a plain module (no "use client") so
 * server pages can read it too, e.g. for per-filter titles and descriptions. The
 * builds themselves stay in their client data files.
 */

export const AUTOMATION_STACKS = [
  { id: "client", label: "GHL Project", accent: "#f4b11a", blurb: "Real client builds — planning and funnel setup through CRM automation, testing and handover. Each one is designed around an actual business process, not a demo." },
  { id: "motion", label: "Motion Presentations", accent: "#f4b11a", blurb: "Short motion case studies of the custom websites. Each one walks through a build screen by screen, the way a visitor would see it." },
  { id: "n8n", label: "N8N Project", accent: "#EA4B71", blurb: "n8n experiments for heavier logic — API integrations, data transformation, AI workflows and scalable self-hosted orchestration." },
  { id: "ghl", label: "GHL Test Project", accent: "#5B9DF9", blurb: "GoHighLevel walkthroughs covering funnels, workflows, pipelines, calendars, subaccounts and reusable snapshots for service businesses and agencies." },
  { id: "zapier", label: "Zapier Test Project", accent: "#FF8A3D", blurb: "Zapier automations connecting forms, email, Slack, Discord, Sheets and CRMs — multi-step workflows, webhooks, filters, paths and reliable data routing." },
  { id: "claude", label: "Claude Test Project", accent: "#D97757", blurb: "Claude-powered builds for research, content systems, documentation, knowledge management and AI-assisted workflows that support real operations." },
] as const;

export type StackId = (typeof AUTOMATION_STACKS)[number]["id"];

/** The three kinds of work, as the Live System chooser has always described them. */
export const KIND_BLURBS = {
  funnels: "What the customer clicks through. Opt-ins, webinars and booking funnels built in GoHighLevel, plus custom-coded sites.",
  automations: "What runs underneath. GHL workflows, n8n, APIs and AI chasing leads at 2am, recorded end to end with nothing edited out.",
  apps: "What I ship under my own name. The AJ Automate apps: the Learning Hub is live and free, Creative Studio and Call Assist are coming soon.",
} as const;

export const FUNNELS_BLURB = "Opt-ins, webinars, applications and core offers built in GoHighLevel for real clients. Every one opens live.";
export const WEBSITES_BLURB = "Concept builds, one per industry, coded from scratch for when a brand needs more than a page builder allows.";
