import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { HistoryView } from "@/components/history/HistoryView";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { historyPageMeta } from "@/content/history";

export const metadata: Metadata = createPageMetadata({
  title: historyPageMeta.title,
  description: historyPageMeta.description,
  path: "/history",
});

export default function HistoryPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <HistoryView />
      </main>
      <SiteFooter />
    </>
  );
}
