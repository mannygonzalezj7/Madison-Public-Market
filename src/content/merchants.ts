import { merchantDetails } from "@/content/merchant-details";

/**
 * Merchants page content from https://madisonpublicmarket.org/our-merchants/
 * Stall assignments from Airtable ZebraDog share
 * (Suite Number from Lease Signing Info):
 * https://airtable.com/app8rkw4mK2Q0mv0G/shry64VObJuMqc98O/tbl8L0qkFP4w6cXC3
 */

export const merchantsPageMeta = {
  title: "Our Merchants | Madison Public Market",
  description:
    "Meet Madison Public Market merchants — local food, drinks, shopping, and family businesses at 202 N. First St. Browse the interactive Main Hall map.",
} as const;

export const merchantsHero = {
  title: "Merchants",
  subtitle: "Discover Your New Favorite Businesses At The Market",
  image: {
    src: "/images/merchants/hero-hall.webp",
    alt: "Shoppers and vendors inside Madison Public Market hall",
  },
} as const;

export const merchantsComingSoon = {
  title: "Coming Soon",
  headline: "The market continues to grow!",
  body: "The Madison Public Market is actively working with new businesses on lease signing and construction! Check out our coming soon page to learn about new permanent merchants",
  cta: { label: "Upcoming merchants", href: "/coming-soon" },
  image: {
    src: "/images/donate/mural.webp",
    alt: "Community mural at Madison Public Market",
  },
} as const;

export type MerchantCategory = "food" | "bar" | "shopping" | "family";

export type Merchant = {
  slug: string;
  name: string;
  image: { src: string; alt: string };
  categories: MerchantCategory[];
  /** Primary stall id matching market-map.ts hotspot ids */
  stallId: string | null;
  /** Extra stall ids when a merchant spans multiple suites */
  stallIds?: string[];
  about?: string | null;
  location?: string | null;
  hours?: string[];
  /** Hours shown on the directory cards — live /our-merchants/ listing */
  directoryHours?: string[];
  website?: string;
  gallery?: { src: string; alt: string }[];
  social?: {
    instagram?: string;
    facebook?: string;
    google?: string;
  };
};

export function getMerchantHref(slug: string) {
  return `/merchants/${slug}`;
}

export function getMerchantStallIds(merchant: Merchant): string[] {
  const ids = [...(merchant.stallIds ?? [])];
  if (merchant.stallId && !ids.includes(merchant.stallId)) {
    ids.unshift(merchant.stallId);
  }
  return ids;
}

export function getMerchantBySlug(slug: string): Merchant | undefined {
  const base = merchants.find((merchant) => merchant.slug === slug);
  if (!base) return undefined;

  const details = merchantDetails[slug];
  return {
    ...base,
    ...details,
    name: details?.displayName ?? base.name,
    location:
      details?.location ??
      base.location ??
      base.stallId ??
      null,
  };
}

export function getMerchantsWithDetails(): Merchant[] {
  return merchants
    .map((merchant) => getMerchantBySlug(merchant.slug))
    .filter((merchant): merchant is Merchant => Boolean(merchant));
}

/** Card/grid image — directory logo from live /our-merchants/ */
export function getMerchantCardImage(merchant: Merchant) {
  return merchant.image;
}

/** Detail page hero — first gallery image from the live merchant page */
export function getMerchantHeroImage(merchant: Merchant) {
  return merchant.gallery?.[0] ?? merchant.image;
}

export const merchantCategories: { id: MerchantCategory; label: string }[] = [
  { id: "food", label: "Food" },
  { id: "bar", label: "Bar" },
  { id: "shopping", label: "Shopping" },
  { id: "family", label: "Family" },
];

/** Directory order — food then retail (matches /our-merchants/) */
export const merchantDirectoryOrder = [
  "the-chowpati",
  "cervato-wine-bar",
  "caracas-empanadas-y-mas",
  "cinn-city-smash",
  "melly-mells",
  "cervato-pizza",
  "chocolate-shoppe-ice-cream",
  "unique-hair-accessories-more",
  "ancestral-tribe-custom-apparel",
  "love-u-madison",
  "isthmus-yarns",
  "qbs-magnetic-creations",
  "the-greenery",
  "caed-confections",
  "fortune-favors",
  "artworking",
] as const;

export function getAdjacentMerchants(slug: string): {
  previous: Merchant;
  next: Merchant;
} | null {
  const ordered = merchantDirectoryOrder
    .map((id) => getMerchantBySlug(id))
    .filter((merchant): merchant is Merchant => Boolean(merchant));

  const index = ordered.findIndex((merchant) => merchant.slug === slug);
  if (index === -1 || ordered.length < 2) return null;

  const previous =
    ordered[(index - 1 + ordered.length) % ordered.length] ?? ordered[0];
  const next = ordered[(index + 1) % ordered.length] ?? ordered[0];
  return { previous, next };
}

export const merchants: Merchant[] = [
  {
    slug: "the-chowpati",
    name: "The Chowpati",
    image: {
      src: "/images/merchants/the-chowpati/Chowpati-1.jpg",
      alt: "The Chowpati logo",
    },
    categories: ["food"],
    stallId: "540",
    location: "540",
        directoryHours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 11:00am - 8:00pm",
      "Sunday: 11:00am - 7:00pm",
    ],
  },
  {
    slug: "cervato-wine-bar",
    name: "Cervato Wine and Tapas",
    image: {
      src: "/images/merchants/cervato-wine-bar/Logo-1.png",
      alt: "Cervato Wine and Tapas logo",
    },
    categories: ["bar", "food"],
    stallId: "470",
    location: "470",
        directoryHours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 11:00am - 8:00pm",
      "Sunday: 11:00am - 7:00pm",
    ],
  },
  {
    slug: "caracas-empanadas-y-mas",
    name: "Caracas Empanadas Y Más",
    image: {
      src: "/images/merchants/caracas-empanadas-y-mas/thumbnail.webp",
      alt: "Caracas Empanadas Y Más logo",
    },
    categories: ["food"],
    stallId: "560",
    location: "560",
        directoryHours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 7:00pm",
    ],
  },
  {
    slug: "cinn-city-smash",
    name: "Cinn City Smash",
    image: {
      src: "/images/merchants/cinn-city-smash/logo1.webp",
      alt: "Cinn City Smash logo",
    },
    categories: ["food"],
    stallId: "550",
    location: "550",
        directoryHours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 11:00am - 7:00pm",
    ],
  },
  {
    slug: "melly-mells",
    name: "Melly Mell's",
    image: {
      src: "/images/merchants/melly-mells/mellylogo.jpg",
      alt: "Melly Mell's logo",
    },
    categories: ["food"],
    stallId: "510",
    location: "510",
        directoryHours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 7:00pm",
    ],
  },
  {
    slug: "cervato-pizza",
    name: "Cervato Pizza",
    image: {
      src: "/images/merchants/cervato-pizza/logo.png",
      alt: "Cervato Pizza logo",
    },
    categories: ["food"],
    stallId: null,
    location: "460 Stony Road",
    directoryHours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 7:00pm",
    ],
  },
  {
    slug: "chocolate-shoppe-ice-cream",
    name: "Chocolate Shoppe Ice Cream",
    image: {
      src: "/images/merchants/chocolate-shoppe-ice-cream/Logo-transparent-2.webp",
      alt: "Chocolate Shoppe Ice Cream logo",
    },
    categories: ["food", "family"],
    stallId: "240",
    location: "240",
        directoryHours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 11:00am - 8:00pm",
      "Sunday: 11:00am - 7:00pm",
    ],
  },
  {
    slug: "unique-hair-accessories-more",
    name: "Unique Hair Accessories & More",
    image: {
      src: "/images/merchants/unique-hair-accessories-more/logo.webp",
      alt: "Unique Hair Accessories & More logo",
    },
    categories: ["shopping"],
    stallId: "310",
    location: "310",
        directoryHours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 7:00pm",
    ],
  },
  {
    slug: "ancestral-tribe-custom-apparel",
    name: "Ancestral Tribe",
    image: {
      src: "/images/merchants/ancestral-tribe-custom-apparel/Logo-Ancestral-Tribe-Custom-Apparel.png",
      alt: "Ancestral Tribe logo",
    },
    categories: ["shopping"],
    stallId: "310",
    location: "310",
        directoryHours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 7:00pm",
    ],
  },
  {
    slug: "love-u-madison",
    name: "Love U Madison",
    image: {
      src: "/images/merchants/love-u-madison/LOGO-love-u-madison.webp",
      alt: "Love U Madison logo",
    },
    categories: ["shopping", "family"],
    stallId: "720",
    location: "720 & 730",
        directoryHours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 6:00pm",
    ],
  },
  {
    slug: "isthmus-yarns",
    name: "Isthmus Yarns",
    image: {
      src: "/images/merchants/isthmus-yarns/isthmus-yarns-small-square-e1785084184133.webp",
      alt: "Isthmus Yarns logo",
    },
    categories: ["shopping"],
    stallId: "210",
    location: "210",
        directoryHours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 7:00pm",
    ],
  },
  {
    slug: "qbs-magnetic-creations",
    name: "QB's Magnetic Creations",
    image: {
      src: "/images/merchants/qbs-magnetic-creations/logo-new-black.jpg",
      alt: "QB's Magnetic Creations logo",
    },
    categories: ["shopping", "family"],
    stallId: "320",
    location: "320",
    directoryHours: [
      "Wednesday - Friday: 5:00pm - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 5:00pm",
    ],
  },
  {
    slug: "the-greenery",
    name: "The Greenery",
    image: {
      src: "/images/merchants/the-greenery/TheGreeneryWI.webp",
      alt: "The Greenery logo",
    },
    categories: ["shopping"],
    stallId: "230",
    location: "230",
    directoryHours: [
      "Wednesday - Friday: 5:00pm - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 5:00pm",
    ],
  },
  {
    slug: "caed-confections",
    name: "Caed Confections",
    image: {
      src: "/images/merchants/caed-confections/caed-text-leaves-1.png",
      alt: "Caed Confections logo",
    },
    categories: ["shopping"],
    stallId: "220",
    location: "220",
        directoryHours: [
      "Wednesday - Friday: 5:00pm - 8:00pm",
      "Saturday: 9:00am - 8:00pm",
      "Sunday: 11:00am - 5:00pm",
    ],
  },
  {
    slug: "fortune-favors",
    name: "Fortune Favors",
    image: {
      src: "/images/merchants/fortune-favors/Fortune-Favors-500-x-415-px.png",
      alt: "Fortune Favors logo",
    },
    categories: ["shopping"],
    stallId: "580",
    location: "580",
    directoryHours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 6:00pm",
      "Sunday: 10:00am - 4:00pm",
    ],
  },
  {
    slug: "artworking",
    name: "Artworking Vending",
    image: {
      src: "/images/merchants/artworking/artworking-logo.webp",
      alt: "ArtWorking logo",
    },
    categories: ["shopping", "family"],
    stallId: "Artworking",
    location: "810-A",
        directoryHours: [
      "Artworking Vending is available whenever the Madison Public Market is open!",
    ],
  },
];

/** Default merchant shown in map info panel (Figma prototype uses Cinn City Smash) */
export const defaultMapMerchantSlug = "cinn-city-smash";

