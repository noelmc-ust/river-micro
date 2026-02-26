/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/auth/:path*',
        destination: 'http://localhost:4001/api/auth/:path*', // Auth Service
      },
      {
        source: '/api/shop/:path*',
        destination: 'http://localhost:4002/api/shop/:path*', // Shop Service
      },
      {
        source: '/api/admin/:path*',
        destination: 'http://localhost:4003/api/admin/:path*', // Admin Service
      },
    ];
  },
};

export default nextConfig;