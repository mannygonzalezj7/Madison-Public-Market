import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { merchantsComingSoon } from "@/content/merchants";

export function ComingSoonSection() {
  return (
    <section className="bg-surface px-6 py-12 md:px-16 md:py-16">
      <div className="mx-auto grid max-w-[1100px] items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3rem)] uppercase leading-none text-mpm-text">
            {merchantsComingSoon.title}
          </h2>
          <p className="mt-4 font-[family-name:var(--font-display)] text-xl uppercase text-primary md:text-2xl">
            {merchantsComingSoon.headline}
          </p>
          <p className="text-style-body mt-4 max-w-[54ch] text-mpm-text">
            {merchantsComingSoon.body}
          </p>
          <ButtonLink href={merchantsComingSoon.cta.href} className="mt-8">
            {merchantsComingSoon.cta.label}
          </ButtonLink>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={merchantsComingSoon.image.src}
            alt={merchantsComingSoon.image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 560px"
          />
        </div>
      </div>
    </section>
  );
}
