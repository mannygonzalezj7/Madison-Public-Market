import Script from "next/script";
import { GoogleAdsPageViews } from "@/components/analytics/GoogleAdsPageViews";

const ADS_ID = "AW-18522015643";
const PAGE_VIEW_CONVERSION = "AW-18522015643/VuOvCPvUgaYdEJuP_v9E";

/**
 * Google Ads tag shared by madisonpublicmarket.org (AW-18522015643).
 * Loaded on every page. The page-view conversion fires with each view because
 * the shared action is a page view, not a checkout thank-you page.
 * This site is not AMP, so no AMP tags are included.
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
