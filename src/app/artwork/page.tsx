import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { ArtworkView } from "@/components/artwork/ArtworkView";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { artworkPageMeta } from "@/content/artwork";

export const metadata: Metadata = createPageMetadata({
  title: artworkPageMeta.title,
  description: artworkPageMeta.description,
  path: "/artwork",
});

export default function ArtworkPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <ArtworkView />
      </main>
      <SiteFooter />
    </>
  );
}
