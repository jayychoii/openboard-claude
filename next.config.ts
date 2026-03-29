import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@excalidraw/excalidraw"],
  devIndicators: false,
  output: "standalone",
};

export default nextConfig;
