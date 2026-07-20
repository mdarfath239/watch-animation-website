import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve frames from public/frames - already handled by Next.js static serving
  // Optimize images for the macro band
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
