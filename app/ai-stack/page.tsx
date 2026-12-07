import type { Metadata } from "next";
import { SitePage } from "@/app/v3/site-page";

export const metadata: Metadata = {
  title: "AI Stack: The Claude Code Skills AJ Builds With",
  description:
    "The Claude Code skills and frameworks AJ Bactad uses to ship automations, funnels and AI systems: Superpowers, Agent Skills, Claude Mem, HyperFrames, Playwright, Supabase, Stripe and more.",
  alternates: { canonical: "/ai-stack" },
};

export default function AiStackPage() {
  return <SitePage section="stack" />;
}
