/** @type {import('next').NextConfig} */
const nextConfig = {
  // better-sqlite3 native modülü sunucu tarafında paketlenmeden kullanılır
  experimental: { serverComponentsExternalPackages: ["better-sqlite3"] },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
    ];
  },
};
export default nextConfig;
