import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "next-auth.js.org",
        pathname: "/img/**", // Allow all images in /img/
      },
    ],
  },
};

export default nextConfig;
