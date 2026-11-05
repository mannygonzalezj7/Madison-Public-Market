import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { BecomeVendorView } from "@/components/merchants/BecomeVendorView";
import { becomeVendorPageMeta } from "@/content/become-a-vendor";

export const metadata: Metadata = createPageMetadata({
  title: becomeVendorPageMeta.title,
  description: becomeVendorPageMeta.description,
  path: "/merchants/interest",
});

/**
 * Live URL: https://madisonpublicmarket.org/our-merchants/interest/
 * “Become a Vendor” / Selling at the Market page.
 */
export default function MerchantInterestPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <BecomeVendorView />
      </main>
      <SiteFooter />
    </>
  );
}
