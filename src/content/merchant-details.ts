/**
 * Extended merchant detail content synced from live merchant pages.
 * Source: https://madisonpublicmarket.org/merchants/{slug}/
 */

export type MerchantDetailContent = {
  about?: string | null;
  location?: string | null;
  hours?: string[];
  website?: string;
  displayName?: string;
  gallery?: { src: string; alt: string }[];
  social?: {
    instagram?: string;
    facebook?: string;
    google?: string;
  };
};

function gallery(urls: string[], name: string) {
  return urls.map((src, index) => ({
    src,
    alt:
      index === 0
        ? `${name} featured image`
        : `${name} gallery image ${index + 1}`,
  }));
}

export const merchantDetails: Record<string, MerchantDetailContent> = {
  "the-chowpati": {
    displayName: "The Chowpati",
    about: "The Chowpati - A Place for Chai, Chaat and Chow is a women-owned, minority enterprise specializing in authentic Indian street food. Their mission is to transport guests through a variety of Chai and Chaat items, offering unique meal combos and seasonal delicacies at an accessible price point. By sourcing high-quality ingredients and crafting a menu that represents diverse regions of India, The Chowpati aims to provide Madisonians an immersive experience with an authentic taste of home—or a global adventure-without leaving the city. Owner: Shraddha Tilloo",
    location: "540 Carson Gulley Way",
        hours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 11:00am - 8:00pm",
      "Sunday: 11:00am - 7:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/thechowpatimadison/",
      facebook: "https://www.facebook.com/profile.php/",
    },
    gallery: gallery(
      [
        "/images/merchants/the-chowpati/chowpati-white-background.webp",
        "/images/merchants/the-chowpati/Chowpati.webp",
      ],
      "The Chowpati",
    ),
  },
  "cervato-wine-bar": {
    displayName: "Cervato Wine and Tapas",
    about: "Cervato Wine & Tapas Bar is a fresh, flavorful extension of Timber Hill Winery—bringing Wisconsin-crafted wines, creative small plates, and a warm communal atmosphere to the heart of the upcoming Madison Public Market. Named after the Spanish word for fawn, Cervato celebrates curiosity, discovery, and the joy of savoring life one sip and bite at a time. From crisp whites and bold blends to shareable plates and rotating culinary specials, Cervato invites you to slow down, explore, and stay awhile. Owner: Amanda Stefl",
    location: "470 Carson Gulley Way",
    website: "https://www.cervatowine.com",
        hours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 11:00am - 8:00pm",
      "Sunday: 11:00am - 7:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/CervatoWine/",
      facebook: "https://www.facebook.com/profile.php/",
    },
    gallery: gallery(
      [
        "/images/merchants/cervato-wine-bar/Logo-1-scaled.webp",
        "/images/merchants/cervato-wine-bar/IMG_5715-1-scaled.webp",
      ],
      "Cervato Wine Bar",
    ),
  },
  "caracas-empanadas-y-mas": {
    displayName: "Caracas Empanadas Y Más",
    about: "Caracas Empanadas is a Madison favorite rooted in Venezuelan tradition. Founded in 2010 by Luis de Dompablo, the business brings the flavors of his childhood to Wisconsin through hand-made empanadas and arepas based on his mother Rosa’s recipes. Each crispy empanada and gluten-free arepa is filled with choice-cut, locally sourced meats and fresh ingredients, slow-stewed in traditional seasonings and finished with house-made sauces like spicy Pique and herbaceous Guasacaca. The business has earned a loyal following over the past decade at local markets, major festivals, and special events throughout the region. Owner: Carlos Aguilar and Luis Aguilar",
    location: "560 Stony Road",
    hours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 7:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/caracasempanadas/",
      facebook: "https://www.facebook.com/caracasempanadas/",
    },
    gallery: gallery(
      [
        "/images/merchants/caracas-empanadas-y-mas/thumbnail.webp",
        "/images/merchants/caracas-empanadas-y-mas/empanada.webp",
        "/images/merchants/caracas-empanadas-y-mas/caracas.webp",
      ],
      "Caracas Empanadas Y Más",
    ),
  },
  "cinn-city-smash": {
    displayName: "Cinn City Smash",
    about: "Cinn City Smash is a Madison-based company that serves smash burgers, churros, and fries that hit the sweet spot between indulgent and intentional. The team focuses on bold flavor, fast execution, and food that’s made with care— because simple doesn’t mean careless. As a community-driven company, inclusivity is built into the menu, offering vegan and gluten-free options so more people can enjoy what Cinn City Smash does without compromise. Owners: Maximus Perdomo and Rutger Scheisser",
    location: "550 Carson Gulley Way",
    website: "https://cinncitysmash.com",
        hours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 11:00am - 7:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/cinncitysmash/",
      facebook: "https://www.facebook.com/cinncitysmash/",
    },
    gallery: gallery(
      [
        "/images/merchants/cinn-city-smash/logo1.webp",
        "/images/merchants/cinn-city-smash/IMG_0010.webp",
        "/images/merchants/cinn-city-smash/IMG_2778.jpg",
        "/images/merchants/cinn-city-smash/churro-bundle-scaled.webp",
        "/images/merchants/cinn-city-smash/Cinn.webp",
      ],
      "Cinn City Smash",
    ),
  },
  "melly-mells": {
    displayName: "Melly Mell's",
    about: "Melly Mell’s has been a Madison staple since 2010, first as a beloved restaurant and later as a go-to catering business for celebrations and special events across the city. Now coming full circle, Melly Mell’s will open a new restaurant at the forthcoming Madison Public Market, serving the soul food and comfort meals that have made it a cherished Madison institution. The business will also continue catering for events of all sizes and occasions. Owner: Carmell Jackson",
    location: "510 Carson Gulley Way",
        hours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 7:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/melly_mells_wheres_yo_mama_at/",
      facebook: "https://www.facebook.com/p/Melly-Mells-Soul-Food-100061055874328/",
    },
    gallery: gallery(
      [
        "/images/merchants/melly-mells/Logo-MellyMells.webp",
        "/images/merchants/melly-mells/kGDU6VeqgpwGmhSGc83jwIdtowPtiY9TtZ6qVsUtQlo.jpg",
        "/images/merchants/melly-mells/prI6W2rxl8z2yfEKvKaVt8X2jjwVRBB0AUko0__wYrw.jpg",
      ],
      "Melly Mells",
    ),
  },
  "cervato-pizza": {
    displayName: "Cervato Pizza",
    about:
      "Slow down and stay awhile with our fresh pizzas, baked pastas, salads, and more designed to pair perfectly with good company and great conversation.",
    location: "460 Stony Road",
    website: "https://cervatowine.com/pizza/",
    hours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 7:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/cervatowine/",
      facebook: "https://www.facebook.com/cervatowine",
    },
    gallery: gallery(
      ["/images/merchants/cervato-pizza/logo.png"],
      "Cervato Pizza",
    ),
  },
  "chocolate-shoppe-ice-cream": {
    displayName: "Chocolate Shoppe Ice Cream",
    about: "Family-owned and Madison-made since the first scoop in 1962, Chocolate Shoppe Ice Cream creates award-winning ice cream using local ingredients like Sassy Cow milk from nearby family farms. Rooted in the neighborhoods they serve, they’re proud to be a true part of the Madison community — built on joy, connection, and big flavors that bring people together. Owner: Deadman Family",
    location: "240 Stony Road",
    website: "https://chocolateshoppeicecream.com/",
        hours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 11:00am - 8:00pm",
      "Sunday: 11:00am - 7:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/chocolateshoppeicecream/",
      facebook: "https://www.facebook.com/chocolateshoppeicecream/",
    },
    gallery: gallery(
      [
        "/images/merchants/chocolate-shoppe-ice-cream/Thechocolateshoppe.Courtneyterryphotography-202.webp",
        "/images/merchants/chocolate-shoppe-ice-cream/Logo-transparent-2.webp",
        "/images/merchants/chocolate-shoppe-ice-cream/Thechocolateshoppe.Courtneyterryphotography-147.webp",
        "/images/merchants/chocolate-shoppe-ice-cream/Thechocolateshoppe.Courtneyterryphotography-153.webp",
        "/images/merchants/chocolate-shoppe-ice-cream/Chocolate-Shoppe.webp",
      ],
      "Chocolate Shoppe Ice Cream",
    ),
  },
  "unique-hair-accessories-more": {
    displayName: "Unique Hair Accessories & More",
    about: "Unique Hair Accessories & More, LLC, Is an all-natural homemade hair and body care company. We specialize in formulating products for all hair and body types. We aim to make products readily available at affordable prices. Owner: Lakisha Johnson",
    location: "310 Pearl Lane",
    website: "https://uniquehairaccessories.com",
        hours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 7:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/lakishajohnson170/",
      facebook: "https://www.facebook.com/UHAProducts/",
    },
    gallery: gallery(
      [
        "/images/merchants/unique-hair-accessories-more/IMG_3085-scaled.webp",
        "/images/merchants/unique-hair-accessories-more/logo.webp",
        "/images/merchants/unique-hair-accessories-more/IMG_6617-scaled.webp",
        "/images/merchants/unique-hair-accessories-more/IMG_3922.webp",
        "/images/merchants/unique-hair-accessories-more/ATUHAM.webp",
      ],
      "Unique Hair Accessories & More",
    ),
  },
  "ancestral-tribe-custom-apparel": {
    displayName: "Ancestral Tribe",
    about: "Founded in 2022 by Lonnell Richardson, Ancestral Tribe is a Madison, WI-based apparel brand. It is built on the beliefs of bridging gaps and building bridges between different communities and cultures through our fashion. No matter who you are or where you’re from you belong. Owner: Lonnell Richardson",
    location: "310 Pearl Lane",
        hours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 7:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/richlon06/",
      facebook: "https://www.facebook.com/share/1BYNxZoWP7/",
    },
    gallery: gallery(
      [
        "/images/merchants/ancestral-tribe-custom-apparel/IMG_5039.webp",
        "/images/merchants/ancestral-tribe-custom-apparel/Ancestral-tribe-clean-logo.webp",
        "/images/merchants/ancestral-tribe-custom-apparel/IMG_5979-scaled.webp",
        "/images/merchants/ancestral-tribe-custom-apparel/IMG_7866-scaled.webp",
        "/images/merchants/ancestral-tribe-custom-apparel/ATUHAM.webp",
      ],
      "Ancestral Tribe Custom Apparel",
    ),
  },
  "love-u-madison": {
    displayName: "Love U Madison",
    about: "Love U Madison is a Madison-based maker who crafts handmade home goods and candles and curates DIY experiences that blend creativity, craftsmanship, and comfort – helping customers transform everyday spaces into places that feel intentional, warm, and inspired. Be prepared to browse beautiful products as well as take part in immersive classes where the customer is guided through their own creative process to craft a uniquely made product. Owner: Nina Wang",
    location: "720 Hill Street",
        hours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 6:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/loveumadison.official/",
    },
    gallery: gallery(
      [
        "/images/merchants/love-u-madison/LOGO-love-u-madison.webp",
        "/images/merchants/love-u-madison/lum-1.webp",
        "/images/merchants/love-u-madison/lum-2.webp",
        "/images/merchants/love-u-madison/Lum-3.webp",
        "/images/merchants/love-u-madison/Lum-4-scaled.webp",
      ],
      "Love U Madison",
    ),
  },
  "isthmus-yarns": {
    displayName: "Isthmus Yarns",
    about: "Isthmus Yarns is a modern yarn shop rooted in Scandinavian design and Midwestern warmth. We offer a carefully curated selection of natural fiber yarns, with an emphasis on thoughtful sourcing, sustainability, and quality—from Scandinavian staples to Madison-area hand-dyed skeins. Our assortment is designed to support knitters and crocheters of all sizes, with inspiration for everyday pieces you’ll love to wear. Alongside yarn, you’ll find a nice selection of knitting needles and crochet hooks, notions, and project bags to support every stage of making. Whether you’re casting on your first sweater or your fiftieth, Isthmus Yarns is a space to slow down, find inspiration, and create. Owner: Sarah Dawson",
    location: "210 Pearl Lane",
    website: "https://www.isthmusyarns.com",
        hours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 7:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/isthmusyarns/",
      facebook: "https://www.facebook.com/share/1HKtG88AFe/",
    },
    gallery: gallery(
      [
        "/images/merchants/isthmus-yarns/isthmus-yarns-small-square-e1785084184133.webp",
        "/images/merchants/isthmus-yarns/I-yarns.webp",
        "/images/merchants/isthmus-yarns/PXL_20260802_170955642-scaled.webp",
        "/images/merchants/isthmus-yarns/PXL_20260802_171004192-scaled.webp",
        "/images/merchants/isthmus-yarns/Isthmus-Yarns-1-scaled.webp",
      ],
      "Isthmus Yarns",
    ),
  },
  "qbs-magnetic-creations": {
    displayName: "QB’s Magnetic Creations",
    about: "Judy McNeal is the proud owner of QB's Magnetic Creations, a minority woman-owned small business specializing in distinguished magnetic jewelry accessories. A Madison-area resident for over 30 years, Judy founded QB's in loving memory of her mother, Qubie, who passed away in July 2003 — the inspiration behind both the company's name and its every creation. Guided by the motto \"Stay grounded and focused by having your core values in place,\" QB's is built on Quality, Trust, and Creativity, delivering bold, classy, and unique pieces that create first impressions that last. Owner: Judy McNeal",
    location: "320 Pearl Lane",
    website: "https://www.qbsid.com/",
    hours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 6:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/qbsmagneticjewelry/",
      facebook: "https://www.facebook.com/QBSMagnetic/",
    },
    gallery: gallery(
      [
        "/images/merchants/qbs-magnetic-creations/QBs-Magnetic-Jewelry-Pic7.webp",
        "/images/merchants/qbs-magnetic-creations/QB-zoom-out.webp",
        "/images/merchants/qbs-magnetic-creations/QBs-Magnetic-Jewelry-Pic5.webp",
        "/images/merchants/qbs-magnetic-creations/QBs-Magnetic-Jewelry-Pic8.webp",
        "/images/merchants/qbs-magnetic-creations/Before-After_Hat-MSNPM-032626.webp",
      ],
      "QB’s Magnetic Creations",
    ),
  },
  "the-greenery": {
    displayName: "The Greenery",
    about: "The Greenery is a woman-owned plant and floral business born from a shared mother-daughter love of collecting, propagating, and sharing plants. We offer thoughtfully curated houseplants and locally sourced flowers, inviting you to build your own bouquets and discover plants from everyday favorites to rare finds. Whether you're a seasoned collector or just getting started, we've created a welcoming space to browse, learn and grow.",
    location: "230 Pearl Lane",
    hours: [
      "Wednesday - Friday: 5:00pm - 8:00pm",
      "Saturday: 10:00am - 8:00pm",
      "Sunday: 10:00am - 5:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/TheGreeneryWI/",
    },
    gallery: gallery(
      [
        "/images/merchants/the-greenery/TheGreeneryWI.webp",
        "/images/merchants/the-greenery/IMG_1050.jpeg",
        "/images/merchants/the-greenery/IMG_0588.jpeg",
        "/images/merchants/the-greenery/IMG_9113.jpeg",
        "/images/merchants/the-greenery/IMG_8676.jpeg",
      ],
      "The Greenery",
    ),
  },
  "caed-confections": {
    displayName: "Caed Confections",
    about: "Caed Confections is a Wisconsin based artisan chocolatier crafting small-batch bonbons and specialty chocolates with premium ingredients, creative design, and a strong focus on community and local partnerships.",
    location: "220 Pearl Lane",
    website: "https://www.caedconfections.com",
        hours: [
      "Wednesday - Friday: 5:00pm - 8:00pm",
      "Saturday: 9:00am - 8:00pm",
      "Sunday: 11:00am - 5:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/caedconfections/",
      facebook: "https://www.facebook.com/caedconfections/",
    },
    gallery: gallery(
      [
        "/images/merchants/caed-confections/caed-text-leaves-1-scaled.webp",
        "/images/merchants/caed-confections/bonbon_boxes.webp",
        "/images/merchants/caed-confections/PXL_20260929_142437553.jpg",
        "/images/merchants/caed-confections/PXL_20260929_142513050.jpg",
      ],
      "Caed Confections",
    ),
  },
  "fortune-favors": {
    displayName: "Fortune Favors",
    about: "Fortune Favors began with a happy accident: veteran Madison chef Eric Rupert, after decades at spots like L'Etoile and the Madison Club, mistakenly dropped pecans into the wrong pot and discovered a perfectly toasted, glazed nut that became a proprietary process. He later met Jess Benish while running the culinary program at Epic Systems, and after years of joking about starting a \"pecan business,\" they launched Fortune Favors in 2018 with Eric's son Kellen. CEO Sam McDaniel joined in 2019 to scale the brand, which now sells in 3,000+ retail locations nationwide. Their Public Market location is a homecoming to the community that started it all, and they're excited to collaborate with fellow merchants and help drive traffic and discovery across the Market.",
    location: "580 Carson Gulley Way",
    website: "https://fortunefavorsnuts.com/",
    hours: [
      "Wednesday - Friday: 11:00am - 8:00pm",
      "Saturday: 10:00am - 6:00pm",
      "Sunday: 10:00am - 4:00pm",
    ],
    social: {
      instagram: "https://www.instagram.com/FortuneFavorsNuts/",
      facebook: "https://www.facebook.com/FortuneFavorsNuts/",
    },
    gallery: gallery(
      [
        "/images/merchants/fortune-favors/Fortune-Favors-tiny-square.webp",
        "/images/merchants/fortune-favors/Fortune-Favors-Logo-Color-Tag-e1787521865544.webp",
        "/images/merchants/fortune-favors/PXL_20260822_173851186.jpg",
        "/images/merchants/fortune-favors/PXL_20260822_173811841.jpg",
        "/images/merchants/fortune-favors/PXL_20260822_173822825.jpg",
        "/images/merchants/fortune-favors/PXL_20260822_173843097.jpg",
      ],
      "Fortune Favors",
    ),
  },
  "artworking": {
    displayName: "Artworking Vending",
    about: "ArtWorking is a non-profit arts and entrepreneurship program for artists with intellectual and developmental disabilities. ArtWorking started in 2006 and currently works with around 45 artists, just under half of whom are also small business owners. ArtWorking provides fine art mentorship along with providing support for business management and product development. Director: Lance Owens",
    location: "810-A City Market Avenue",
    website: "https://www.artworking.org",
        hours: [
      "Artworking Vending is available whenever the Madison Public Market is open!",
    ],
    social: {
      instagram: "https://www.instagram.com/artworkingmadison/",
      facebook: "https://www.facebook.com/artworkingmadison/",
    },
    gallery: gallery(
      [
        "/images/merchants/artworking/3.AW_.webp",
        "/images/merchants/artworking/artworking-zoom-out.webp",
        "/images/merchants/artworking/PXL_20260802_164145403-scaled.webp",
      ],
      "ArtWorking",
    ),
  },
};
