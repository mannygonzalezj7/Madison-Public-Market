/**
 * Vending at Farmers’ Market — https://madisonpublicmarket.org/vending-at-farmers-market/
 */

export const vendingFarmersMarketPageMeta = {
  title: "Vending at Farmers Market | Madison Public Market",
  description:
    "Apply to vend at the Madison Public Farmers’ Market — every Wednesday 4–7 p.m. Next season November 4–December 30.",
} as const;

export const vendingFarmersMarket = {
  title: "Farmers' Market Vending",
  subtitle: "Learn more about vending at the Madison Public Farmers' Market",
  headline: "Learn more about vending at the Madison Public Farmers' Market",
  image: {
    src: "/images/merchants/amber-bottles.jpg",
    alt: "Close-up of amber bottles of Wisconsin maple syrup",
  },
  contentImage: {
    src: "/images/events/current/vending-booth.webp",
    alt: "Bottle display at a vendor booth inside Madison Public Market",
  },
  paragraphs: [
    "The Madison Public Farmers Market brings together the best of Wisconsin’s local farmers, food producers, artists, and makers for a vibrant weekly shopping experience at Madison Public Market.",
    "Held every Wednesday from 4–7 p.m., this year-round indoor market celebrates locally grown, raised, produced, and handcrafted goods while creating a welcoming space for the community to shop small, discover something new, and connect with the people behind the products.",
    "Join us for our next season, November 4–December 30, just in time for the most festive shopping season of the year! From unique, locally made gifts and handcrafted treasures to specialty foods and seasonal favorites, the market is a place for shoppers to find something truly special while supporting Wisconsin businesses.",
    "Whether you’re an established business or just getting started, we invite you to be part of this exciting season and help make the Madison Public Farmers Market a holiday destination for our community. There’s no better time to get involved, share what you create, and be part of something growing right here in Madison!",
    "Teen entrepreneurs are welcome and encouraged!",
  ],
  guidelines: {
    title: "Review farmers' market guidelines before applying",
    buttons: [
      {
        label: "Nov – Dec 2026 Guidelines",
        href: "/docs/farmers-market-vendor-guide-nov-dec-26.pdf",
      },
      {
        label: "Jan – Feb 2027 guidelines",
        href: "/docs/farmers-market-vendor-guide-jan-feb-27.pdf",
      },
    ],
  },
  apply: {
    title: "Fill out an application for the Jan – Feb farmers' market today!",
    label: "Apply today",
    href: "https://airtable.com/appmhsRHXEF5SCjF5/pagQ7EYzmFJhKaZcH/form",
  },
} as const;
