import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { GuidingPrinciplesView } from "@/components/guiding/GuidingPrinciplesView";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { guidingPrinciplesPageMeta } from "@/content/guiding-principles";

export const metadata: Metadata = createPageMetadata({
  title: guidingPrinciplesPageMeta.title,
  description: guidingPrinciplesPageMeta.description,
  path: "/guiding-principles",
});

export default function GuidingPrinciplesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <GuidingPrinciplesView />
      </main>
      <SiteFooter />
    </>
  );
}
