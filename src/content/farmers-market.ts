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
  sponsor:
    "Nov-Dec Sponsor: Thank you to The Duncan for supporting the farmers, makers, and entrepreneurs who help make Wednesdays at the Market special.",
  sponsorHref: "http://theduncanmadison.com/",
  vendorSeasonLabel: "Nov 4 – Dec 30 Vendors",
  vendorNote: "Vendor participation may vary each week.",
  vendorGroups: [
    {
      title: "Farmers and Staple Food Providers",
      vendors: [
        "Air Joe Farms",
        "Capri Cheese",
        "Keller Farms",
        "Lo Farms",
        "Maple Bee Acres",
      ],
    },
    {
      title: "Prepared Food Providers",
      vendors: [
        "Especially Stroopwafels",
        "getgrubbin",
        "Inspired Alchemy",
        "Mango Man Cooks!",
        "Prolific Juicery",
        "Savory Accents",
        "Stella's Bakery",
        "Sweetery 27 LLC",
        "Uncle Muncle Caramel Corn",
        "Waffle Daddy, LLC",
        "Yalladips",
      ],
    },
    {
      title: "Artisan Crafts, Artists and Services",
      vendors: [
        "Altered Perfection Ceramics",
        "Amsterdam Madison",
        "Creative Juice",
        "DAME GOOD CRAFTS",
        "Goldenrod Craft Co",
        "Happy Hooksters",
        "Hayley's Clay Kitchen",
        "Muskuy C.E.",
        "Pure Eco Bliss",
        "Solas Natural Burial Preserve",
        "Spinning Handiworks",
        "Sweetmeat Studio",
        "TacoCat Creations",
        "Unique Hair Accessories & More",
        "Wallflower Market",
        "Woven Wire Jewelry",
      ],
    },
  ],
  boothCta: {
    title: "Interested in a booth at the Madison Public Farmers Market?",
    label: "Learn more here",
    href: "/vending-at-farmers-market",
  },
} as const;
