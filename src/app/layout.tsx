import type { Metadata } from "next";
import { Koulen, Lalezar, Roboto } from "next/font/google";
import { GoogleAds } from "@/components/analytics/GoogleAds";
import { JsonLd } from "@/components/seo/JsonLd";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { siteMeta } from "@/content/home";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  absoluteUrl,
  buildOrganizationJsonLd,
  createPageMetadata,
} from "@/lib/seo";
import "./globals.css";

const koulen = Koulen({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-koulen",
  display: "swap",
});

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

const lalezar = Lalezar({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lalezar",
  display: "swap",
});

const rootPage = createPageMetadata({
  title: siteMeta.title,
  description: siteMeta.description,
  path: "/",
  image: DEFAULT_OG_IMAGE,
  imageAlt: "Madison Public Market exterior with floral mural and illuminated building signage",
});

export const metadata: Metadata = {
  ...rootPage,
  metadataBase: new URL(siteMeta.url),
  applicationName: SITE_NAME,
  authors: [{ name: "Madison Public Market Foundation" }],
  creator: "Madison Public Market Foundation",
  publisher: "Madison Public Market Foundation",
  category: "Local Business",
  keywords: [
    "Madison Public Market",
    "Madison WI public market",
    "Madison farmers market",
    "local food Madison",
    "Wisconsin artisans",
    "202 N First Street",
    "TruStage MarketReady Hall",
    "Madison indoor market",
    "East Side Madison market",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.webp", type: "image/webp" },
      { url: "/images/logo-square.webp", type: "image/webp", sizes: "704x704" },
    ],
    apple: "/images/logo-square.webp",
  },
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    ...rootPage.openGraph,
    images: [
      {
        url: absoluteUrl(DEFAULT_OG_IMAGE),
        width: 2400,
        height: 1600,
        alt: "Madison Public Market exterior with floral mural and illuminated building signage",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${koulen.variable} ${lalezar.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-body">
        <GoogleAds />
        <JsonLd data={buildOrganizationJsonLd()} />
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
