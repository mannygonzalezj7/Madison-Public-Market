import Image from "next/image";
import { AccentBar } from "@/components/ui/AccentBar";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  donateCause,
  donateHero,
  givebutter,
} from "@/content/donate";

export function DonateHero() {
  return (
    <section className="page-hero relative isolate overflow-hidden">
      <Image
        src={donateHero.image.src}
        alt={donateHero.image.alt}
        fill
        className="object-cover"
        sizes="100vw"
        priority
      />
      <div className="page-hero-overlay absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex h-full max-w-[1280px] flex-col justify-end px-6 py-12 md:px-16 md:py-16">
        <h1 className="text-style-secondary leading-none text-text-inverse">
          {donateHero.title}
        </h1>
        <p className="text-style-body mt-3 max-w-xl font-medium text-text-inverse">
          {donateHero.overlay}
        </p>
      </div>
    </section>
  );
}

export function DonateCauseSection() {
  return (
    <section className="bg-secondary px-6 py-12 md:px-16 md:py-16">
      <div className="mx-auto grid max-w-[1200px] items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex gap-4 md:gap-5">
          <AccentBar orientation="vertical" />
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.6rem,5.5vw,4.25rem)] leading-[0.95] uppercase text-mpm-text">
              Donate for a
              <br />
              good cause
            </h2>
            {donateCause.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="mt-5 font-[family-name:var(--font-body)] text-base leading-relaxed text-mpm-text md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden border-[8px] border-accent bg-secondary lg:aspect-[5/4]">
          <Image
            src={donateCause.image.src}
            alt={donateCause.image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 560px"
          />
        </div>
      </div>
    </section>
  );
}

/** Brand close — logo, name, tagline, Donate CTA */
export function GivebutterSection() {
  return (
    <section className="bg-secondary px-6 py-14 md:px-16 md:py-20">
      <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
        <div className="relative mx-auto aspect-square w-full max-w-[160px] md:max-w-[200px]">
          <Image
            src={givebutter.logo.src}
            alt={givebutter.logo.alt}
            fill
            className="object-contain"
            sizes="200px"
            priority
          />
        </div>
        <h2 className="mt-6 font-[family-name:var(--font-display)] text-[clamp(1.75rem,4vw,2.75rem)] uppercase leading-none text-mpm-text">
          {givebutter.brandName}
        </h2>
        <p className="mt-3 font-[family-name:var(--font-body)] text-base text-mpm-text md:text-lg">
          {givebutter.tagline}
        </p>
        <ButtonLink
          href={givebutter.campaignUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8"
        >
          {givebutter.label}
        </ButtonLink>
      </div>
    </section>
  );
}
