import Image from "next/image";
import { aboutHero } from "@/content/about";

export function AboutHero() {
  return (
    <section className="page-hero relative isolate overflow-hidden">
      <Image
        src={aboutHero.image.src}
        alt={aboutHero.image.alt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="page-hero-overlay-brand absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1280px] flex-col justify-end px-6 pb-12 md:px-16 md:pb-16">
        <h1 className="text-style-secondary leading-none text-text-inverse">
          {aboutHero.title}
        </h1>
        <p className="text-style-body mt-3 max-w-xl font-medium text-text-inverse">
          {aboutHero.subtitle}
        </p>
      </div>
    </section>
  );
}
