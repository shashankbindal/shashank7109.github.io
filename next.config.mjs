/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep the live development assets separate from production builds.
  // Next dev and next build can otherwise overwrite each other's CSS chunks.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  productionBrowserSourceMaps: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  webpack: (config, { dev }) => {
    // Disable source maps entirely in production
    if (!dev) {
      config.devtool = false;
    }
    return config;
  },
};

export default nextConfig;
