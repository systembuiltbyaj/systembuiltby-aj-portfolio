import type { Metadata } from "next";
import { SitePage } from "@/app/v3/site-page";

export const metadata: Metadata = {
  title: "Credentials: HighLevel Certified Admin and 43 Certifications",
  description:
    "AJ Bactad's 43 verified certifications across GoHighLevel, n8n, Claude and Zapier, including HighLevel Certified Admin (Tier 3) and Automation Builder.",
  alternates: { canonical: "/credentials" },
};

export default function CredentialsPage() {
  return <SitePage section="credentials" />;
}
