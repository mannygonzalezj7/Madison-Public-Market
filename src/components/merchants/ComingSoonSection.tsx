import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { merchantsComingSoon } from "@/content/merchants";

export function ComingSoonSection() {
  return (
    <section className="bg-secondary px-6 py-12 md:px-16 md:py-16">
      <div className="mx-auto flex max-w-[1100px] items-stretch gap-5 md:gap-8">
        <div className="w-2.5 shrink-0 bg-primary" aria-hidden="true" />
        <div className="flex min-w-0 flex-1 flex-col gap-8 desktop:flex-row desktop:items-center desktop:justify-between desktop:gap-12">
          <div className="max-w-[40rem]">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.25rem)] uppercase leading-none text-mpm-text">
              {merchantsComingSoon.headline}
            </h2>
            <p className="text-style-body mt-4 text-mpm-text">
              {merchantsComingSoon.body}
            </p>
            <ButtonLink href={merchantsComingSoon.cta.href} className="mt-8">
              {merchantsComingSoon.cta.label}
            </ButtonLink>
          </div>
          <div className="relative aspect-[16/10] w-full max-w-[420px] shrink-0 overflow-hidden">
            <Image
              src={merchantsComingSoon.image.src}
              alt={merchantsComingSoon.image.alt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 420px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
