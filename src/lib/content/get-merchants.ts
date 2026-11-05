import {
  getMerchantBySlug as getStaticMerchantBySlug,
  getMerchantsWithDetails,
  merchantDirectoryOrder,
  type Merchant,
  type MerchantCategory,
} from "@/content/merchants";
import type { MerchantRow } from "@/lib/content/db-types";
import { tryCreatePublicClient } from "@/lib/supabase/public";

const VALID_CATEGORIES = new Set<MerchantCategory>([
  "food",
  "bar",
  "shopping",
  "family",
]);

function mapRow(row: MerchantRow): Merchant {
  const categories = (row.categories ?? []).filter((category): category is MerchantCategory =>
    VALID_CATEGORIES.has(category as MerchantCategory),
  );

  return {
    slug: row.slug,
    name: row.display_name?.trim() || row.name,
    image: {
      src: row.image_src,
      alt: row.image_alt || row.name,
    },
    categories,
    stallId: row.stall_id,
    stallIds: row.stall_ids ?? undefined,
    about: row.about,
    location: row.location,
    hours: row.hours?.length ? row.hours : undefined,
    directoryHours: row.directory_hours?.length
      ? row.directory_hours
      : undefined,
    website: row.website ?? undefined,
    gallery: Array.isArray(row.gallery) ? row.gallery : undefined,
    social: {
      instagram: row.instagram ?? undefined,
      facebook: row.facebook ?? undefined,
      google: row.google ?? undefined,
    },
  };
}

function staticMerchants(): Merchant[] {
  return getMerchantsWithDetails();
}

/** Published merchants ordered for directory / map. */
export async function getMerchants(): Promise<Merchant[]> {
  const supabase = tryCreatePublicClient();
  if (!supabase) return staticMerchants();

  try {
    const { data, error } = await supabase
      .from("merchants")
      .select(
        "id, slug, name, display_name, categories, stall_id, stall_ids, about, location, hours, directory_hours, website, instagram, facebook, google, image_src, image_alt, gallery, sort_order, is_published, coming_soon",
      )
      .eq("is_published", true)
      .eq("coming_soon", false)
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true });

    if (error || !data?.length) return staticMerchants();
    return (data as MerchantRow[]).map(mapRow);
  } catch {
    return staticMerchants();
  }
}

export async function getMerchantBySlug(
  slug: string,
): Promise<Merchant | undefined> {
  const supabase = tryCreatePublicClient();
  if (!supabase) return getStaticMerchantBySlug(slug);

  try {
    const { data, error } = await supabase
      .from("merchants")
      .select(
        "id, slug, name, display_name, categories, stall_id, stall_ids, about, location, hours, directory_hours, website, instagram, facebook, google, image_src, image_alt, gallery, sort_order, is_published, coming_soon",
      )
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();

    if (error || !data) {
      return getStaticMerchantBySlug(slug);
    }

    return mapRow(data as MerchantRow);
  } catch {
    return getStaticMerchantBySlug(slug);
  }
}

export async function getMerchantSlugs(): Promise<string[]> {
  const merchants = await getMerchants();
  if (merchants.length) return merchants.map((merchant) => merchant.slug);
  return [...merchantDirectoryOrder];
}

export function getAdjacentFromList(
  merchants: Merchant[],
  slug: string,
): { previous: Merchant; next: Merchant } | null {
  if (merchants.length < 2) return null;
  const index = merchants.findIndex((merchant) => merchant.slug === slug);
  if (index === -1) return null;

  const previous =
    merchants[(index - 1 + merchants.length) % merchants.length] ??
    merchants[0];
  const next = merchants[(index + 1) % merchants.length] ?? merchants[0];
  return { previous, next };
}

/** Food = first half of directory order when using static; otherwise by category. */
export function splitDirectoryGroups(merchants: Merchant[]): {
  food: Merchant[];
  retail: Merchant[];
} {
  const food = merchants.filter((merchant) =>
    merchant.categories.some((category) => category === "food" || category === "bar"),
  );
  const retail = merchants.filter(
    (merchant) =>
      !merchant.categories.some(
        (category) => category === "food" || category === "bar",
      ),
  );

  // Preserve seeded sort_order: if both groups empty somehow, return all as food
  if (!food.length && !retail.length) {
    return { food: merchants, retail: [] };
  }

  return { food, retail };
}
