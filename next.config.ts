import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    // Photos are already resized/compressed in public/images. Serving them as-is avoids
    // Cloudflare Images (a separate, potentially paid service) on Workers.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  async redirects() {
    // Paths without a language prefix go to the English version.
    return [
      { source: "/", destination: "/en", permanent: false },
      ...["products", "about", "gallery", "contact", "privacy-policy"].map((p) => ({
        source: `/${p}/:rest*`,
        destination: `/en/${p}/:rest*`,
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;

// Gives `next dev` access to Cloudflare bindings (OpenNext). Limited to dev so production
// builds do not start the local Cloudflare runtime; the site does not use bindings itself.
if (process.env.NODE_ENV === "development") {
  initOpenNextCloudflareForDev();
}
