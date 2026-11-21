import type { ReactNode } from "react";
import Image from "next/image";
import { visit } from "@/content/home";
import { AccentBar } from "@/components/ui/AccentBar";

function VisitIcon({
  src,
  children,
}: {
  src?: string;
  children?: ReactNode;
}) {
  return (
    <span
      className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center text-mpm-text [&_svg]:size-5"
      aria-hidden="true"
    >
      {src ? (
        <Image src={src} alt="" width={22} height={22} className="object-contain" />
      ) : (
        children
      )}
    </span>
  );
}

function LocationCard() {
  return (
    <div className="rounded-sm bg-[#f3d6c8] p-5 tablet:p-6">
      <div className="flex items-start gap-3">
        <VisitIcon src="/icons/icon-pin.svg" />
        <div>
          <p className="text-style-body !font-bold">{visit.location.label}</p>
          <p className="text-style-body mt-1 whitespace-pre-line">
            {visit.location.address}
          </p>
        </div>
      </div>
    </div>
  );
}

function HoursCard() {
  return (
    <div className="rounded-sm bg-[#f6e7d2] p-5 tablet:p-6">
      <div className="flex items-start gap-3">
        <VisitIcon src="/icons/icon-clock.svg" />
        <div className="w-full">
          <p className="text-style-body !font-bold">{visit.hours.label}</p>
          {visit.hours.closedNote ? (
            <p className="text-style-body mt-2">{visit.hours.closedNote}</p>
          ) : null}
          <ul className="text-style-body mt-3 space-y-1">
            {visit.hours.rows.map((row) => (
              <li key={row.day}>
                <p>
                  {row.day}: {row.time}
                </p>
                {row.note ? <p className="italic">{row.note}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function GettingThereCard() {
  return (
    <div className="rounded-sm bg-[#e4ece7] p-5 tablet:p-6">
      <div className="flex items-start gap-3">
        <VisitIcon src="/icons/icon-car.svg" />
        <div>
          <p className="text-style-body !font-bold">
            {visit.gettingThere.title}
          </p>
          <div className="mt-3 space-y-3">
            {visit.gettingThere.modes.map((mode) => (
              <div key={mode.label}>
                <p className="text-style-body !font-bold">{mode.label}</p>
                <ul className="text-style-body mt-1 space-y-0.5">
                  {mode.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {visit.gettingThere.petsNote ? (
            <p className="text-style-body mt-4 !font-bold uppercase">
              {visit.gettingThere.petsNote}
            </p>
          ) : null}
          {visit.gettingThere.parkingNote ? (
            <p className="text-style-body mt-3 text-sm text-neutral-brown">
              {visit.gettingThere.parkingNote}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function MapPanel() {
  return (
    <div
      className="h-full overflow-hidden border border-solid border-primary"
      style={{ borderWidth: "var(--mpm-accent-thickness)" }}
    >
      <div className="relative aspect-[4/3] w-full desktop:aspect-[5/4] desktop:max-h-[420px]">
        <iframe
          title={visit.map.alt}
          src={visit.map.embedUrl}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export function VisitSection() {
  return (
    <section className="bg-surface" id="visit">
      <div className="mx-auto max-w-[1280px] px-5 py-12 tablet:px-8 desktop:px-12 desktop:py-16">
        <div className="grid gap-6 desktop:grid-cols-2 desktop:items-center desktop:gap-10">
          <div className="order-2 desktop:order-1">
            <MapPanel />
          </div>
          <div className="order-1 flex flex-col gap-4 desktop:order-2">
            <div>
              <h2 className="text-style-primary">{visit.title}</h2>
              <AccentBar className="mt-3" />
            </div>
            <LocationCard />
            <HoursCard />
            <GettingThereCard />
          </div>
        </div>
      </div>
    </section>
  );
}
