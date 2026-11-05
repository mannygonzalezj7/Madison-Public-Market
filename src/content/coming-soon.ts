/**
 * Coming Soon — https://madisonpublicmarket.org/coming-soon/
 */

export const comingSoonPageMeta = {
  title: "Coming Soon Merchants | Madison Public Market",
  description:
    "See who’s coming next to Madison Public Market Main Hall — upcoming permanent merchants joining Madison, WI’s year-round indoor market.",
} as const;

export const comingSoon = {
  title: "More Merchants Coming Soon to Main Hall",
  merchants: [
    { name: "Little Tibet Kitchenette", season: "November 2026" },
    { name: "Crepuw", season: "Winter 2026/27" },
    { name: "Market Bar", season: "Winter 2026/27" },
    { name: "Can D", season: "Winter 2026/27" },
  ],
  image: {
    src: "/images/merchants/cards/coming-soon-little-tibet.jpg",
    alt: "Little Tibet Kitchenette food and branding",
  },
  directoryCta: {
    label: "Merchant Directory",
    href: "/merchants",
  },
} as const;
