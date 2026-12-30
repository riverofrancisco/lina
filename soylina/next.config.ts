import type { NextConfig } from "next";

const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.supabase.co https://i.ytimg.com https://img.youtube.com https://tiles.openfreemap.org",
  "media-src 'self'",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co https://tiles.openfreemap.org",
  "frame-src https://www.youtube-nocookie.com https://open.spotify.com",
  "worker-src 'self' blob:",
  "child-src blob:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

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
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy,
          },
        ],
      },
    ];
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
      {
        source: "/events",
        destination: "/fechas",
        permanent: true,
      },
      {
        source: "/gallery",
        destination: "/galeria",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/contratar",
        permanent: true,
      },
      {
        source: "/bepartof",
        destination: "/links",
        permanent: true,
      },
      {
        source: "/second",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
