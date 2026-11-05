import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { AboutHero } from "@/components/about/AboutHero";
import { ArtworkCta } from "@/components/about/ArtworkCta";
import { EquitySection } from "@/components/about/EquitySection";
import { FoundationSection } from "@/components/about/FoundationSection";
import { NewsletterSection } from "@/components/about/NewsletterSection";
import { RealitySection } from "@/components/about/RealitySection";
import { VisionSection } from "@/components/about/VisionSection";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { aboutPageMeta } from "@/content/about";

export const metadata: Metadata = createPageMetadata({
  title: aboutPageMeta.title,
  description: aboutPageMeta.description,
  path: "/about",
  image: "/images/about/hero.jpg",
  imageAlt: "Shoppers browsing a busy market aisle",
});

/**
 * Live WP /about/ desktop order:
 * Hero → location/points + Our Vision/offerings → Artwork CTA → Equity → Foundation → Reality → Newsletter
 */
export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <AboutHero />
        <VisionSection />
        <ArtworkCta />
        <EquitySection />
        <FoundationSection />
        <RealitySection />
        <NewsletterSection />
      </main>
      <SiteFooter />
    </>
  );
}
