import { AboutSection } from "@/components/home/AboutSection";
import { DustBanner } from "@/components/home/DustBanner";
import { Hero } from "@/components/home/Hero";
import { MerchantsSection } from "@/components/home/MerchantsSection";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { UpdatesSection } from "@/components/home/UpdatesSection";
import { VisitSection } from "@/components/home/VisitSection";

export const revalidate = 300;

/**
 * Live homepage order:
 * Hero → Visit → Dust banner → About → Merchants → Updates
 */
export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <VisitSection />
        <DustBanner />
        <AboutSection />
        <MerchantsSection />
        <UpdatesSection />
      </main>
      <SiteFooter />
    </>
  );
}
