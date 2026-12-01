import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML/CSS/JS to out/, served as is by Vercel.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
