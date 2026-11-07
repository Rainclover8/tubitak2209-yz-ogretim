import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @type {(phase: string) => import('next').NextConfig} */
const nextConfig = (phase) => ({
  // Geliştirme sunucusu (npm run dev) ayrı klasör kullanır: aynı anda "next build" çalışırsa
  // birbirinin dosyalarını bozmasınlar ("Cannot find module './276.js'" hatası).
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  poweredByHeader: false,
  // Site, mobil ağlarda vercel.app engeline karşı Netlify vekili üzerinden de açılır;
  // form (server action) isteklerinin oradan gelmesine izin ver.
  experimental: {
    serverActions: { allowedOrigins: ["*.netlify.app"] },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
});
export default nextConfig;
