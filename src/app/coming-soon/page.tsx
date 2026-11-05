import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { ComingSoonView } from "@/components/coming-soon/ComingSoonView";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { comingSoonPageMeta } from "@/content/coming-soon";

export const metadata: Metadata = createPageMetadata({
  title: comingSoonPageMeta.title,
  description: comingSoonPageMeta.description,
  path: "/coming-soon",
});

export default function ComingSoonPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <ComingSoonView />
      </main>
      <SiteFooter />
    </>
  );
}
