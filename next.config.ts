import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    // The root layout lives under app/[lang], so addresses that don't exist use app/global-not-found.tsx
    globalNotFound: true,
    optimizePackageImports: ['lucide-react', '@tiptap/react', '@tiptap/starter-kit'],
  },
};

export default nextConfig;
