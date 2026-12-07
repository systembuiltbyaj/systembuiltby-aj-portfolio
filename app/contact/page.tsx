import type { Metadata } from "next";
import { SitePage } from "@/app/v3/site-page";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free 30-minute call with AJ Bactad to map which of your business processes are worth automating, or message him on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <SitePage section="contact" />;
}
