import type { Redirect } from "next/dist/lib/load-custom-routes";

/** Permanent redirect for both the slash and no-slash forms of a path. */
function both(source: string, destination: string): Redirect[] {
  const bare = source.endsWith("/") ? source.slice(0, -1) : source;
  return [
    { source: bare, destination, permanent: true },
    { source: `${bare}/`, destination, permanent: true },
  ];
}

const farmersMarketEventSlugs = [
  "madison-public-farmer-market",
  "madison-public-farmers-market",
  "madison-public-farmers-market-2",
] as const;

/**
 * Old WordPress paths. Specific rules come before wildcards so a later
 * /events/[slug] page, or the farmers' market exceptions, win over the
 * catch-all.
 */
export const legacyRedirects: Redirect[] = [
  ...farmersMarketEventSlugs.flatMap((slug) =>
    both(`/events/${slug}`, "/farmers-market"),
  ),
  ...both("/events/:slug", "/events"),
  ...both(
    "/wp-content/uploads/2026/10/Farmers-Market-Vendor-Guide-Jan-Feb-27.pdf",
    "/docs/farmers-market-vendor-guide-jan-feb-27.pdf",
  ),
  ...both(
    "/wp-content/uploads/2026/10/Farmers-Market-Vendor-Guide-Nov-Dec-26.pdf",
    "/docs/farmers-market-vendor-guide-nov-dec-26.pdf",
  ),
  // This PDF is not in the repo.
  ...both(
    "/wp-content/uploads/2026/09/Every-Wednesday-at-the-Market-Vendor-Guide-Nov-Dec-26-1.pdf",
    "/vending-at-farmers-market",
  ),
  ...both("/wp-content/uploads", "/"),
  ...both("/wp-content/uploads/:path*", "/"),
  ...both(
    "/farmers-market-vendor-guide-nov-dec-26",
    "/docs/farmers-market-vendor-guide-nov-dec-26.pdf",
  ),
  ...both(
    "/farmers-market-vendor-guide-jan-feb-27",
    "/docs/farmers-market-vendor-guide-jan-feb-27.pdf",
  ),
  ...both("/guidelines", "/vending-at-farmers-market"),
  ...both("/feed", "/"),
];
