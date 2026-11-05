import type { Metadata } from "next";
import { footer, siteMeta, visit } from "@/content/home";

export const SITE_NAME = "Madison Public Market";
export const SITE_URL = siteMeta.url.replace(/\/$/, "");
export const DEFAULT_OG_IMAGE = "/images/home/hero.jpg";
export const CONTACT_EMAIL = "info@madisonpublicmarket.org";

/** Approximate entrance coordinates (First St & E Johnson). */
export const SITE_GEO = {
  latitude: 43.0936,
  longitude: -89.3687,
} as const;

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "" : normalized}`;
}

type PageMetadataOptions = {
  title: string;
  description: string;
  /** Site path beginning with `/` (e.g. `/about`). */
  path: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
  type?: "website" | "article";
};

/**
 * Canonical + Open Graph + Twitter metadata for a route.
 * Pass full document titles (already include “| Madison Public Market”).
 */
export function createPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  noIndex = false,
  type = "website",
}: PageMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image);
  const ogAlt = imageAlt ?? title;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images: [
        {
          url: ogImage,
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

function openingHoursFromVisit() {
  const dayMap: Record<string, string> = {
    Wed: "Wednesday",
    Thurs: "Thursday",
    Fri: "Friday",
    Sat: "Saturday",
    Sun: "Sunday",
  };

  return visit.hours.rows.flatMap((row) => {
    const day = dayMap[row.day];
    if (!day) return [];

    const match = row.time.match(
      /(\d{1,2}):(\d{2})\s*(am|pm)\s*-\s*(\d{1,2}):(\d{2})\s*(am|pm)/i,
    );
    if (!match) return [];

    const to24 = (h: string, m: string, meridiem: string) => {
      let hour = Number(h) % 12;
      if (meridiem.toLowerCase() === "pm") hour += 12;
      return `${String(hour).padStart(2, "0")}:${m}`;
    };

    return [
      {
        "@type": "OpeningHoursSpecification" as const,
        dayOfWeek: day,
        opens: to24(match[1], match[2], match[3]),
        closes: to24(match[4], match[5], match[6]),
      },
    ];
  });
}

/** Organization + LocalBusiness graph for rich results / Knowledge Panel signals. */
export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NonprofitOrganization",
        "@id": `${SITE_URL}/#organization`,
        name: "Madison Public Market Foundation, Inc.",
        legalName: "Madison Public Market Foundation, Inc.",
        taxID: "82-2666213",
        url: SITE_URL,
        email: CONTACT_EMAIL,
        logo: absoluteUrl("/images/logo-square.webp"),
        sameAs: footer.social.map((item) => item.href),
        address: {
          "@type": "PostalAddress",
          streetAddress: "202 N First St",
          addressLocality: "Madison",
          addressRegion: "WI",
          postalCode: "53704",
          addressCountry: "US",
        },
      },
      {
        "@type": ["Store", "TouristAttraction"],
        "@id": `${SITE_URL}/#localbusiness`,
        name: SITE_NAME,
        description: siteMeta.description,
        url: SITE_URL,
        image: [absoluteUrl(DEFAULT_OG_IMAGE), absoluteUrl("/images/logo-square.webp")],
        email: CONTACT_EMAIL,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "202 N First St",
          addressLocality: "Madison",
          addressRegion: "WI",
          postalCode: "53704",
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE_GEO.latitude,
          longitude: SITE_GEO.longitude,
        },
        hasMap: "https://maps.google.com/?q=Madison+Public+Market+202+N+First+St+Madison+WI",
        openingHoursSpecification: openingHoursFromVisit(),
        sameAs: footer.social.map((item) => item.href),
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        slogan: "Your Market. Here Now.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: siteMeta.description,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
      },
    ],
  };
}

export function buildFaqJsonLd(
  items: readonly { question: string; answer: string }[],
) {
  const published = items.filter(
    (item) =>
      item.answer.trim().length > 0 &&
      !item.answer.includes("[CONFIRM WITH STEVE"),
  );

  if (published.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: published.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildEventListJsonLd(
  events: readonly {
    name: string;
    description: string;
    dateISO: string;
    timeLabel?: string;
    href: string;
    image: string;
  }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: events.map((event, index) => {
      const startTime = parseEventStart(event.dateISO, event.timeLabel);
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Event",
          name: event.name,
          description: event.description,
          startDate: startTime,
          eventAttendanceMode:
            "https://schema.org/OfflineEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          image: absoluteUrl(event.image),
          url: absoluteUrl(event.href),
          location: {
            "@type": "Place",
            name: SITE_NAME,
            address: {
              "@type": "PostalAddress",
              streetAddress: "202 N First St",
              addressLocality: "Madison",
              addressRegion: "WI",
              postalCode: "53704",
              addressCountry: "US",
            },
          },
          organizer: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
          },
        },
      };
    }),
  };
}

function parseEventStart(dateISO: string, timeLabel?: string): string {
  if (!timeLabel) return dateISO;

  const rangeStart = timeLabel.split(/–|-/)[0]?.trim() ?? "";
  const match = rangeStart.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i);
  if (!match) return dateISO;

  let hour = Number(match[1]) % 12;
  const minute = match[2] ?? "00";
  if (match[3].toLowerCase() === "pm") hour += 12;

  return `${dateISO}T${String(hour).padStart(2, "0")}:${minute}:00-06:00`;
}

export function buildMerchantJsonLd(merchant: {
  name: string;
  about?: string | null;
  image: { src: string; alt: string };
  slug: string;
  website?: string;
  social?: {
    instagram?: string;
    facebook?: string;
    google?: string;
  };
}) {
  const sameAs = [
    merchant.website,
    merchant.social?.instagram,
    merchant.social?.facebook,
    merchant.social?.google,
  ].filter(Boolean) as string[];

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: merchant.name,
    description:
      merchant.about ??
      `${merchant.name} at the Madison Public Market in Madison, Wisconsin.`,
    image: absoluteUrl(merchant.image.src),
    url: absoluteUrl(`/merchants/${merchant.slug}`),
    ...(sameAs.length ? { sameAs } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: "202 N First St",
      addressLocality: "Madison",
      addressRegion: "WI",
      postalCode: "53704",
      addressCountry: "US",
    },
    parentOrganization: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function buildBreadcrumbJsonLd(
  crumbs: readonly { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}
