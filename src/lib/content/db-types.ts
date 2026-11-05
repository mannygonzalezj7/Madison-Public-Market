export type MerchantRow = {
  id: string;
  slug: string;
  name: string;
  display_name: string | null;
  categories: string[];
  stall_id: string | null;
  stall_ids: string[] | null;
  about: string | null;
  location: string | null;
  hours: string[];
  directory_hours: string[];
  website: string | null;
  instagram: string | null;
  facebook: string | null;
  google: string | null;
  image_src: string;
  image_alt: string;
  gallery: { src: string; alt: string }[] | null;
  sort_order: number;
  is_published: boolean;
  coming_soon: boolean;
};

export type EventRow = {
  id: string;
  slug: string | null;
  name: string;
  description: string;
  starts_at: string;
  ends_at: string | null;
  time_label: string | null;
  href: string;
  image_src: string;
  image_alt: string;
  is_published: boolean;
  sort_order: number;
};

export type TestimonialRow = {
  id: string;
  quote: string;
  attribution: string;
  image_src: string | null;
  image_alt: string | null;
  sort_order: number;
  is_published: boolean;
};

export type Testimonial = {
  id: string;
  quote: string;
  attribution: string;
  image?: { src: string; alt: string };
};
