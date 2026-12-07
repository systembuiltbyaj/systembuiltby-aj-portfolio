import type { Metadata } from "next";
import { SitePage } from "@/app/v3/site-page";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "What clients say about working with AJ Bactad on GoHighLevel, automation and AI system builds.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return <SitePage section="testimonials" />;
}
