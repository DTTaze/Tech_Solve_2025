import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import path from "path";

const nextIntlPlugin = createNextIntlPlugin();

const nextConfig: NextConfig = {
  pageExtensions: ["tsx", "ts"],
  env: {
    NEXT_PUBLIC_ENV: process.env.NEXT_PUBLIC_ENV || "development",
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${process.env.NESTJS_API_URL || "http://backend:3030"}/api/:path*`,
      },
    ];
  },
};

export default nextIntlPlugin(nextConfig);
