import Image from "next/image";

/** Removable after the night of November 19, 2026. */
export function GrandOpeningBanner() {
  return (
    <section className="relative isolate min-h-[220px] overflow-hidden bg-mpm-text">
      <Image
        src="/images/events/current/balloons.webp"
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-[1100px] flex-col items-center px-6 py-12 text-center text-text-inverse md:py-16">
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,5vw,3.5rem)] uppercase leading-none">
          Grand Opening Celebration Thursday 11/19!
        </h2>
        <p className="text-style-body mt-4 max-w-3xl">
          Join us for an evening of music, activities and more from 4pm-8pm
          throughout the Market
        </p>
      </div>
    </section>
  );
}
