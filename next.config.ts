import type { NextConfig } from "next";

// Static export: `npm run build` writes plain files to `out/`. The handbook is internal, so it
// must be served behind an access gate (see README.md), never as a public site.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
