import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import Image from "next/image";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import {
  winterArtMarket,
  winterArtMarketPageMeta,
} from "@/content/winter-art-market";

export const metadata: Metadata = createPageMetadata({
  title: winterArtMarketPageMeta.title,
  description: winterArtMarketPageMeta.description,
  path: "/artwork/winter-art-market",
  image: winterArtMarket.hero.src,
  imageAlt: winterArtMarket.hero.alt,
});

export default function WinterArtMarketPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <section className="page-hero relative isolate overflow-hidden">
          <Image
            src={winterArtMarket.hero.src}
            alt={winterArtMarket.hero.alt}
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
          <div className="page-hero-overlay-brand absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto flex h-full w-full max-w-[1280px] flex-col items-start justify-end px-6 py-10 md:px-16 md:py-12">
            <h1 className="text-style-secondary leading-none text-text-inverse">
              {winterArtMarket.title}
            </h1>
          </div>
        </section>

        <section className="bg-secondary px-6 py-12 md:px-16 md:py-16">
          <div className="mx-auto grid max-w-[1200px] items-start gap-10 lg:grid-cols-[minmax(260px,434px)_1fr] lg:gap-14">
            <div className="relative mx-auto aspect-square w-full max-w-[434px] overflow-hidden border-[10px] border-accent bg-secondary lg:mx-0">
              <Image
                src={winterArtMarket.image.src}
                alt={winterArtMarket.image.alt}
                fill
                className="object-contain p-6"
                sizes="(max-width: 1024px) 100vw, 434px"
              />
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,4vw,2.75rem)] leading-none uppercase text-mpm-text">
                {winterArtMarket.headline}
              </h2>
              {winterArtMarket.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.parts.map((part) => part.text).join("").slice(0, 48)}
                  className="text-style-body mt-5 text-mpm-text"
                >
                  {paragraph.parts.map((part) =>
                    "bold" in part && part.bold ? (
                      <strong key={part.text} className="font-bold">
                        {part.text}
                      </strong>
                    ) : (
                      <span key={part.text}>{part.text}</span>
                    ),
                  )}
                </p>
              ))}

              <dl className="mt-8 max-w-[520px] space-y-3 rounded-r-[32px] bg-accent/22 px-5 py-5">
                {winterArtMarket.details.map((item) => (
                  <div key={item.label}>
                    <dt className="sr-only">{item.label}</dt>
                    <dd className="text-style-body text-mpm-text">
                      <strong className="font-bold">{item.label}:</strong>{" "}
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
