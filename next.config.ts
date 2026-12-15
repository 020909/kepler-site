import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // /check reads its precomputed reports from disk at request time for datasets not prerendered.
  outputFileTracingIncludes: { '/check/**': ['./content/check/**/*'] },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    // Browsers and the CDN keep everything under public/media for a year, which protects the free bandwidth tier.
    // The catch: a browser that has a file will not ask for it again, so a changed capture or video needs a NEW
    // file name (thennow-2.mp4), not an overwrite, or returning visitors keep the old one.
    return [
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  async redirects() {
    // 301 on purpose: the production check for retired URLs asks for 301 (see commit 1934354).
    return [
      { source: "/blog", destination: "/research", statusCode: 301 },
      { source: "/blog/:slug", destination: "/research/:slug", statusCode: 301 },
      { source: "/join", destination: "/careers", statusCode: 301 },
      { source: "/updates", destination: "/changelog", statusCode: 301 },
      { source: "/about", destination: "/company", statusCode: 301 },
      { source: "/use-cases", destination: "/product", statusCode: 301 },
      // The beta is public: no email or form before the download.
      { source: "/apply", destination: "/download", statusCode: 301 },
    ];
  },
};

export default withBotId(nextConfig);
