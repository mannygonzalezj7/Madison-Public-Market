"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const PAGE_VIEW_CONVERSION = "AW-18522015643/VuOvCPvUgaYdEJuP_v9E";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends the page-view conversion again after a client-side navigation. */
export function GoogleAdsPageViews() {
  const pathname = usePathname();
  const isFirstView = useRef(true);

  useEffect(() => {
    if (isFirstView.current) {
      isFirstView.current = false;
      return;
    }
    window.gtag?.("event", "conversion", { send_to: PAGE_VIEW_CONVERSION });
  }, [pathname]);

  return null;
}
