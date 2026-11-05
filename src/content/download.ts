/**
 * MPM Passport — https://madisonpublicmarket.org/download/
 */

export const downloadPageMeta = {
  title: "MPM Passport App | Madison Public Market",
  description:
    "MPM Passport is the Market’s free web app — explore the Market and stay connected.",
} as const;

export const downloadApp = {
  title: "MPM Passport",
  intro:
    "MPM Passport is the Market's free web app. There's nothing to download from an app store: it opens right in your phone's browser, so you can explore the Market and stay connected to what's happening.",
  leadIn: "Get started in about a minute:",
  steps: [
    "Open mpmpassport.com",
    "Create your free account",
    "Add Passport to your home screen so it's always one tap away",
  ],
  image: {
    src: "/images/download/app.png",
    alt: "MPM Passport app on a phone",
  },
  cta: {
    label: "Open MPM Passport",
    href: "https://mpmpassport.com",
  },
} as const;
