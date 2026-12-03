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

function chicagoTodayISO(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** Hide events whose Chicago calendar date is already over. */
function upcomingOnly(items: readonly UpcomingEvent[]): UpcomingEvent[] {
  const today = chicagoTodayISO();
  return sortEventsByDate(items).filter((event) => event.dateISO >= today);
}

export async function getEvents(): Promise<UpcomingEvent[]> {
  // Local preview reads the static list so December events can be reviewed
  // before the shared database (which production also reads) is updated.
  if (process.env.NODE_ENV === "development") {
    return upcomingOnly(upcomingEvents.items);
  }

  const supabase = tryCreatePublicClient();
  if (!supabase) return upcomingOnly(upcomingEvents.items);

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
      return upcomingOnly(upcomingEvents.items);
    }

    return upcomingOnly((data as EventRow[]).map(mapRow));
  } catch {
    return upcomingOnly(upcomingEvents.items);
  }
}
