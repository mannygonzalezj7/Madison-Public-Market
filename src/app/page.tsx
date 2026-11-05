import { AboutSection } from "@/components/home/AboutSection";
import { DustBanner } from "@/components/home/DustBanner";
import { Hero } from "@/components/home/Hero";
import { MerchantsSection } from "@/components/home/MerchantsSection";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { TestimonialsPlaceholder } from "@/components/home/TestimonialsPlaceholder";
import { UpdatesSection } from "@/components/home/UpdatesSection";
import { VisitSection } from "@/components/home/VisitSection";
import { getTestimonials } from "@/lib/content/get-testimonials";

export const revalidate = 300;

/**
 * Live WP homepage order:
 * Hero → Visit → Dust banner → About → Merchants → Updates
 * (+ testimonials placeholder after Updates for future stories)
 */
export default async function HomePage() {
  const testimonials = await getTestimonials();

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
        <TestimonialsPlaceholder testimonials={testimonials} />
      </main>
      <SiteFooter />
    </>
  );
}
