import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import Image from "next/image";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { movieNight, movieNightPageMeta } from "@/content/movienight";

export const metadata: Metadata = createPageMetadata({
  title: movieNightPageMeta.title,
  description: movieNightPageMeta.description,
  path: "/movienight",
  image: "/images/events/movies-auditorium.webp",
  imageAlt: "Rows of empty seats in the Madison Public Market movie auditorium",
});

/**
 * Desktop layout: theater seats hero → two-col (logo | intro + upcoming movies).
 */
export default function MovieNightPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <section className="page-hero relative isolate overflow-hidden">
          <Image
            src="/images/events/movies-auditorium.webp"
            alt="Rows of empty seats in the Madison Public Market movie auditorium"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="page-hero-overlay-brand absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto flex h-full max-w-[1280px] flex-col items-start justify-end px-6 py-12 md:px-16 md:py-16">
            <h1 className="text-style-secondary leading-none text-text-inverse">
              {movieNight.title}
            </h1>
            <p className="text-style-body mt-3 max-w-2xl text-text-inverse">
              {movieNight.subtitle}
            </p>
          </div>
        </section>

        <section className="bg-secondary px-6 py-12 md:px-16 md:py-16">
          <div className="mx-auto grid max-w-[1200px] items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative mx-auto aspect-[1275/900] w-full max-w-[520px] lg:mx-0">
              <Image
                src={movieNight.image.src}
                alt={movieNight.image.alt}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 520px"
              />
            </div>

            <div>
              {movieNight.paragraphs.map((p) => (
                <p
                  key={p.slice(0, 40)}
                  className="text-style-body mt-0 mb-4 text-mpm-text last:mb-0"
                >
                  {p}
                </p>
              ))}

              <h2 className="mt-10 font-[family-name:var(--font-body)] text-lg font-semibold text-mpm-text md:text-xl">
                {movieNight.upcomingTitle}
              </h2>
              <ul className="mt-6 space-y-5">
                {movieNight.showtimes.map((show) => (
                  <li key={`${show.movie}-${show.date}`} className="text-style-body text-mpm-text">
                    <p>
                      <strong className="font-bold">Movie:</strong> {show.movie}
                    </p>
                    <p>
                      <strong className="font-bold">Date:</strong> {show.date}
                    </p>
                    <p>
                      <strong className="font-bold">Time:</strong> {show.time}
                    </p>
                    {"location" in show && show.location ? (
                      <p>
                        <strong className="font-bold">Location:</strong>{" "}
                        {show.location}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
