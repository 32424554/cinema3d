/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/cinema3d',
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
