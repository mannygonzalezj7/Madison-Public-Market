import type { MetadataRoute } from "next";
import { merchants } from "@/content/merchants";
import { absoluteUrl } from "@/lib/seo";

const STATIC_ROUTES: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.9 },
  { path: "/merchants", changeFrequency: "weekly", priority: 0.95 },
  { path: "/events", changeFrequency: "weekly", priority: 0.9 },
  { path: "/farmers-market", changeFrequency: "weekly", priority: 0.9 },
  { path: "/hours", changeFrequency: "weekly", priority: 0.85 },
  { path: "/donate", changeFrequency: "monthly", priority: 0.8 },
  { path: "/jobs", changeFrequency: "weekly", priority: 0.8 },
  { path: "/coming-soon", changeFrequency: "weekly", priority: 0.75 },
  { path: "/merchants/interest", changeFrequency: "monthly", priority: 0.75 },
  { path: "/merchants/faq", changeFrequency: "monthly", priority: 0.65 },
  { path: "/artwork", changeFrequency: "monthly", priority: 0.7 },
  {
    path: "/artwork/first-street-gallery",
    changeFrequency: "monthly",
    priority: 0.65,
  },
  {
    path: "/artwork/winter-art-market",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  { path: "/movienight", changeFrequency: "weekly", priority: 0.7 },
  {
    path: "/vending-at-farmers-market",
    changeFrequency: "monthly",
    priority: 0.65,
  },
  { path: "/our-leadership", changeFrequency: "monthly", priority: 0.6 },
  { path: "/history", changeFrequency: "yearly", priority: 0.55 },
  { path: "/guiding-principles", changeFrequency: "yearly", priority: 0.5 },
  { path: "/download", changeFrequency: "monthly", priority: 0.55 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Omit lastmod. A single build timestamp would claim every page changed
  // on each deploy. Individual event pages do not exist, so they are not listed.
  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: absoluteUrl(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const merchantEntries = merchants.map((merchant) => ({
    url: absoluteUrl(`/merchants/${merchant.slug}`),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticEntries, ...merchantEntries];
}
