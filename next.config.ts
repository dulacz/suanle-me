import type { NextConfig } from "next";

// STATIC_EXPORT=1 writes a static site to out/ for any static host. BASE_PATH (e.g. /suanle) serves it under a
// sub-path of another site; BUILD_ID pins the build ID so rebuilding the same source gives identical files.
const staticExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  generateBuildId: async () => process.env.BUILD_ID ?? null,
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "recharts"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
    ];
  },
};

// A static export has no server to send headers; the host sets them.
if (staticExport) {
  delete nextConfig.headers;
  nextConfig.output = "export";
  nextConfig.trailingSlash = true;
}

export default nextConfig;
