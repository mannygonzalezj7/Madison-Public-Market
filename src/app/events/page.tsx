import type { Metadata } from "next";
import {
  EventsHero,
  RentEventSpaceSection,
  UpcomingEventsSection,
} from "@/components/events/EventsSections";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { eventsPageMeta, upcomingEvents } from "@/content/events";
import {
  buildBreadcrumbJsonLd,
  buildEventListJsonLd,
  createPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: eventsPageMeta.title,
  description: eventsPageMeta.description,
  path: "/events",
  image: "/images/events/hero.webp",
  imageAlt: "Community gathering inside Madison Public Market",
});

export default function EventsPage() {
  return (
    <>
      <JsonLd data={buildEventListJsonLd(upcomingEvents.items)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
        ])}
      />
      <SiteHeader />
      <main id="main" className="flex-1">
        <EventsHero />
        <UpcomingEventsSection />
        <RentEventSpaceSection />
      </main>
      <SiteFooter />
    </>
  );
}
