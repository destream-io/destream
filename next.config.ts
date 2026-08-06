import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "archive.org" },
      { protocol: "https", hostname: "memedepot.com" },
    ],
  },
};

export default nextConfig;
