import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
        "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
