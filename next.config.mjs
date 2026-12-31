/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/sanjaya',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
