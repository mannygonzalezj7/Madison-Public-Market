/**
 * Generate (and optionally print) SQL to seed merchants + events from static content.
 *
 *   npx tsx scripts/seed-supabase.ts > scripts/seed-output.sql
 */

import {
  getMerchantBySlug,
  merchantDirectoryOrder,
} from "../src/content/merchants";
import { upcomingEvents } from "../src/content/events";

const MERCHANT_MEDIA_BASE =
  "https://fiufvuunqtdbqoxhfbyh.supabase.co/storage/v1/object/public/merchant-media";

/** Keep merchant image URLs pointed at Storage so a re-seed does not revert to local paths. */
function merchantMediaUrl(src: string): string {
  if (src.startsWith("/images/merchants/")) {
    return MERCHANT_MEDIA_BASE + src.replace(/^\/images/, "");
  }
  return src;
}

function sqlString(value: string | null | undefined): string {
  if (value === null || value === undefined) return "null";
  return `'${value.replace(/'/g, "''")}'`;
}

function sqlTextArray(arr: string[] | undefined | null): string {
  if (!arr || arr.length === 0) return "'{}'::text[]";
  const inner = arr
    .map((v) => `"${v.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`)
    .join(",");
  return `ARRAY[${arr.map((v) => sqlString(v)).join(", ")}]::text[]`;
}

function sqlJsonb(value: unknown): string {
  return `${sqlString(JSON.stringify(value))}::jsonb`;
}

const merchantRows = merchantDirectoryOrder
  .map((slug, index) => {
    const merchant = getMerchantBySlug(slug);
    if (!merchant) return null;
    return { merchant, index };
  })
  .filter((row): row is NonNullable<typeof row> => Boolean(row));

const merchantValues = merchantRows
  .map(({ merchant: m, index }) => {
    return `(
  ${sqlString(m.slug)},
  ${sqlString(m.name)},
  ${sqlString(m.name)},
  ${sqlTextArray([...m.categories])},
  ${sqlString(m.stallId)},
  ${m.stallIds ? sqlTextArray(m.stallIds) : "null"},
  ${sqlString(m.about ?? null)},
  ${sqlString(m.location ?? null)},
  ${sqlTextArray(m.hours ?? [])},
  ${sqlTextArray(m.directoryHours ?? [])},
  ${sqlString(m.website ?? null)},
  ${sqlString(m.social?.instagram ?? null)},
  ${sqlString(m.social?.facebook ?? null)},
  ${sqlString(m.social?.google ?? null)},
  ${sqlString(merchantMediaUrl(m.image.src))},
  ${sqlString(m.image.alt)},
  ${sqlJsonb(
    (m.gallery ?? []).map((item) => ({
      ...item,
      src: merchantMediaUrl(item.src),
    })),
  )},
  ${index},
  true,
  false
)`;
  })
  .join(",\n");

const eventValues = upcomingEvents.items
  .map((event, index) => {
    return `(
  ${sqlString(event.id)},
  ${sqlString(event.name)},
  ${sqlString(event.description)},
  ${sqlString(`${event.dateISO}T12:00:00-06:00`)}::timestamptz,
  null,
  ${sqlString("timeLabel" in event ? (event.timeLabel as string | undefined) ?? null : null)},
  ${sqlString(event.href)},
  ${sqlString(event.image)},
  ${sqlString(event.imageAlt)},
  true,
  ${index}
)`;
  })
  .join(",\n");

const sql = `
insert into public.merchants (
  slug, name, display_name, categories, stall_id, stall_ids, about, location,
  hours, directory_hours, website, instagram, facebook, google,
  image_src, image_alt, gallery, sort_order, is_published, coming_soon
) values
${merchantValues}
on conflict (slug) do update set
  name = excluded.name,
  display_name = excluded.display_name,
  categories = excluded.categories,
  stall_id = excluded.stall_id,
  stall_ids = excluded.stall_ids,
  about = excluded.about,
  location = excluded.location,
  hours = excluded.hours,
  directory_hours = excluded.directory_hours,
  website = excluded.website,
  instagram = excluded.instagram,
  facebook = excluded.facebook,
  google = excluded.google,
  image_src = excluded.image_src,
  image_alt = excluded.image_alt,
  gallery = excluded.gallery,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published,
  coming_soon = excluded.coming_soon;

insert into public.events (
  slug, name, description, starts_at, ends_at, time_label, href,
  image_src, image_alt, is_published, sort_order
) values
${eventValues}
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  starts_at = excluded.starts_at,
  time_label = excluded.time_label,
  href = excluded.href,
  image_src = excluded.image_src,
  image_alt = excluded.image_alt,
  is_published = excluded.is_published,
  sort_order = excluded.sort_order;
`;

process.stdout.write(sql.trim() + "\n");
console.error(
  `Seed SQL ready: ${merchantRows.length} merchants, ${upcomingEvents.items.length} events`,
);
