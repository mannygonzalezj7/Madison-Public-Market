import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { ComingSoonSection } from "@/components/merchants/ComingSoonSection";
import { MarketMapSection } from "@/components/merchants/MarketMapSection";
import { MerchantsDirectorySection } from "@/components/merchants/MerchantsDirectorySection";
import { MerchantsHero } from "@/components/merchants/MerchantsHero";
import { MerchantsSelectionProvider } from "@/components/merchants/MerchantsSelectionProvider";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { merchantsPageMeta } from "@/content/merchants";

export const metadata: Metadata = createPageMetadata({
  title: merchantsPageMeta.title,
  description: merchantsPageMeta.description,
  path: "/merchants",
  image: "/images/merchants/hero-hall.webp",
  imageAlt: "Shoppers and vendors inside Madison Public Market hall",
});

export default function MerchantsPage() {
  return (
    <>
      <SiteHeader />
      <MerchantsSelectionProvider>
        <main id="main" className="flex-1">
          <MerchantsHero />
          <MarketMapSection />
          <MerchantsDirectorySection />
          <ComingSoonSection />
        </main>
      </MerchantsSelectionProvider>
      <SiteFooter />
    </>
  );
}
