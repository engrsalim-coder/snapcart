import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // to disable devINdicator
  // devIndicators: false,
    experimental: {
    // Remove any global edge runtime if present
    runtime: undefined,
  },
};

export default nextConfig;
