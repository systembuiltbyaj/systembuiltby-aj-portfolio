import type { Metadata } from "next";
import { SitePage } from "@/app/v3/site-page";

export const metadata: Metadata = {
  title: "About AJ Bactad",
  description:
    "AJ Bactad spent three years in eCommerce operations, handling Team Lead and Purchasing Manager responsibilities, and now builds GoHighLevel, n8n and AI automation systems. Process first, tools second.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <SitePage section="about" />;
}
