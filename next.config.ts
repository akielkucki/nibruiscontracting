import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 90 keeps drywall and paint finishes crisp in the before/after photos.
    qualities: [75, 90],
    // Only the flooring page's placeholder photo is still served from Unsplash.
    // Remove this entry once a real flooring photo replaces it.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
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
