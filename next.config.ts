import type { NextConfig } from "next";
import { legacyRedirects } from "./src/lib/legacy-redirects";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "madisonpublicmarket.org",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "fiufvuunqtdbqoxhfbyh.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/our-merchants",
        destination: "/merchants",
        permanent: true,
      },
      {
        source: "/our-merchants/",
        destination: "/merchants",
        permanent: true,
      },
      {
        source: "/our-merchants/interest",
        destination: "/merchants/interest",
        permanent: true,
      },
      {
        source: "/our-merchants/interest/",
        destination: "/merchants/interest",
        permanent: true,
      },
      {
        source: "/our-merchants/:slug",
        destination: "/merchants/:slug",
        permanent: true,
      },
      {
        source: "/our-merchants/:slug/",
        destination: "/merchants/:slug",
        permanent: true,
      },
      {
        source: "/artwork-madison-public-market",
        destination: "/artwork",
        permanent: true,
      },
      {
        source: "/artwork-madison-public-market/",
        destination: "/artwork",
        permanent: true,
      },
      {
        source: "/first-street-art-gallery",
        destination: "/artwork/first-street-gallery",
        permanent: true,
      },
      {
        source: "/first-street-art-gallery/",
        destination: "/artwork/first-street-gallery",
        permanent: true,
      },
      {
        source: "/winter-art-market",
        destination: "/artwork/winter-art-market",
        permanent: true,
      },
      {
        source: "/winter-art-market/",
        destination: "/artwork/winter-art-market",
        permanent: true,
      },
      {
        source: "/madison-public-farmers-market",
        destination: "/farmers-market",
        permanent: true,
      },
      {
        source: "/madison-public-farmers-market/",
        destination: "/farmers-market",
        permanent: true,
      },
      {
        source: "/dinner-and-a-movie",
        destination: "/movienight",
        permanent: true,
      },
      {
        source: "/dinner-and-a-movie/",
        destination: "/movienight",
        permanent: true,
      },
      {
        source: "/from-idea-to-reality",
        destination: "/history",
        permanent: true,
      },
      {
        source: "/from-idea-to-reality/",
        destination: "/history",
        permanent: true,
      },
      {
        source: "/vending-at-the-farmers-market",
        destination: "/vending-at-farmers-market",
        permanent: true,
      },
      {
        source: "/vending-at-the-farmers-market/",
        destination: "/vending-at-farmers-market",
        permanent: true,
      },
      ...legacyRedirects,
    ];
  },
};

export default nextConfig;

import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
