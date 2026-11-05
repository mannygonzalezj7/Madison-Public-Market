/**
 * Jobs — https://madisonpublicmarket.org/jobs/
 */

export const jobsPageMeta = {
  title: "Jobs | Madison Public Market",
  description:
    "Browse open jobs at Madison Public Market — kitchen, retail, cleaning, and plant-shop roles supporting local food and community businesses in Madison, WI.",
} as const;

export const jobsHero = {
  title: "Jobs",
  subtitle: "Available jobs at the Madison Public Market",
  image: {
    src: "/images/jobs/hero.jpg",
    alt: "Merchant preparing food at Madison Public Market",
  },
} as const;

export type JobListing = {
  title: string;
  employer: string;
  body: string;
  details?: string[];
  sections?: { title: string; items: string[] }[];
  closing?: string;
  logo: string;
  cta: { label: string; href: string };
};

export const jobListings: JobListing[] = [
  {
    title: "Cleaning Crew",
    employer: "TrueFinish Edge",
    body: "TrueFinish Edge is looking for dependable individuals to join our team at the Madison Public Market!",
    details: [
      "Starting at $17.50/hour",
      "Flexible scheduling; hours vary by market operations",
      "Weekday evenings and weekend availability required",
      "Reliable transportation required",
      "No experience needed — paid training provided!",
    ],
    closing: "Apply today and grow with TrueFinish Edge!",
    logo: "/images/leadership/truefinish.png",
    cta: {
      label: "Email Resume Here",
      href: "mailto:truefinishedge@gmail.com?subject=Cleaning%20Crew%20Application",
    },
  },
  {
    title: "Pizza Kitchen Cook - full time",
    employer: "Cervato Pizza",
    body: "The upcoming merchant, Cervato Pizza, is looking for a full time cook.",
    details: [
      "$15–30/hour",
      "32–40 hours/week",
      "Fast-paced, customer-facing role",
      "Nights and weekends required",
      "Health, dental and vision benefits",
    ],
    logo: "/images/merchants/cervato-wine-bar/IMG_5715-1-scaled.webp",
    cta: {
      label: "Fill Out Application here",
      href: "https://www.indeed.com/viewjob?jk=7df84fea3ed8a0c9&from=shareddesktop_copy",
    },
  },
  {
    title: "Pizza Kitchen Cook - part time",
    employer: "Cervato Pizza",
    body: "The upcoming merchant, Cervato Pizza, is looking for a part time cook.",
    details: [
      "$15–$30/hour",
      "15–30 hours/week",
      "Fast-paced kitchen environment",
      "Food service experience preferred",
      "Employee discount",
    ],
    logo: "/images/merchants/cervato-wine-bar/IMG_5715-1-scaled.webp",
    cta: {
      label: "Fill Out Application here",
      href: "https://www.indeed.com/viewjob?jk=3ed403687e9665b3&from=shareddesktop_copy",
    },
  },
  {
    title: "Store Assistant - part time",
    employer: "Love U Madison",
    body: "We’re looking for someone who is:",
    sections: [
      {
        title: "",
        items: [
          "Friendly and welcoming",
          "Communicative",
          "Detail-oriented",
          "Reliable and responsible",
          "Comfortable working independently",
        ],
      },
      {
        title: "Job Responsibilities:",
        items: [
          "Greet and assist customers",
          "Help customers with checkout",
          "Restock and organize products",
          "Keep the store clean and presentable",
          "Assist with workshops and creative activities",
          "Help with general retail tasks as needed",
        ],
      },
      {
        title: "Details",
        items: ["$15.50 - $16.50/hour", "5–15 hours per week"],
      },
    ],
    logo: "/images/merchants/love-u-madison/LOGO-love-u-madison.webp",
    cta: {
      label: "Email resume or interest Here",
      href: "mailto:loveumadisonstore@gmail.com?subject=Store%20Assistant%20Application",
    },
  },
  {
    title: "Crew Member - part time",
    employer: "Cinn City Smash",
    body: "Cinn City Smash is looking for friendly, dependable crew members to join us at the Madison Public Market!",
    details: [
      "Availability needed: Thursday morning OR evening + Friday daytime",
      "Nights and weekends preferred for additional shift pick-ups",
      "Food service experience preferred, but not required",
      "Guaranteed minimum $20/hour including tips",
      "We’re an inclusive workplace and expect our crew to be respectful, open-minded, and welcoming to others.",
    ],
    closing: "Burgers. Churros. Chaos. Come join the crew!",
    logo: "/images/merchants/cinn-city-smash/logo1.webp",
    cta: {
      label: "Email resume or interest Here",
      href: "mailto:cinncitysmash@gmail.com?subject=Cinn%20City%20Crew%20Member",
    },
  },
  {
    title: "Plant and Floral Associate - part time",
    employer: "The Greenery",
    body: "The Greenery is looking for a friendly, dependable and enthusiastic part-time associate to join the team!",
    sections: [
      {
        title: "What you’ll do:",
        items: [
          "Welcome and assist customers",
          "Help with simple floral arrangements and bouquet wrapping",
          "Water, maintain and merchandise houseplants and flowers",
        ],
      },
      {
        title: "What we’re looking for:",
        items: [
          "Friendly, approachable and comfortable talking with customers",
          "Comfortable learning about basic plant and floral care",
          "Able to work independently and as part of a small team",
          "Previous plant or floral experience is a plus but not required!",
        ],
      },
      {
        title: "Position Details:",
        items: [
          "$15-$17 per hour",
          "10-20 hours per week",
          "Primary shifts during Wednesday-Friday 11am-7pm",
          "Opportunities for occasional weekends may be available",
        ],
      },
    ],
    logo: "/images/merchants/the-greenery/TheGreeneryWI.webp",
    cta: {
      label: "Email resume Here",
      href: "mailto:thegreenerywi@gmail.com?subject=Greenery%20Plant%20and%20Floral%20Associate",
    },
  },
];
