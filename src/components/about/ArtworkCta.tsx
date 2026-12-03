import { ButtonLink } from "@/components/ui/ButtonLink";
import { artwork } from "@/content/about";

export function ArtworkCta() {
  return (
    <section
      id="artwork"
      className="scroll-mt-24 bg-accent"
    >
      <div className="h-[7px] w-full bg-yellow" aria-hidden="true" />
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-4 px-6 py-8 text-center md:px-16">
        <h2 className="whitespace-pre-line font-[family-name:var(--font-display)] text-[clamp(2.4rem,5vw,4rem)] uppercase leading-tight text-text-inverse">
          {"Explore featured artwork\nin the Market!"}
        </h2>
        <ButtonLink href={artwork.cta.href} className="min-h-[64px] px-14 py-4 text-xl">
          {artwork.cta.label}
        </ButtonLink>
      </div>
      <div className="h-[7px] w-full bg-yellow" aria-hidden="true" />
    </section>
  );
}
