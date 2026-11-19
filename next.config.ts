import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        hostname: "z-cdn.chatglm.cn",
        pathname: "/image-search-mcp/**",
      },
    ],
  },
};

export default nextConfig;
