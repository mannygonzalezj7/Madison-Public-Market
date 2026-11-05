import type { Testimonial, TestimonialRow } from "@/lib/content/db-types";
import { tryCreatePublicClient } from "@/lib/supabase/public";

function mapRow(row: TestimonialRow): Testimonial {
  return {
    id: row.id,
    quote: row.quote,
    attribution: row.attribution,
    image:
      row.image_src && row.image_alt
        ? { src: row.image_src, alt: row.image_alt }
        : row.image_src
          ? { src: row.image_src, alt: row.attribution }
          : undefined,
  };
}

/** Published testimonials only. Empty until staff publish rows. */
export async function getTestimonials(): Promise<Testimonial[]> {
  const supabase = tryCreatePublicClient();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("testimonials")
      .select(
        "id, quote, attribution, image_src, image_alt, sort_order, is_published",
      )
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data?.length) return [];
    return (data as TestimonialRow[]).map(mapRow);
  } catch {
    return [];
  }
}
