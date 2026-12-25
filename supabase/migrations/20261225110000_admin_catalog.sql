create or replace function public.is_catalog_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role' = 'admin', false)
$$;

create table if not exists public.artists (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  country_code text not null default 'ZW' check (country_code ~ '^[A-Z]{2}$'),
  bio text not null default '' check (char_length(bio) <= 4000),
  image_url text check (image_url is null or image_url ~ '^https?://'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.songs (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 200),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  primary_artist_id uuid not null references public.artists (id) on delete restrict,
  collaborators text[] not null default '{}',
  genre text not null check (char_length(btrim(genre)) between 1 and 120),
  release_date date not null,
  cover_art_url text not null check (cover_art_url ~ '^https?://'),
  listening_url text not null check (listening_url ~ '^https?://'),
  producer text check (producer is null or char_length(producer) <= 160),
  label text check (label is null or char_length(label) <= 160),
  rights_confirmed boolean not null check (rights_confirmed),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (cardinality(collaborators) <= 20)
);

alter table public.artists enable row level security;
alter table public.songs enable row level security;

grant select on public.artists, public.songs to anon, authenticated;
grant insert, update on public.artists, public.songs to authenticated;

create policy "Catalog is publicly readable: artists"
  on public.artists for select to anon, authenticated
  using (true);
create policy "Catalog is publicly readable: songs"
  on public.songs for select to anon, authenticated
  using (true);

create policy "Catalog administrators can create artists"
  on public.artists for insert to authenticated
  with check (public.is_catalog_admin());
create policy "Catalog administrators can update artists"
  on public.artists for update to authenticated
  using (public.is_catalog_admin())
  with check (public.is_catalog_admin());
create policy "Catalog administrators can create songs"
  on public.songs for insert to authenticated
  with check (public.is_catalog_admin());
create policy "Catalog administrators can update songs"
  on public.songs for update to authenticated
  using (public.is_catalog_admin())
  with check (public.is_catalog_admin());
