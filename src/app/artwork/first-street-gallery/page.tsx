import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import Image from "next/image";
import { NewsletterSection } from "@/components/about/NewsletterSection";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { firstStreetGallery } from "@/content/artwork";

export const metadata: Metadata = createPageMetadata({
  title: "First Street Art Gallery | Madison Public Market",
  description: firstStreetGallery.paragraphs[0],
  path: "/artwork/first-street-gallery",
  image: "/images/artwork/gallery-hero.jpg",
  imageAlt: "First Street Art Gallery interior",
});

export default function FirstStreetGalleryPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <section className="page-hero relative isolate overflow-hidden">
          <Image
            src="/images/artwork/gallery-hero.jpg"
            alt="First Street Art Gallery interior"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="page-hero-overlay-accent absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 mx-auto flex h-full w-full max-w-[1280px] flex-col items-start justify-end px-6 pb-12 text-left md:px-16 md:pb-16">
            <h1 className="text-style-secondary leading-none text-text-inverse">
              {firstStreetGallery.title}
            </h1>
          </div>
        </section>

        <section className="bg-secondary px-6 py-12 md:px-16 md:py-16">
          <div className="mx-auto flex max-w-[1100px] flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
            <div className="flex-1">
              <h2 className="text-style-primary text-mpm-text">
                {firstStreetGallery.subtitle}
              </h2>
              {firstStreetGallery.paragraphs.map((p) => (
                <p
                  key={p.slice(0, 40)}
                  className="text-style-body mt-4 text-mpm-text"
                >
                  {p}
                </p>
              ))}
            </div>
            <aside className="w-full shrink-0 border-[7px] border-accent bg-surface p-6 lg:max-w-[420px]">
              <p className="font-[family-name:var(--font-display)] text-lg uppercase text-mpm-text">
                {firstStreetGallery.themesTitle}
              </p>
              <ul className="text-style-body mt-4 list-disc space-y-2 pl-5 text-mpm-text">
                {firstStreetGallery.themes.map((theme) => (
                  <li key={theme}>{theme}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="bg-white px-6 py-12 md:px-16 md:py-16">
          <div className="mx-auto max-w-[1100px]">
            <h2 className="text-style-primary text-mpm-text">
              {firstStreetGallery.currentShow}
            </h2>
            <p className="text-style-body mt-4 max-w-[70ch] text-mpm-text">
              <strong className="font-bold">ArtWorking</strong>{" "}
              {firstStreetGallery.artWorkingBlurb.replace(/^ArtWorking\s+/, "")}
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {firstStreetGallery.works.map((work) => (
                <article
                  key={`${work.artist}-${work.title}`}
                  className="flex flex-col border-[7px] border-accent bg-white"
                >
                  <div className="relative aspect-[3/4] w-full bg-secondary">
                    <Image
                      src={work.image}
                      alt={`${work.title} by ${work.artist}`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 1024px) 50vw, 360px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-4 py-4">
                    <h3 className="font-[family-name:var(--font-body)] text-xl font-bold text-black">
                      {work.title}
                    </h3>
                    <p className="mt-2 font-[family-name:var(--font-body)] text-base text-black">
                      {work.artist}
                    </p>
                    {work.meta.split(" · ").map((line) => (
                      <p
                        key={line}
                        className="font-[family-name:var(--font-body)] text-base text-black"
                      >
                        {line}
                      </p>
                    ))}
                    <ButtonLink
                      href={work.purchaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 w-full text-sm md:text-base"
                    >
                      Click to Purchase
                    </ButtonLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <NewsletterSection variant="monthly-button" />
      </main>
      <SiteFooter />
    </>
  );
}
