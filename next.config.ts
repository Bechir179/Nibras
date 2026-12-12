import type { NextConfig } from "next";

// Static export: the site builds to plain HTML in /out and can be hosted anywhere
// (Netlify, Vercel, GitHub Pages, any shared host).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
