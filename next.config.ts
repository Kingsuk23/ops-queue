import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    inlineCss: true,
    agentFeedback: false,
  },
  serverExternalPackages: ["drizzle-orm", "@drizzle-team/postgres"],
};

export default nextConfig;
