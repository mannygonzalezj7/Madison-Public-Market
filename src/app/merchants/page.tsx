import type { Metadata } from "next";
import { ComingSoonSection } from "@/components/merchants/ComingSoonSection";
import { MarketMapSection } from "@/components/merchants/MarketMapSection";
import { MerchantsDirectorySection } from "@/components/merchants/MerchantsDirectorySection";
import { MerchantsHero } from "@/components/merchants/MerchantsHero";
import { MerchantsSelectionProvider } from "@/components/merchants/MerchantsSelectionProvider";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { merchantsPageMeta } from "@/content/merchants";
import { getMerchants } from "@/lib/content/get-merchants";
import { createPageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = createPageMetadata({
  title: merchantsPageMeta.title,
  description: merchantsPageMeta.description,
  path: "/merchants",
  image: "/images/merchants/hero-hall.webp",
  imageAlt: "Shoppers and vendors inside Madison Public Market hall",
});

export default async function MerchantsPage() {
  const merchants = await getMerchants();

  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <MerchantsHero />
        <MerchantsSelectionProvider merchants={merchants}>
          <div className="hidden desktop:block">
            <MarketMapSection />
          </div>
        </MerchantsSelectionProvider>
        <MerchantsDirectorySection merchants={merchants} />
        <ComingSoonSection />
      </main>
      <SiteFooter />
    </>
  );
}
