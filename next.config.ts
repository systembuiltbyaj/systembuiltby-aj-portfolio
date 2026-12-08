import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Served as-is: the Hobby plan's Image Optimization quota ran out and every
  // uncached /_next/image request returned 402 (blank images on phones). The
  // files in public/ are already compressed WebP, so resizing bought little.
  images: {
    unoptimized: true,
  },
  // Dev-only design previews: keep them out of every index. A header works on
  // the client-rendered pages too, which can't export route metadata.
  async headers() {
    return ["/preview", "/intro-preview", "/pulse-preview", "/slides-preview"].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }));
  },
};

export default nextConfig;
