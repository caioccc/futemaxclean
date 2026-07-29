import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.VERCEL ? undefined : "standalone",
  env: {
    FUTEMAX_BASE_URL: process.env.FUTEMAX_BASE_URL,
  },
};

export default nextConfig;
