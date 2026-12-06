import type { NextConfig } from 'next';

// Firebase App Hosting enables and packages standalone output in its adapter.
// Keep the local build on Next's default output so `npm start` remains useful.
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
