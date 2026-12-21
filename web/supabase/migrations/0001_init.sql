-- Infinity Mall portal — initial schema.
-- Run in the Supabase SQL editor (or `supabase db push`) before seed.sql.
-- Every table has Row Level Security ON. The anon (public) key can only read
-- public data; all writes go through server code that uses the service role key.

-- ───────────────────────── tables ─────────────────────────

create table public.settings (
  id           smallint primary key default 1 check (id = 1), -- exactly one row
  mall_name    text not null,
  tagline_uz   text,
  address_uz   text not null,
  hours_uz     text not null,
  phone        text,
  telegram     text,  -- username without @
  instagram    text,  -- username without @
  map_url      text,  -- link to an outdoor map (Yandex / Google)
  updated_at   timestamptz not null default now()
);

create table public.floors (
  id       smallint primary key,
  level    smallint not null unique check (level between 1 and 20),
  name_uz  text not null,
  name_ru  text
);

create table public.categories (
  id       smallint primary key,
  slug     text not null unique,
  name_uz  text not null,
  name_ru  text,
  icon     text,             -- emoji for now
  sort     smallint not null default 0
);

create table public.stores (
  id                     uuid primary key default gen_random_uuid(),
  slug                   text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name                   text not null,
  category_id            smallint not null references public.categories(id),
  floor_id               smallint not null references public.floors(id),
  unit_code              text not null unique,  -- id of the store's zone in the floor SVG
  short_description_uz   text,
  description_uz         text,
  short_description_ru   text,
  description_ru         text,
  product_types          text[] not null default '{}',
  origin                 text,                  -- e.g. 'Turkiya' (country of the goods)
  aliases                text[] not null default '{}', -- other spellings, e.g. Cyrillic name
  logo_url               text,
  photos                 text[] not null default '{}',
  phone                  text,
  telegram               text,
  instagram              text,
  hours                  text,
  is_temporarily_closed  boolean not null default false,
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);
create index stores_category_idx on public.stores (category_id);
create index stores_floor_idx on public.stores (floor_id);

create table public.promotions (
  id               uuid primary key default gen_random_uuid(),
  store_id         uuid references public.stores(id) on delete cascade, -- null = whole mall
  title_uz         text not null,
  description_uz   text,
  conditions_uz    text,
  title_ru         text,
  description_ru   text,
  conditions_ru    text,
  image_url        text,
  starts_at        timestamptz not null,
  ends_at          timestamptz not null,
  is_published     boolean not null default true,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  check (ends_at > starts_at)
);
create index promotions_active_idx on public.promotions (ends_at, starts_at) where is_published;

-- Anonymous analytics. No personal data: no IP address, no Telegram user id.
create table public.events (
  id             bigint generated always as identity primary key,
  type           text not null check (type in
                   ('search', 'search_zero', 'store_view', 'contact_click', 'promo_view', 'map_open')),
  source         text not null check (source in ('web', 'bot')),
  store_id       uuid references public.stores(id) on delete set null,
  promotion_id   uuid references public.promotions(id) on delete set null,
  query          text check (char_length(query) <= 100),
  results_count  integer check (results_count >= 0),
  created_at     timestamptz not null default now()
);
create index events_created_idx on public.events (created_at);
create index events_type_created_idx on public.events (type, created_at);

create table public.admins (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  email       text not null,
  created_at  timestamptz not null default now()
);

create table public.audit_log (
  id          bigint generated always as identity primary key,
  user_id     uuid references auth.users(id) on delete set null,
  action      text not null check (action in ('create', 'update', 'delete')),
  entity      text not null,
  entity_id   text not null,
  diff        jsonb,
  created_at  timestamptz not null default now()
);

-- keep updated_at fresh
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger stores_touch before update on public.stores
  for each row execute function public.touch_updated_at();
create trigger promotions_touch before update on public.promotions
  for each row execute function public.touch_updated_at();
create trigger settings_touch before update on public.settings
  for each row execute function public.touch_updated_at();

-- ───────────────────────── row level security ─────────────────────────

alter table public.settings   enable row level security;
alter table public.floors     enable row level security;
alter table public.categories enable row level security;
alter table public.stores     enable row level security;
alter table public.promotions enable row level security;
alter table public.events     enable row level security;
alter table public.admins     enable row level security;
alter table public.audit_log  enable row level security;

-- Public, read-only catalog data.
create policy "public read settings"   on public.settings   for select to anon, authenticated using (true);
create policy "public read floors"     on public.floors     for select to anon, authenticated using (true);
create policy "public read categories" on public.categories for select to anon, authenticated using (true);
create policy "public read stores"     on public.stores     for select to anon, authenticated using (true);

-- Only promotions that are published and running right now are public.
create policy "public read active promotions" on public.promotions
  for select to anon, authenticated
  using (is_published and now() >= starts_at and now() < ends_at);

-- events, admins, audit_log: no policies → anon cannot read or write them.
-- The server writes events with the service role key (which bypasses RLS).
