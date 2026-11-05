import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MerchantAdjacentNav } from "@/components/merchants/MerchantAdjacentNav";
import { MerchantDetailView } from "@/components/merchants/MerchantDetailView";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getAdjacentFromList,
  getMerchantBySlug,
  getMerchants,
  getMerchantSlugs,
} from "@/lib/content/get-merchants";
import {
  buildBreadcrumbJsonLd,
  buildMerchantJsonLd,
  createPageMetadata,
} from "@/lib/seo";

export const revalidate = 300;

type MerchantPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getMerchantSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: MerchantPageProps): Promise<Metadata> {
  const { slug } = await params;
  const merchant = await getMerchantBySlug(slug);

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
  const [merchant, merchants] = await Promise.all([
    getMerchantBySlug(slug),
    getMerchants(),
  ]);

  if (!merchant) {
    notFound();
  }

  const adjacent = getAdjacentFromList(merchants, merchant.slug);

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
        {adjacent ? (
          <MerchantAdjacentNav
            previous={adjacent.previous}
            next={adjacent.next}
          />
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}
