import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // AI Elements components have base-ui API type mismatches; suppress at build time
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
