import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { filterFromPath, metaFor, pathFor } from "@/app/v3/build-room-filter";
import { SitePage } from "@/app/v3/site-page";
import { cleanSegments } from "@/app/v2/v2-route";

type Props = { params: Promise<{ path?: string[] }> };

/** Rejects anything cleanSegments would drop, so junk URLs 404 instead of duplicating a view. */
async function resolvePath(params: Props["params"]) {
  const { path = [] } = await params;
  const clean = cleanSegments(path);
  if (clean.length !== path.length || clean.some((p, i) => p !== path[i])) notFound();
  return clean;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = await resolvePath(params);
  const filter = filterFromPath(path);
  return { ...metaFor(filter), alternates: { canonical: pathFor(filter) } };
}

export default async function LiveSystemPage({ params }: Props) {
  await resolvePath(params);
  return <SitePage section="builds" />;
}
