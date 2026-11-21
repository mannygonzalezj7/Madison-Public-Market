import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  eventsHero,
  formatEventDateTime,
  rentEventSpace,
  sortEventsByDate,
  type UpcomingEvent,
} from "@/content/events";

export function EventsHero() {
  return (
    <section className="page-hero relative isolate overflow-hidden">
      <Image
        src={eventsHero.image.src}
        alt={eventsHero.image.alt}
        fill
        className="object-cover"
        sizes="100vw"
        priority
      />
      <div className="page-hero-overlay absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex h-full max-w-[1280px] flex-col justify-end px-6 py-12 md:px-16 md:py-16">
        <h1 className="text-style-secondary leading-none text-text-inverse">
          {eventsHero.title}
        </h1>
        <p className="text-style-body mt-2 max-w-xl font-medium text-text-inverse">
          {eventsHero.subtitle}
        </p>
      </div>
    </section>
  );
}

export function UpcomingEventsSection({
  events: eventsProp,
}: {
  events: UpcomingEvent[];
}) {
  const events = sortEventsByDate(eventsProp);

  return (
    <section id="upcoming" className="bg-secondary px-6 py-12 md:px-16 md:py-16">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <article
              key={event.id}
              className="flex flex-col border-[7px] border-accent bg-secondary p-5"
            >
              <div className="relative mb-4 aspect-[341/233] w-full overflow-hidden bg-surface">
                <Image
                  src={event.image}
                  alt={event.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 360px"
                />
              </div>
              <h2 className="font-[family-name:var(--font-body)] text-xl font-bold text-mpm-text md:text-2xl">
                {event.name}
              </h2>
              <p className="text-style-body mt-3 flex-1 text-mpm-text">
                {event.description}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <span className="inline-flex items-center justify-center rounded-full border-[3px] border-accent bg-secondary px-5 py-2 text-center font-[family-name:var(--font-body)] text-base font-medium text-accent">
                  {formatEventDateTime(event)}
                </span>
                <ButtonLink
                  href={event.href}
                  className="px-6 text-sm md:text-base"
                  {...(event.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  Click for more info!
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RentEventSpaceSection() {
  return (
    <section className="bg-secondary px-6 py-12 md:px-16 md:py-16">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative aspect-[4/3] w-full max-w-[360px] overflow-hidden">
          <Image
            src={rentEventSpace.image.src}
            alt={rentEventSpace.image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 560px"
          />
        </div>
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,5vw,3.25rem)] leading-none uppercase text-mpm-text">
            {rentEventSpace.title}
          </h2>
          <p className="text-style-body mt-6 text-mpm-text">
            {rentEventSpace.body}{" "}
            <a
              href={`mailto:${rentEventSpace.email}`}
              className="font-medium text-mpm-text underline underline-offset-4"
            >
              {rentEventSpace.email}
            </a>
          </p>
          <p className="text-style-body mt-6 font-medium text-mpm-text">
            {rentEventSpace.comingSoonTitle}
          </p>
          <ul className="text-style-body mt-3 list-disc space-y-2 pl-5 text-mpm-text">
            {rentEventSpace.comingSoon.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
