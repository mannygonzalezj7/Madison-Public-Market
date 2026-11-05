import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { PrivacyPolicyView } from "@/components/privacy/PrivacyPolicyView";
import { privacyPageMeta } from "@/content/privacy";

export const metadata: Metadata = createPageMetadata({
  title: privacyPageMeta.title,
  description: privacyPageMeta.description,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <PrivacyPolicyView />
      </main>
      <SiteFooter />
    </>
  );
}
