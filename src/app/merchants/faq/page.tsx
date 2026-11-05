import type { Metadata } from "next";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { MerchantFaqView } from "@/components/merchants/MerchantFaqView";
import { JsonLd } from "@/components/seo/JsonLd";
import { merchantFaq, merchantFaqPageMeta } from "@/content/merchant-faq";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  createPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: merchantFaqPageMeta.title,
  description: merchantFaqPageMeta.description,
  path: "/merchants/faq",
});

export default function MerchantFaqPage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd(merchantFaq.items)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Merchants", path: "/merchants" },
          { name: "FAQs", path: "/merchants/faq" },
        ])}
      />
      <SiteHeader />
      <main id="main" className="flex-1">
        <MerchantFaqView />
      </main>
      <SiteFooter />
    </>
  );
}
