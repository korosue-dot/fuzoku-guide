-- Japan Venue Guide — Supabase schema
-- Run this in the SQL editor of the EXISTING shared Supabase project
-- "Approach AI" (Dashboard > SQL Editor > New query).
-- All tables live in a dedicated Postgres schema named `site_all`
-- to avoid collisions with other work in the shared project.
--
-- IMPORTANT: after running this, add `site_all` to the project's
-- exposed schemas (Dashboard > Project Settings > API >
-- "Exposed schemas") or the REST API / supabase-js cannot see it.
--
-- SECURITY: the service-role key bypasses Row Level Security.
-- Never expose it client-side or in NEXT_PUBLIC_* variables.
-- The website uses only the anon (public) key with the RLS policies below.

create extension if not exists "pgcrypto";

create schema if not exists site_all;

-- PostgREST roles need schema usage + table select grants;
-- Row Level Security below still controls which rows are visible.
grant usage on schema site_all to anon, authenticated;
grant select on all tables in schema site_all to anon, authenticated;
alter default privileges in schema site_all
  grant select on tables to anon, authenticated;

create table if not exists site_all.regions (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_en text not null,
  name_ja text,
  created_at timestamptz not null default now()
);

create table if not exists site_all.cities (
  id uuid primary key default gen_random_uuid(),
  region_id uuid references site_all.regions(id) on delete set null,
  slug text unique not null,
  name_en text not null,
  name_ja text,
  prefecture text,
  created_at timestamptz not null default now()
);

create table if not exists site_all.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_en text not null,
  name_ja text,
  category_group text not null check (category_group in ('store', 'dispatch')),
  description_en text,
  created_at timestamptz not null default now()
);

create table if not exists site_all.venues (
  id uuid primary key default gen_random_uuid(),
  city_id uuid references site_all.cities(id) on delete set null,
  category_id uuid references site_all.categories(id) on delete set null,
  slug text unique,
  name text not null,
  area text,
  is_sample boolean not null default false,
  is_published boolean not null default false,
  -- unknown until checked against an official source; never guess.
  foreigner_acceptance text not null default 'unknown'
    check (foreigner_acceptance in ('accepted', 'not_accepted', 'unknown')),
  english_support text not null default 'unknown'
    check (english_support in ('full', 'basic', 'none', 'unknown')),
  id_requirements text,
  price_range text,
  reservation_method text,
  payment_methods text[] not null default '{}',
  official_url text,
  nearest_station text,
  hours text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists site_all.verifications (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid not null references site_all.venues(id) on delete cascade,
  status text not null default 'unverified'
    check (status in ('verified', 'official_site', 'unverified')),
  last_verified_at date,
  source text, -- e.g. official website URL, phone confirmation, in-person check
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists venues_city_idx on site_all.venues(city_id);
create index if not exists venues_category_idx on site_all.venues(category_id);
create index if not exists verifications_venue_idx on site_all.verifications(venue_id);

-- Row Level Security: public read for reference data and published venues only.
alter table site_all.regions enable row level security;
alter table site_all.cities enable row level security;
alter table site_all.categories enable row level security;
alter table site_all.venues enable row level security;
alter table site_all.verifications enable row level security;

create policy "Public read regions" on site_all.regions for select using (true);
create policy "Public read cities" on site_all.cities for select using (true);
create policy "Public read categories" on site_all.categories for select using (true);
create policy "Public read published venues" on site_all.venues
  for select using (is_published = true);
create policy "Public read verifications of published venues" on site_all.verifications
  for select using (
    exists (
      select 1 from site_all.venues v
      where v.id = verifications.venue_id and v.is_published = true
    )
  );

-- No public insert/update/delete policies: writes happen via the Supabase
-- dashboard or a server-side service-role key (never exposed to browsers).

-- Seed reference data (cities/categories only — no real venues).
insert into site_all.categories (slug, name_en, name_ja, category_group) values
  ('soapland', 'Soapland', 'ソープランド', 'store'),
  ('store-health', 'Store Health', '店舗型ヘルス', 'store'),
  ('pin-salon', 'Pin Salon', 'ピンサロ', 'store'),
  ('image-club', 'Image Club', 'イメクラ・オナクラ', 'store'),
  ('sm-club', 'SM Club', 'SMクラブ', 'store'),
  ('sensual-massage', 'Sensual Massage', '性感マッサージ', 'store'),
  ('delivery-health', 'Delivery Health', 'デリヘル', 'dispatch'),
  ('hotel-health', 'Hotel Health', 'ホテヘル', 'dispatch'),
  ('other-dispatch', 'Other Dispatch', 'その他の派遣型', 'dispatch')
on conflict (slug) do nothing;

insert into site_all.cities (slug, name_en, name_ja) values
  ('tokyo', 'Tokyo', '東京'),
  ('osaka', 'Osaka', '大阪'),
  ('nagoya', 'Nagoya', '名古屋'),
  ('fukuoka', 'Fukuoka', '福岡'),
  ('sapporo', 'Sapporo', '札幌'),
  ('kyoto', 'Kyoto', '京都'),
  ('kobe', 'Kobe', '神戸'),
  ('hiroshima', 'Hiroshima', '広島'),
  ('sendai', 'Sendai', '仙台'),
  ('okayama', 'Okayama', '岡山')
on conflict (slug) do nothing;
