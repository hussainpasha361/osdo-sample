import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  devIndicators: false,
  images: { formats: ["image/avif", "image/webp"] },
  // Earlier URLs keep working: Work became Projects, Studio became Office.
  async redirects() {
    return [
      { source: "/work", destination: "/projects", permanent: true },
      { source: "/work/:slug", destination: "/projects/:slug", permanent: true },
      { source: "/studio", destination: "/office", permanent: true },
    ];
  },
};

export default nextConfig;
