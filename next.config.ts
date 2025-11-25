import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: ['flagcdn.com', 'upload.wikimedia.org'], 
  },
};

export default nextConfig;
