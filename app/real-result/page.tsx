import type { Metadata } from "next";
import { SitePage } from "@/app/v3/site-page";

export const metadata: Metadata = {
  title: "Real Result: Workflow and Pipeline Screens",
  description:
    "Screens from live client systems AJ Bactad built: GoHighLevel workflows, pipelines and automations running in production.",
  alternates: { canonical: "/real-result" },
};

export default function RealResultPage() {
  return <SitePage section="screens" />;
}
