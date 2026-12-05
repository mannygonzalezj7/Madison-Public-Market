/**
 * Merchant hours — Workers-only page; sync with merchant detail hours.
 */

export const hoursPageMeta = {
  title: "Merchant Hours | Madison Public Market",
  description:
    "Current hours for Madison Public Market food and retail merchants at 202 N. First St — plan your visit to local shops and eateries.",
} as const;

export const hoursPage = {
  title: "Hours",
  sections: [
    {
      title: "Food Merchants",
      merchants: [
        {
          name: "The Chowpati",
          logo: "/images/merchants/the-chowpati/Chowpati-1.jpg",
          href: "/merchants/the-chowpati",
          hours: [
            "Wednesday - Friday: 11:00am - 7:00pm",
            "Saturday: 10:00am - 8:00pm",
            "Sunday: 10:00am - 7:00pm",
          ],
        },
        {
          name: "Cervato Wine Bar",
          logo: "/images/merchants/cervato-wine-bar/Logo-1.png",
          href: "/merchants/cervato-wine-bar",
          hours: [
            "Wednesday - Friday: 11:00am - 8:00pm",
            "Saturday: 10:00am - 8:00pm",
            "Sunday: 10:00am - 7:00pm",
          ],
        },
        {
          name: "Caracas Empanadas Y Más",
          logo: "/images/merchants/caracas-empanadas-y-mas/thumbnail.webp",
          href: "/merchants/caracas-empanadas-y-mas",
          hours: [
            "Wednesday - Friday: 11:00am - 8:00pm",
            "Saturday: 10:00am - 8:00pm",
            "Sunday: 10:00am - 7:00pm",
          ],
        },
        {
          name: "Cinn City Smash",
          logo: "/images/merchants/cinn-city-smash/logo1.webp",
          href: "/merchants/cinn-city-smash",
          hours: [
            "Wednesday - Friday: 11:00am - 8:00pm",
            "Saturday: 10:00am - 8:00pm",
            "Sunday: 10:00am - 7:00pm",
          ],
        },
        {
          name: "Melly Mell's",
          logo: "/images/merchants/melly-mells/mellylogo.jpg",
          href: "/merchants/melly-mells",
          hours: [
            "Wednesday - Friday: 11:00am - 8:00pm",
            "Saturday: 10:00am - 8:00pm",
            "Sunday: 10:00am - 7:00pm",
          ],
        },
        {
          name: "Chocolate Shoppe Ice Cream",
          logo: "/images/merchants/chocolate-shoppe-ice-cream/Logo-transparent-2.webp",
          href: "/merchants/chocolate-shoppe-ice-cream",
          hours: [
            "Wednesday - Saturday: 11:00am - 8:00pm",
            "Sunday: 11:00am - 7:00pm",
          ],
        },
      ],
    },
    {
      title: "Retail Merchants",
      merchants: [
        {
          name: "Unique Hair Accessories and More",
          logo: "/images/merchants/unique-hair-accessories-more/logo.webp",
          href: "/merchants/unique-hair-accessories-more",
          hours: [
            "Wednesday - Friday: 11:00am - 8:00pm",
            "Saturday: 10:00am - 8:00pm",
            "Sunday: 10:00am - 7:00pm",
          ],
        },
        {
          name: "Ancestral Tribe Custom Apparel",
          logo: "/images/merchants/ancestral-tribe-custom-apparel/Logo-Ancestral-Tribe-Custom-Apparel.png",
          href: "/merchants/ancestral-tribe-custom-apparel",
          hours: [
            "Wednesday - Friday: 11:00am - 8:00pm",
            "Saturday: 10:00am - 8:00pm",
            "Sunday: 10:00am - 7:00pm",
          ],
        },
        {
          name: "Love U Madison",
          logo: "/images/merchants/love-u-madison/LOGO-love-u-madison.webp",
          href: "/merchants/love-u-madison",
          hours: [
            "Wednesday - Friday: 11:00am - 8:00pm",
            "Saturday: 10:00am - 8:00pm",
            "Sunday: 10:00am - 7:00pm",
          ],
        },
        {
          name: "Isthmus Yarns",
          logo: "/images/merchants/isthmus-yarns/isthmus-yarns-small-square-e1785084184133.webp",
          href: "/merchants/isthmus-yarns",
          hours: [
            "Wednesday - Friday: 11:00am - 8:00pm",
            "Saturday: 10:00am - 8:00pm",
            "Sunday: 10:00am - 7:00pm",
          ],
        },
        {
          name: "QB's Magnetic Creations",
          logo: "/images/merchants/qbs-magnetic-creations/logo-new-black.jpg",
          href: "/merchants/qbs-magnetic-creations",
          hours: [
            "Wednesday - Friday: 11:00am - 8:00pm",
            "Saturday: 10:00am - 8:00pm",
            "Sunday: 10:00am - 6:00pm",
          ],
        },
        {
          name: "The Greenery",
          logo: "/images/merchants/the-greenery/TheGreeneryWI.webp",
          href: "/merchants/the-greenery",
          hours: [
            "Wednesday - Friday: 5:00pm - 8:00pm",
            "Saturday: 10:00am - 8:00pm",
            "Sunday: 10:00am - 5:00pm",
          ],
        },
        {
          name: "Caed Confections",
          logo: "/images/merchants/caed-confections/caed-text-leaves-1.png",
          href: "/merchants/caed-confections",
          hours: [
            "Wednesday - Friday: 11:00am - 8:00pm",
            "Saturday: 10:00am - 8:00pm",
            "Sunday: 10:00am - 7:00pm",
          ],
        },
        {
          name: "Fortune Favors",
          logo: "/images/merchants/fortune-favors/Fortune-Favors-500-x-415-px.png",
          href: "/merchants/fortune-favors",
          hours: [
            "Wednesday - Friday: 11:00am - 8:00pm",
            "Saturday: 10:00am - 6:00pm",
            "Sunday: 10:00am - 4:00pm",
          ],
        },
        {
          name: "ArtWorking",
          logo: "/images/merchants/artworking/artworking-logo.webp",
          href: "/merchants/artworking",
          hours: [
            "You can find art created by these artists in the ArtWorking vending machine in the First Street Art Gallery whenever the Madison Public Market is open.",
          ],
        },
      ],
    },
  ],
  growth: {
    title: "The market continues to grow!",
    body: "The Madison Public Market is actively working with new businesses on lease signing and construction! Check out our coming soon page to learn about new permanent merchants.",
    cta: { label: "Upcoming merchants", href: "/coming-soon" },
  },
} as const;
