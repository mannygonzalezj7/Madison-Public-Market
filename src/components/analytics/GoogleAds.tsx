"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const ADS_ID = "AW-18522015643";
const PAGE_VIEW_CONVERSION = "AW-18522015643/VuOvCPvUgaYdEJuP_v9E";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function sendPageViewConversion() {
  window.gtag?.("event", "conversion", { send_to: PAGE_VIEW_CONVERSION });
}

/** Fires the page-view conversion on client navigations. The first view is sent by the inline tag. */
function GoogleAdsPageViews() {
  const pathname = usePathname();
  const isFirstView = useRef(true);

  useEffect(() => {
    if (isFirstView.current) {
      isFirstView.current = false;
      return;
    }
    sendPageViewConversion();
  }, [pathname]);

  return null;
}

/**
 * Google Ads tag shared by madisonpublicmarket.org (AW-18522015643).
 * Page-view conversion fires on each page because the action is a page view,
 * not a checkout thank-you page. This site is not AMP.
 */
export function GoogleAds() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-ads-gtag" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${ADS_ID}');
          gtag('event', 'conversion', {'send_to': '${PAGE_VIEW_CONVERSION}'});
        `}
      </Script>
      <GoogleAdsPageViews />
    </>
  );
}
