/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: true,
  },
  matcher: [
    "/api/users/:path*",
    "/api/games/:path*",
    "/api/platforms/:path*",
    "/api/categories/:path*"
  ]
};

module.exports = nextConfig;
