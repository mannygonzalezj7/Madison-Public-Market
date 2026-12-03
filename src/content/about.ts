/**
 * About page content.
 * Layout/structure: Figma About frame (670:1651)
 * Factual copy: https://madisonpublicmarket.org/about/ (WP wins on facts)
 * Stats / experience cards: from Figma (not on live About page)
 */

export const aboutPageMeta = {
  title: "About Us | Madison Public Market",
  description:
    "Learn about Madison Public Market at First St. & E. Johnson — Madison, WI’s year-round indoor market fostering equity through entrepreneurship, local food, and the arts.",
} as const;

export const aboutHero = {
  title: "About Us",
  subtitle: "Learn more about the Madison Public Market",
  image: {
    src: "/images/about/hero-mural.webp",
    alt: "TruStage MarketReady Hall mural on the Madison Public Market building",
  },
} as const;

export const vision = {
  title: "Our Vision",
  body: "The Madison Public Market is a vibrant, inclusive gathering space, fostering equity through entrepreneurship and celebrating local culture by bringing together diverse foods, handcrafted arts, and traditions. It is a year-round destination for community connection and supporting the growth of new and established businesses. It features produce from Wisconsin farms, culturally diverse prepared food, locally made food products and handcrafted arts/crafts. It is a cherished and inclusive community gathering space with art, music, and events that bring people together.",
  media: {
    src: "/images/about/vision-media.png",
    alt: "Market community member speaking in the Main Hall",
  },
} as const;

export const locationBanner = {
  lines: [
    "at the corner of First St. & E.",
    "Johnson St. (at 202 N. First Street)",
  ],
} as const;

/** Live About “products and experiences” list beside Our Vision */
export const visionOfferings = {
  title: "Madison Public Market offers a variety of products and experiences",
  items: [
    "Freshly Prepared Food",
    "Local wine, beer and alcohol",
    "Clothing",
    "Hair and Body Products",
    "Jewelry",
    "Ice Cream",
    "Yarn",
    "Events and Programming",
    "Mid-Week Market Every Wednesday",
  ],
} as const;

export const pointsOfEntry = {
  title: "Points of Entry",
  items: [
    "106 car parking stalls on site",
    "Bike parking and bicycle station near several entries",
    "Bus stop at the corner of First Street and E. Johnson",
  ],
} as const;

export const learnMore = {
  title: "Learn more about us",
  cards: [
    {
      label: "Leadership Board",
      href: "/our-leadership",
      image: "/images/about/card-leadership.png",
      accent: "primary" as const,
    },
    {
      label: "Guiding Principles",
      href: "/guiding-principles",
      image: "/images/about/card-principles.png",
      accent: "yellow" as const,
    },
    {
      label: "Idea to Reality",
      href: "/history",
      image: "/images/about/card-idea.png",
      accent: "accent" as const,
    },
  ],
  /** Figma “More to Learn” list (supplements WP offerings) */
  features: [
    "Fresh, homegrown produce from local, small-scale farmers",
    "Culturally diverse and convenient prepared food",
    "Temporary merchant space for unique events and pop-up markets",
    "Specialty gifts from local artisans",
    "A gathering place that brings the best of everything South Central Wisconsin offers in one friendly, vibrant place",
  ],
} as const;

export const artwork = {
  title: "Explore featured artwork in the market!",
  cta: { label: "Browse Artwork", href: "/artwork" },
} as const;

/** From Figma Statistics section — not listed on live About page */
export const statistics = [
  { value: "500K+", label: "visitors each year" },
  { value: "$20M", label: "annual economic impact" },
  { value: "130+", label: "local businesses" },
  { value: "$10M", label: "local sales" },
  { value: "100+", label: "jobs" },
  { value: "$3M", label: "community support" },
] as const;

export const equity = {
  title: "Equity Through Entrepreneurship",
  intro:
    "By emphasizing equity through entrepreneurship, the Market has become a place in Madison where businesses owned and operated by people of color, women, and first generation immigrants can get their start.",
  callout:
    "Other public markets in communities like Milwaukee, Detroit, Cleveland, Minneapolis, and Philadelphia have assisted thousands of people in achieving financial growth. We studied these models, visited these incredible markets, and applied their best practices to our local framework, and now Madison has a public market of its own.",
  closing:
    "In addition to supporting minority-owned small businesses, the Madison Public Market is a truly multicultural gathering space. Public Markets are uniquely positioned to bring people together around our common love of food. Before the Market opened, Madison had no public space where the diversity that exists in our community could be experienced and appreciated on a daily basis. With inclusivity front and center, the Public Market is alive with the sights and sounds of multicultural artwork, food, and handmade goods.",
  image: {
    src: "/images/about/equity-booth.webp",
    alt: "Outdoor vendor booth with a yellow Juneteenth t-shirt and hair products",
  },
} as const;

export const marketExperience = {
  title: "The Market Experience",
  paragraphs: [
    {
      before: "Coming in 2026 at the corner of ",
      linkText: "First St. & E. Johnson St.",
      linkHref: "/#visit",
      after:
        " (at 202 N. First Street), Madison's brick & mortar public market promises to be an inclusive, bustling marketplace showcasing much of what makes our community so special: locally grown and prepared delicious food, refreshing beverages and handcrafted artwork, jewelry, wearables and collectibles.",
    },
    {
      before: "Our vision is to create a vibrant, year-round public marketplace where new entrepreneurs and long-established Madison favorites will grow their businesses and find success. The Market ",
      linkText: "emphasizes equity through entrepreneurship",
      linkHref: "/about#equity",
      after:
        " and through the innovative MarketReady program, the Public Market is already being embraced as a place in Madison where businesses owned and operated by people of color can get their start.",
    },
  ],
  slides: [
    {
      src: "/images/about/experience-slide.png",
      alt: "Madison Public Market exterior with floral mural",
    },
    {
      src: "/images/hero-exterior.png",
      alt: "Madison Public Market building facade",
    },
  ],
  cards: [
    {
      title: "Vibrant Social Hubs",
      body: "Indoor and outdoor spaces celebrating local food, art, and community.",
      color: "yellow" as const,
    },
    {
      title: "Scenic Parkside Dining",
      body: "Picnic at Burr Jones Field or canoe the Yahara River.",
      color: "accent" as const,
    },
    {
      title: "Urban Transit Gateway",
      body: "Easy access to bike paths, lakes, and the Capitol Square.",
      color: "primary" as const,
    },
  ],
} as const;

export const foundation = {
  title: "Foundation Committees and Workgroups",
  body: "The Madison Public Market Foundation, a non-profit 501(c)3 organization, leads the fundraising efforts and community engagement for the Public Market. The Foundation manages the day-to-day operations of the Market, oversees vendor selection, handles the employee hiring process, applies for grants, and works closely with the City on the market's ongoing development and design.",
  invite: null,
  listTitle: "Madison Public Market Foundation Committees and Workgroups are:",
  /** Prefer live WP committee list for accuracy */
  items: [
    "Madison Public Market Foundation Board of Directors",
    "Arts & Cultural Expression",
    "Executive Committee",
    "Finance Committee",
    "Tenant & Operations Committee",
  ],
} as const;

export const getInvolved = {
  lines: ["Want to get involved?", "Fill out our community interest form!"],
  cta: {
    label: "Get Involved Now",
    href: "https://madisonpublicmarket.org/about/",
  },
} as const;

export const reality = {
  title: "How the Market came to be",
  body: "The Madison Public Market is a win-win for the region's economic growth, made possible by broad community support. The Market was funded by approximately $3 million in private support raised by the Madison Public Market Foundation, $7M from TID #36, and a $4M Neighborhood Investment Fund Grant. The City of Madison Common Council's commitment of $4.5 million in additional TID funds, combined with the County's $1.5 million commitment, provided the final funding needed to make the Market a reality. The Foundation continues to raise additional funds and manages the operations of the facility with no financial risk to the City.",
  cards: [
    {
      title: "Economic Development",
      body: "Incubating diverse entrepreneurs and local businesses through low-overhead retail space.",
      accent: "primary" as const,
      icon: "/images/about/icon-econ.png",
    },
    {
      title: "Community Benefit",
      body: "Repurposing a city building into a sustainable, art-filled riverside destination.",
      accent: "accent" as const,
      icon: "/images/about/icon-community.png",
    },
    {
      title: "City Support",
      body: "A community-vetted project backed by over 20 official council resolutions.",
      accent: "yellow" as const,
      icon: "/images/about/icon-city.png",
    },
  ],
} as const;

export const newsletter = {
  title: "Stay in the Loop",
  body: "Sign up for our weekly email to hear about new merchants, upcoming events, and what's happening at the Market.",
  ctaLabel: "Sign Up",
  href: "http://eepurl.com/glt59P",
} as const;
