import type { NextConfig } from "next";
import { variantWidths } from "./src/lib/image-variants";

const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    imageSizes: variantWidths.filter((width) => width < 640),
    deviceSizes: variantWidths.filter((width) => width >= 640),
  },
  agentRules: false,
  devIndicators: false,
  experimental: {
    turbopackFileSystemCacheForDev: false,
    agentUpgrade: false,
  },
};

export default nextConfig;
