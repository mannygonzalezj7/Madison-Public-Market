import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import Image from "next/image";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  farmersMarket,
  farmersMarketPageMeta,
} from "@/content/farmers-market";

export const metadata: Metadata = createPageMetadata({
  title: farmersMarketPageMeta.title,
  description: farmersMarketPageMeta.description,
  path: "/farmers-market",
  image: farmersMarket.image.src,
  imageAlt: farmersMarket.image.alt,
});

/**
 * Desktop layout: photo hero → two-col (photo | schedule/content) → sage CTA band.
 */
export default function FarmersMarketPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <section className="page-hero relative isolate overflow-hidden">
          <Image
            src={farmersMarket.image.src}
            alt={farmersMarket.image.alt}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="page-hero-overlay-brand absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto flex h-full max-w-[1280px] flex-col items-start justify-end px-6 py-12 text-left md:px-16 md:py-16">
            <h1 className="text-style-secondary leading-none text-text-inverse">
              {farmersMarket.title}
            </h1>
          </div>
        </section>

        <section className="bg-secondary px-6 py-12 md:px-16 md:py-16">
          <div className="mx-auto max-w-[1100px]">
            <div className="max-w-[640px]">
              <div className="relative mb-6 h-[220px] w-full max-w-[320px] overflow-hidden">
                <Image
                  src={farmersMarket.contentImage.src}
                  alt={farmersMarket.contentImage.alt}
                  fill
                  className="object-cover"
                  sizes="320px"
                />
              </div>
              <p className="text-style-body font-bold text-mpm-text">
                {farmersMarket.schedule}
              </p>
              <p className="text-style-body mt-1 font-bold text-mpm-text">
                {farmersMarket.location}
              </p>
              <p className="text-style-body mt-5 text-mpm-text">
                {farmersMarket.intro}
              </p>
              <div className="text-style-body mt-5 space-y-2 pl-6 text-mpm-text">
                {farmersMarket.highlights.map((item) => {
                  const split = item.indexOf(":");
                  if (split === -1) return <p key={item}>{item}</p>;
                  return (
                    <p key={item}>
                      <span className="font-bold">{item.slice(0, split + 1)}</span>
                      {item.slice(split + 1)}
                    </p>
                  );
                })}
              </div>
              <p className="text-style-body mt-6 font-bold text-mpm-text">
                {farmersMarket.admission}
              </p>
            </div>

            <p className="text-style-body mt-10 text-mpm-text">
              Nov-Dec Sponsor: Thank you to{" "}
              <a
                href={farmersMarket.sponsorHref}
                className="underline underline-offset-4"
                target="_blank"
                rel="noopener noreferrer"
              >
                The Duncan
              </a>{" "}
              for supporting the farmers, makers, and entrepreneurs who help
              make Wednesdays at the Market special.
            </p>
            <h2 className="text-style-body mt-6 font-bold underline">
              {farmersMarket.vendorSeasonLabel}
            </h2>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              {farmersMarket.vendorGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-style-body font-bold">{group.title}</h3>
                  <ul className="text-style-body mt-2 space-y-1">
                    {group.vendors.map((vendor) => (
                      <li key={vendor}>{vendor}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="text-style-body mt-6 italic text-mpm-text">
              {farmersMarket.vendorNote}
            </p>
          </div>
        </section>

        <section className="border-y-[length:var(--mpm-accent-thickness)] border-yellow bg-accent px-6 py-12 md:px-16 md:py-16">
          <div className="mx-auto max-w-[700px] text-center text-text-inverse">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,4vw,2.75rem)] uppercase leading-tight">
              {farmersMarket.boothCta.title}
            </h2>
            <div className="mt-8 flex justify-center">
              <ButtonLink href={farmersMarket.boothCta.href}>
                {farmersMarket.boothCta.label}
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
