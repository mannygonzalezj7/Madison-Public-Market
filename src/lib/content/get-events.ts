import {
  sortEventsByDate,
  upcomingEvents,
  type UpcomingEvent,
} from "@/content/events";
import type { EventRow } from "@/lib/content/db-types";
import { tryCreatePublicClient } from "@/lib/supabase/public";

function formatDateLabel(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${month}/${day}/${year}`;
}

function mapRow(row: EventRow): UpcomingEvent {
  const starts = new Date(row.starts_at);
  const dateISO = Number.isNaN(starts.getTime())
    ? row.starts_at.slice(0, 10)
    : starts.toLocaleDateString("en-CA", { timeZone: "America/Chicago" });

  return {
    id: row.slug || row.id,
    name: row.name,
    description: row.description,
    dateLabel: formatDateLabel(dateISO),
    timeLabel: row.time_label ?? undefined,
    dateISO,
    href: row.href,
    image: row.image_src,
    imageAlt: row.image_alt || row.name,
  };
}

export async function getEvents(): Promise<UpcomingEvent[]> {
  const supabase = tryCreatePublicClient();
  if (!supabase) return sortEventsByDate(upcomingEvents.items);

  try {
    const { data, error } = await supabase
      .from("events")
      .select(
        "id, slug, name, description, starts_at, ends_at, time_label, href, image_src, image_alt, is_published, sort_order",
      )
      .eq("is_published", true)
      .order("starts_at", { ascending: true })
      .order("sort_order", { ascending: true });

    if (error || !data?.length) {
      return sortEventsByDate(upcomingEvents.items);
    }

    return sortEventsByDate((data as EventRow[]).map(mapRow));
  } catch {
    return sortEventsByDate(upcomingEvents.items);
  }
}
