import type { NextConfig } from "next";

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
    return [
      { source: "/join", destination: "/apply", statusCode: 301 },
      { source: "/about", destination: "/", statusCode: 301 },
      { source: "/privacy", destination: "/", statusCode: 301 },
      { source: "/terms", destination: "/", statusCode: 301 },
      { source: "/use-cases", destination: "/", statusCode: 301 },
    ];
  },
};

export default nextConfig;
