import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 90 keeps drywall and paint finishes crisp in the before/after photos.
    qualities: [75, 90],
    // The flooring, electrical and HVAC placeholder photos are still served from Unsplash.
    // Remove this entry once real project photos replace them (lib/images.ts).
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
