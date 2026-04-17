import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
         pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'templates-api.hamroyouthit.com',
      },
      {
        protocol: 'http',
        hostname: 'templates-api.hamroyouthit.com',
      },
    ],
  },

  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://templates-api.hamroyouthit.com/api/:path*",
      },
    ];
  },
};

export default nextConfig;