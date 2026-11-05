import Image from "next/image";
import { merchantsHero } from "@/content/merchants";

export function MerchantsHero() {
  return (
    <section className="page-hero relative isolate overflow-hidden">
      <Image
        src={merchantsHero.image.src}
        alt={merchantsHero.image.alt}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="page-hero-overlay-brand absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1280px] flex-col justify-end gap-5 px-8 pb-12 md:px-16 md:pb-16">
        <h1 className="text-style-secondary leading-none text-text-inverse">
          {merchantsHero.title}
        </h1>
        <p className="text-style-body max-w-xl text-text-inverse">
          {merchantsHero.subtitle}
        </p>
      </div>
    </section>
  );
}
