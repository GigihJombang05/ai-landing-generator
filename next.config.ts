import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: "/ai-landing-generator",
  env: {
    NEXT_PUBLIC_GEMINI_MODEL:
      process.env.NEXT_PUBLIC_GEMINI_MODEL ||
      process.env.GEMINI_MODEL ||
      "gemini-3.5-flash-lite",
    NEXT_PUBLIC_GEMINI_FALLBACK_MODELS:
      process.env.NEXT_PUBLIC_GEMINI_FALLBACK_MODELS ||
      process.env.GEMINI_FALLBACK_MODELS ||
      "gemini-2.5-flash,gemini-2.5-flash-lite",
  },
};

export default nextConfig;
