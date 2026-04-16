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
        hostname: 'hote-templates.bibekthapa10.com.np',
      },
      {
        protocol: 'http',
        hostname: 'hote-templates.bibekthapa10.com.np',
      },
    ],
  },

  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://hote-templates.bibekthapa10.com.np/api/:path*",
      },
    ];
  },
};

export default nextConfig;