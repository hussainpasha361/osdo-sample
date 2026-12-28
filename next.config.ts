import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  devIndicators: false,
  // Resized photographs are kept for a month instead of a minute. A replaced
  // photograph therefore needs a new file name.
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 2678400 },
  // Photographs, textures and drawings stay in a visitor's browser for a week.
  async headers() {
    return [{ source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }] }];
  },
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
