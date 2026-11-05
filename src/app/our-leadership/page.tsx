import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { LeadershipView } from "@/components/leadership/LeadershipView";
import { leadershipPageMeta } from "@/content/leadership";

export const metadata: Metadata = createPageMetadata({
  title: leadershipPageMeta.title,
  description: leadershipPageMeta.description,
  path: "/our-leadership",
});

export default function LeadershipPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <LeadershipView />
      </main>
      <SiteFooter />
    </>
  );
}
