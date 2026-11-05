# Content migration notes

Homepage and About page copy currently live in [`src/content/home.ts`](src/content/home.ts) and [`src/content/about.ts`](src/content/about.ts) as **temporary static content** sourced from the live WordPress site ([madisonpublicmarket.org](https://madisonpublicmarket.org/)).

Homepage images are stored under [`public/images/home/`](public/images/home/) (imported from the full-size asset pack).

## Runtime loaders (Cloudflare-ready)

| Loader | Tables | Fallback |
| --- | --- | --- |
| [`src/lib/content/get-home.ts`](src/lib/content/get-home.ts) | optional `market_hours` | [`src/content/home.ts`](src/content/home.ts) |
| [`src/lib/content/get-merchants.ts`](src/lib/content/get-merchants.ts) | `merchants` | [`src/content/merchants.ts`](src/content/merchants.ts) + details |
| [`src/lib/content/get-events.ts`](src/lib/content/get-events.ts) | `events` | [`src/content/events.ts`](src/content/events.ts) |
| [`src/lib/content/get-testimonials.ts`](src/lib/content/get-testimonials.ts) | `testimonials` | empty list (placeholder UI) |

Requires `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY`. If unset or a query fails, the site uses static content.

Shared TypeScript shapes: [`src/lib/content/types.ts`](src/lib/content/types.ts), [`src/lib/content/db-types.ts`](src/lib/content/db-types.ts).

## Phase 1 tables (live in Supabase)

Project: **Madison Public Market** (`fiufvuunqtdbqoxhfbyh`)

| Table | Purpose | Public site sees |
| --- | --- | --- |
| `merchants` | Directory + detail pages | Rows with `is_published = true` and `coming_soon = false` |
| `events` | Events page cards | Rows with `is_published = true` |
| `testimonials` | Future “Community Stories” | Rows with `is_published = true` (drafts stay hidden) |

### Key merchant fields

`slug`, `name`, `display_name`, `categories` (`food` \| `bar` \| `shopping` \| `family`), `stall_id`, `stall_ids`, `about`, `location`, `hours`, `directory_hours`, `website`, `instagram`, `facebook`, `google`, `image_src`, `image_alt`, `gallery` (jsonb `{src,alt}[]`), `sort_order`, `is_published`, `coming_soon`

### Key event fields

`slug`, `name`, `description`, `starts_at`, `ends_at`, `time_label`, `href`, `image_src`, `image_alt`, `is_published`, `sort_order`

### Key testimonial fields

`quote`, `attribution`, `image_src`, `image_alt`, `sort_order`, `is_published`

## Staff editing (Phase 1 — Supabase dashboard)

1. Open [Supabase Table Editor](https://supabase.com/dashboard/project/fiufvuunqtdbqoxhfbyh/editor) for the Madison Public Market project.
2. **Publish / unpublish:** toggle `is_published` (false hides the row from the public site).
3. **Merchant images** already live in Storage bucket `merchant-media` and are linked from each merchant row (`image_src` and `gallery`).
   - To replace an image: upload a new file in [Storage → merchant-media](https://supabase.com/dashboard/project/fiufvuunqtdbqoxhfbyh/storage/buckets/merchant-media), copy the public URL, and paste it into that merchant’s `image_src` or `gallery` `src`.
   - Event and testimonial images still use site paths until those files are migrated. Buckets `event-media` and `testimonial-media` are ready for later uploads.
4. **Order:** lower `sort_order` appears first.
5. **Testimonials:** leave drafts with `is_published = false` until ready; the homepage shows a “coming soon” placeholder until something is published.

## Seed / re-seed from static TypeScript

```bash
npx tsx scripts/seed-supabase.ts > scripts/seed-output.sql
supabase db query --linked -f scripts/seed-output.sql
```

## Deploy env (Cloudflare Workers)

```bash
npx wrangler secret put NEXT_PUBLIC_SUPABASE_URL
npx wrangler secret put NEXT_PUBLIC_SUPABASE_ANON_KEY
```

Local: copy [`.env.example`](.env.example) → `.env.local` with the same values.

For OpenNext production builds, also set these in the environment used for `npm run deploy` (build-time + Worker runtime).

## Storage buckets

Public read buckets: `merchant-media` (merchant logos + galleries — **linked**), `event-media`, `testimonial-media`.

## Phase 2 (later)

Authenticated `/admin` UI for CRUD + uploads. Not built yet.

## Token note

Global color and text styles stay in CSS ([`src/styles/tokens.css`](src/styles/tokens.css)); only **content** moves to Supabase.
