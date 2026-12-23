
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permit testing the development server from devices on the local network.
  allowedDevOrigins: ["192.168.0.11"],

  images: {
    qualities: [70, 75],
  },

  experimental: {
    agentFeedback: true,
  },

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
};

export default nextConfig;
