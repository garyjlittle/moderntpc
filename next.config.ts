import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/moderntpc",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
