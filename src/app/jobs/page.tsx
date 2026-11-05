import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { JobsView } from "@/components/jobs/JobsView";
import { jobsPageMeta } from "@/content/jobs";

export const metadata: Metadata = createPageMetadata({
  title: jobsPageMeta.title,
  description: jobsPageMeta.description,
  path: "/jobs",
});

export default function JobsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <JobsView />
      </main>
      <SiteFooter />
    </>
  );
}
