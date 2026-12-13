import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  output: "standalone", // minimal self-contained server for the Docker image
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Routes renamed to match the navigation labels; keep old links working.
  async redirects() {
    return [
      { source: "/ecosystem", destination: "/businesses", permanent: true },
      { source: "/ecosystem/:slug", destination: "/businesses/:slug", permanent: true },
      { source: "/services", destination: "/solutions", permanent: true },
    ];
  },
  // quality 85 is used by the home background
  images: { qualities: [75, 85] },
  async headers() {
    return [
      {
        // nosniff everywhere except optimized images: some filesystems (FAT/exFAT) can make cached images lose their
        // content-type, and nosniff would then stop the browser from recognising them.
        source: "/((?!_next/image).*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
