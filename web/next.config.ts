import type { NextConfig } from "next";

const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL) : null;

const nextConfig: NextConfig = {
  // Store and promotion pictures come from our own public storage bucket, and only from there.
  images: {
    remotePatterns: supabase ? [new URL("/storage/v1/object/public/media/**", supabase)] : [],
    dangerouslyAllowLocalIP: supabase?.hostname === "127.0.0.1", // only the local stand-in (npm run dev:local)
  },
  // Pictures are uploaded through a server action (lib/admin/media.ts checks the type and size).
  experimental: { serverActions: { bodySizeLimit: "4.2mb" } },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    // The app lives in web/; do not pick up lockfiles from parent folders.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
