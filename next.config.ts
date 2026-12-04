import type { NextConfig } from 'next';

// Static export: `npm run build` writes a plain static site to `out/`,
// ready for Firebase Hosting, GitHub Pages, Netlify or any static host.
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
