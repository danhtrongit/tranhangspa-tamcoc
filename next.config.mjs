// Same address as site.writeReviewUrl in src/data/site.ts (this file cannot import TypeScript).
const WRITE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJ566ROeF7NjERRNtHkUIHnrg";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Only frame-ancestors: a script policy would break the Google tag and Next's inline scripts.
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // lets several dev servers run side by side during development
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Emit a self-contained server bundle for Docker/VPS deploys (.next/standalone)
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // File names have no hash: when a photo changes, save it under a new name.
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=31536000" }],
      },
    ];
  },
  async redirects() {
    return [
      // Printed on the QR card at the spa. Temporary, so phones never cache an old target.
      { source: "/review", destination: WRITE_REVIEW_URL, permanent: false },
      { source: "/:locale(en|vi|de|fr|es)/review", destination: WRITE_REVIEW_URL, permanent: false },
    ];
  },
};

export default nextConfig;
