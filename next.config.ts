import type { NextConfig } from "next";

// A fully static site: `next build` writes plain HTML/CSS/JS to `out/`.
// Cache Components and Partial Prefetching are not supported with static export.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
