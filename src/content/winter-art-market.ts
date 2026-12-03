/**
 * Winter Art Market — https://madisonpublicmarket.org/winter-art-market/
 */

export const winterArtMarketPageMeta = {
  title: "Winter Art Market | Madison Public Market",
  description:
    "Join the inaugural Winter Art Market at Madison Public Market on Saturday, November 14 — a vibrant indoor showcase for local makers and artists.",
} as const;

export const winterArtMarket = {
  title: "2026 Winter Art Market",
  headline: "Join Us for the First-Ever Winter Art Market!",
  paragraphs: [
    {
      parts: [
        { text: "Join us at the Madison Public Market on " },
        { text: "Saturday, November 14", bold: true },
        { text: " for our inaugural " },
        { text: "Winter Art Market", bold: true },
        {
          text: "—a vibrant indoor showcase celebrating local makers, artists, and craftspeople right before the holiday season.",
        },
      ],
    },
    {
      parts: [
        {
          text: "We’re bringing together a diverse community of creative entrepreneurs to offer shoppers one-of-a-kind, handmade goods—from ceramics, jewelry, and textiles to fine art and woodworking.",
        },
      ],
    },
  ],
  hero: {
    src: "/images/artwork/gallery/briana-richardson-web.jpg",
    alt: "Floral painting by Briana Richardson",
  },
  image: {
    src: "/images/artwork/winter-shoppers.png",
    alt: "Shoppers browsing handmade goods at the Winter Art Market",
  },
  details: [
    { label: "When", value: "Saturday, November 14, 11:00 AM – 4:00 PM" },
    { label: "Where", value: "Madison Public Market (202 N. First Street)" },
  ],
} as const;
