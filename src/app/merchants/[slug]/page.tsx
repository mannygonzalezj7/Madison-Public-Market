import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MerchantAdjacentNav } from "@/components/merchants/MerchantAdjacentNav";
import { MerchantDetailView } from "@/components/merchants/MerchantDetailView";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { getMerchantBySlug, merchants } from "@/content/merchants";
import {
  buildBreadcrumbJsonLd,
  buildMerchantJsonLd,
  createPageMetadata,
} from "@/lib/seo";

type MerchantPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return merchants.map((merchant) => ({ slug: merchant.slug }));
}

export async function generateMetadata({
  params,
}: MerchantPageProps): Promise<Metadata> {
  const { slug } = await params;
  const merchant = getMerchantBySlug(slug);

  if (!merchant) {
    return { title: "Merchant Not Found | Madison Public Market" };
  }

  const description =
    merchant.about?.replace(/\s+/g, " ").trim().slice(0, 160) ||
    `Visit ${merchant.name} at Madison Public Market — local food, artisans, and shopping at 202 N. First St in Madison, WI.`;

  return createPageMetadata({
    title: `${merchant.name} | Madison Public Market`,
    description,
    path: `/merchants/${merchant.slug}`,
    image: merchant.image.src,
    imageAlt: merchant.image.alt,
  });
}

export default async function MerchantDetailPage({ params }: MerchantPageProps) {
  const { slug } = await params;
  const merchant = getMerchantBySlug(slug);

  if (!merchant) {
    notFound();
  }

  return (
    <>
      <JsonLd data={buildMerchantJsonLd(merchant)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Merchants", path: "/merchants" },
          { name: merchant.name, path: `/merchants/${merchant.slug}` },
        ])}
      />
      <SiteHeader />
      <main id="main" className="flex-1">
        <MerchantDetailView merchant={merchant} />
        <MerchantAdjacentNav slug={merchant.slug} />
      </main>
      <SiteFooter />
    </>
  );
}
