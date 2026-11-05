import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { DownloadAppView } from "@/components/download/DownloadAppView";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { downloadPageMeta } from "@/content/download";

export const metadata: Metadata = createPageMetadata({
  title: downloadPageMeta.title,
  description: downloadPageMeta.description,
  path: "/download",
});

export default function DownloadPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <DownloadAppView />
      </main>
      <SiteFooter />
    </>
  );
}
