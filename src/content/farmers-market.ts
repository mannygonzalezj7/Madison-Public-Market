/**
 * Farmers’ Market — https://madisonpublicmarket.org/madison-public-farmers-market/
 */

export const farmersMarketPageMeta = {
  title: "Madison Public Farmers' Market | Madison Public Market",
  description:
    "Shop Madison’s indoor Wednesday Farmers’ Market (4–7 PM) at TruStage MarketReady Hall — fresh Wisconsin produce, specialty foods, art, and crafts. Free admission at 202 N. First St.",
} as const;

export const farmersMarket = {
  title: "Madison Public Farmers' Market",
  schedule: "Every Wednesday | 4:00 PM – 7:00 PM",
  location: "TruStage MarketReady Hall at Madison Public Market",
  image: {
    src: "/images/farmers-market/hero-hall.webp",
    alt: "Vendors and shoppers at the Madison Public Farmers’ Market",
  },
  contentImage: {
    src: "/images/farmers-market/hall-visitors.webp",
    alt: "Visitors chatting inside Madison Public Market",
  },
  intro:
    "Every Wednesday from 4:00 PM to 7:00 PM, the Madison Public Market transforms the TruStage MarketReady Hall into a bustling farmers’ market. Featuring a wide assortment of vendors—from fresh produce and specialty foods to art and handicrafts—there is always something new to discover.",
  highlights: [
    "Fresh Local Produce: greens, vegetables, and farm-fresh staples.",
    "Specialty Foods: Artisan bakes, gourmet treats, and prepared eats.",
    "Art & Crafts: Unique handmade goods and artwork from local creators.",
  ],
  admission: "Admission: Free & open to the public",
  vendorSeasonLabel: "Nov 4 – Dec 30 Vendors",
  vendors: [
    "Stella's Bakery",
    "Especially Stroopwafels",
    "Lo Farms",
    "The Duncan",
    "Unique Hair Accessories & More",
    "Airjoe",
    "Altered Perfection Ceramics",
    "Amsterdam Madison",
    "Muskuy C.E.",
    "Botanifresh",
    "Capri Cheese",
    "Creative Juice",
    "Dame Good Crafts",
    "Keller Farms",
    "Prolific Juicery",
    "Getgrubbin",
    "Goldenrod Craft Co",
    "Happy Hooksters",
    "Hayley's Clay Kitchen",
    "Inspired Alchemy",
    "Lily's Magical Treats",
    "Mango Man Cooks!",
    "Maple Bee Acres",
    "Spinning Handiworks",
    "Sweetery 27",
    "Sweetmeat Studio",
    "Tacocat Creations",
    "Telsaan Tea",
    "Uncle Muncle Caramel Corn",
    "Waffle Daddy",
    "Wallflower Market",
    "Woven Wire Jewelry",
    "Yalladips",
  ],
  boothCta: {
    title: "Interested in a booth at the Madison Public Farmers Market?",
    label: "Learn more here",
    href: "/vending-at-farmers-market",
  },
} as const;
