-- Merchants, events, testimonials (Phase 1 CMS)
-- Public read of published rows via anon key; writes via Supabase dashboard.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- merchants
-- ---------------------------------------------------------------------------
create table public.merchants (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  display_name text,
  categories text[] not null default '{}',
  stall_id text,
  stall_ids text[],
  about text,
  location text,
  hours text[] not null default '{}',
  directory_hours text[] not null default '{}',
  website text,
  instagram text,
  facebook text,
  google text,
  image_src text not null,
  image_alt text not null default '',
  gallery jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  coming_soon boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint merchants_categories_valid check (
    categories <@ array['food', 'bar', 'shopping', 'family']::text[]
  )
);

create index merchants_published_sort_idx
  on public.merchants (is_published, sort_order, name);

create index merchants_slug_idx on public.merchants (slug);

-- ---------------------------------------------------------------------------
-- events
-- ---------------------------------------------------------------------------
create table public.events (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  name text not null,
  description text not null default '',
  starts_at timestamptz not null,
  ends_at timestamptz,
  time_label text,
  href text not null default '/',
  image_src text not null,
  image_alt text not null default '',
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index events_published_starts_idx
  on public.events (is_published, starts_at, sort_order);

-- ---------------------------------------------------------------------------
-- testimonials (future — mostly unpublished drafts for now)
-- ---------------------------------------------------------------------------
create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  attribution text not null,
  image_src text,
  image_alt text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index testimonials_published_sort_idx
  on public.testimonials (is_published, sort_order);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger merchants_set_updated_at
  before update on public.merchants
  for each row execute function public.set_updated_at();

create trigger events_set_updated_at
  before update on public.events
  for each row execute function public.set_updated_at();

create trigger testimonials_set_updated_at
  before update on public.testimonials
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- RLS: public can read published rows only
-- ---------------------------------------------------------------------------
alter table public.merchants enable row level security;
alter table public.events enable row level security;
alter table public.testimonials enable row level security;

create policy "Public read published merchants"
  on public.merchants
  for select
  to anon, authenticated
  using (is_published = true);

create policy "Public read published events"
  on public.events
  for select
  to anon, authenticated
  using (is_published = true);

create policy "Public read published testimonials"
  on public.testimonials
  for select
  to anon, authenticated
  using (is_published = true);

-- ---------------------------------------------------------------------------
-- Storage buckets (public read; dashboard uploads in Phase 1)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'merchant-media',
    'merchant-media',
    true,
    10485760,
    array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  ),
  (
    'event-media',
    'event-media',
    true,
    10485760,
    array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  ),
  (
    'testimonial-media',
    'testimonial-media',
    true,
    5242880,
    array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  )
on conflict (id) do nothing;

create policy "Public read merchant-media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'merchant-media');

create policy "Public read event-media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'event-media');

create policy "Public read testimonial-media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'testimonial-media');

-- Placeholder draft testimonials so staff see the table shape
insert into public.testimonials (quote, attribution, sort_order, is_published)
values
  (
    'Replace this draft with a real community story when ready to publish.',
    'Madison Public Market visitor',
    0,
    false
  ),
  (
    'Second draft testimonial — keep unpublished until approved.',
    'Local merchant partner',
    1,
    false
  );
