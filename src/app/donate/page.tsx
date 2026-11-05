import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import {
  DonateCauseSection,
  DonateHero,
  GivebutterSection,
} from "@/components/donate/DonateSections";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { donatePageMeta } from "@/content/donate";

export const metadata: Metadata = createPageMetadata({
  title: donatePageMeta.title,
  description: donatePageMeta.description,
  path: "/donate",
});

/** Hero → cause + framed mural → brand CTA */
export default function DonatePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <DonateHero />
        <DonateCauseSection />
        <GivebutterSection />
      </main>
      <SiteFooter />
    </>
  );
}
