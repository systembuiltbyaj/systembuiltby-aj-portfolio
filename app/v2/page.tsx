import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { V2Content } from "./v2-content";
import { isHomeAtRoot } from "@/lib/site-version";

export const metadata: Metadata = {
  title: "AJ Bactad — v2 preview",
  robots: { index: false, follow: false },
};

/** The rail home is only previewed at /v2 while v1 owns "/"; otherwise "/" is the home. */
export default function V2Page() {
  if (isHomeAtRoot()) permanentRedirect("/");
  return <V2Content />;
}
