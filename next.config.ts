import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.NEXT_PUBLIC_BASE_PATH !== undefined ? {
    output: "export" as const,
    basePath: process.env.NEXT_PUBLIC_BASE_PATH,
    trailingSlash: true,
    images: { unoptimized: true },
  } : {}),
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

