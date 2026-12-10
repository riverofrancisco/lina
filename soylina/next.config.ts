import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [64, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/home/events",
        destination: "/fechas",
        permanent: true,
      },
      {
        source: "/home/gallery",
        destination: "/galeria",
        permanent: true,
      },
      {
        source: "/home/contact",
        destination: "/contratar",
        permanent: true,
      },
      {
        source: "/socialmedia",
        destination: "/links",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
