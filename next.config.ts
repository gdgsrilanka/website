import type { NextConfig } from 'next';

// Firebase App Hosting packages the traced standalone server output.
const nextConfig: NextConfig = {
  output: 'standalone',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
