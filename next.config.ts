import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // 301 on purpose: the production check for retired URLs asks for 301 (see commit 1934354).
    return [
      { source: "/blog", destination: "/research", statusCode: 301 },
      { source: "/blog/:slug", destination: "/research/:slug", statusCode: 301 },
      { source: "/apply", destination: "/careers", statusCode: 301 },
      { source: "/join", destination: "/careers", statusCode: 301 },
      { source: "/updates", destination: "/changelog", statusCode: 301 },
      { source: "/about", destination: "/company", statusCode: 301 },
      { source: "/use-cases", destination: "/product", statusCode: 301 },
    ];
  },
};

export default withBotId(nextConfig);
