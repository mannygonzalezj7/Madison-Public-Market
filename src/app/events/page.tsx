import type { Metadata } from "next";
import {
  EventsHero,
  RentEventSpaceSection,
  UpcomingEventsSection,
} from "@/components/events/EventsSections";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { eventsPageMeta } from "@/content/events";
import { getEvents } from "@/lib/content/get-events";
import {
  buildBreadcrumbJsonLd,
  buildEventListJsonLd,
  createPageMetadata,
} from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = createPageMetadata({
  title: eventsPageMeta.title,
  description: eventsPageMeta.description,
  path: "/events",
  image: "/images/events/hero.webp",
  imageAlt: "Community gathering inside Madison Public Market",
});

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <>
      <JsonLd data={buildEventListJsonLd(events)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
        ])}
      />
      <SiteHeader />
      <main id="main" className="flex-1">
        <EventsHero />
        <UpcomingEventsSection events={events} />
        <RentEventSpaceSection />
      </main>
      <SiteFooter />
    </>
  );
}
