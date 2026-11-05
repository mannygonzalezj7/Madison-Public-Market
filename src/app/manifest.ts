import type { MetadataRoute } from "next";
import { siteMeta } from "@/content/home";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Madison Public Market",
    short_name: "MPM",
    description: siteMeta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#C24F2E",
    lang: "en",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/images/logo-square.webp",
        sizes: "704x704",
        type: "image/webp",
        purpose: "any",
      },
      {
        src: "/images/logo-square.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
