import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    unoptimized: true,
    domains: ["images.unsplash.com", "plus.unsplash.com"],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
