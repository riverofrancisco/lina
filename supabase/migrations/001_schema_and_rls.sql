-- =============================================================================
-- SoyLina v4 — Esquema limpio de Supabase + RLS + Storage (Etapa 1 y Etapa 2)
-- Ejecutar en el SQL Editor de tu nuevo proyecto Supabase.
-- =============================================================================

-- 1. Lista blanca de administradores (Etapa 2: Supabase Auth sin registro público)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create policy "Admins can read own record"
  on public.admin_users for select
  to authenticated
  using (auth.uid() = user_id);

-- Helper para verificar si el usuario autenticado es admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

-- 2. Perfil global de la artista (singleton id = 1)
create table if not exists public.site_profile (
  id integer primary key default 1 check (id = 1),
  artist_name text not null default 'Lina Rivero',
  tagline text not null default 'Artista musical',
  bio_short text not null default '',
  bio_full text not null default '',
  email text not null default 'info@linarivero.com.ar',
  whatsapp_number text not null default '5491123986362',
  whatsapp_display text not null default '+54 9 11 2398-6362',
  epk_pdf_url text,
  social_links jsonb not null default '{}'::jsonb,
  show_tip_link boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.site_profile enable row level security;

create policy "Public can read site_profile"
  on public.site_profile for select
  using (true);

create policy "Admin can modify site_profile"
  on public.site_profile for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 3. Fechas y eventos (próximos + historial destacado)
create table if not exists public.events (
  id bigint generated always as identity primary key,
  title text not null,
  date timestamptz not null,
  schedule_label text,
  picture text,
  location_name text not null,
  location_link text,
  country text not null default 'Argentina',
  tickets text,
  event_type text not null default 'show',
  is_featured boolean not null default false,
  deleted boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_events_date on public.events (date desc) where deleted = false;

alter table public.events enable row level security;

create policy "Public can read active events"
  on public.events for select
  using (deleted = false or public.is_admin());

create policy "Admin can write events"
  on public.events for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 4. Galería fotográfica categorizada
create table if not exists public.gallery_items (
  id bigint generated always as identity primary key,
  src text not null,
  alt_text text not null default 'Lina Rivero en vivo',
  category text not null default 'en-vivo'
    check (category in ('eventos', 'tv', 'en-vivo', 'calle', 'banda', 'retratos')),
  display_order integer not null default 0,
  on_home boolean not null default true,
  deleted boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_gallery_order on public.gallery_items (display_order asc) where deleted = false;

alter table public.gallery_items enable row level security;

create policy "Public can read active gallery"
  on public.gallery_items for select
  using (deleted = false or public.is_admin());

create policy "Admin can write gallery"
  on public.gallery_items for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 5. Videos y música embebida (YouTube / Spotify)
create table if not exists public.media_embeds (
  id bigint generated always as identity primary key,
  title text not null,
  subtitle text,
  platform text not null check (platform in ('youtube', 'spotify')),
  url text not null,
  category text not null default 'en-vivo'
    check (category in ('tv', 'en-vivo', 'solista', 'banda', 'entrevistas')),
  display_order integer not null default 0,
  is_featured boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.media_embeds enable row level security;

create policy "Public can read media_embeds"
  on public.media_embeds for select
  using (true);

create policy "Admin can write media_embeds"
  on public.media_embeds for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 6. Formatos de show / Servicios para contratación
create table if not exists public.services (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null,
  subtitle text not null,
  description text not null,
  ideal_for text not null,
  highlights text[] not null default '{}',
  image_url text,
  display_order integer not null default 0,
  active boolean not null default true
);

alter table public.services enable row level security;

create policy "Public can read active services"
  on public.services for select
  using (active = true or public.is_admin());

create policy "Admin can write services"
  on public.services for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 7. Testimonios de clientes / venues
create table if not exists public.testimonials (
  id bigint generated always as identity primary key,
  author_name text not null,
  event_context text not null,
  quote text not null,
  display_order integer not null default 0,
  active boolean not null default true
);

alter table public.testimonials enable row level security;

create policy "Public can read active testimonials"
  on public.testimonials for select
  using (active = true or public.is_admin());

create policy "Admin can write testimonials"
  on public.testimonials for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 8. Consultas de contratación (Leads privados)
create table if not exists public.inquiries (
  id bigint generated always as identity primary key,
  client_name text not null,
  client_email text not null,
  client_phone text not null,
  event_type text not null,
  event_date date,
  location text not null,
  show_format text not null,
  message text not null,
  status text not null default 'nueva'
    check (status in ('nueva', 'contactada', 'confirmada', 'archivada')),
  created_at timestamptz not null default now()
);

alter table public.inquiries enable row level security;

-- Permite que el formulario público cree consultas (sin poder leer las de otros)
create policy "Public can submit booking inquiry"
  on public.inquiries for insert
  to anon, authenticated
  with check (
    status = 'nueva'
    and length(trim(client_name)) between 2 and 120
    and length(trim(client_email)) between 5 and 160
    and length(trim(client_phone)) between 6 and 40
    and length(trim(event_type)) between 2 and 80
    and length(trim(location)) between 2 and 160
    and length(trim(show_format)) between 2 and 120
    and length(trim(message)) between 10 and 2000
  );

create policy "Only admin can read or manage inquiries"
  on public.inquiries for select
  to authenticated
  using (public.is_admin());

create policy "Only admin can update inquiries"
  on public.inquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Only admin can delete inquiries"
  on public.inquiries for delete
  to authenticated
  using (public.is_admin());

-- 9. Lugares de trayectoria para el mapa interactivo (/fechas#mapa)
create table if not exists public.trajectory_places (
  id bigint generated always as identity primary key,
  name text not null,
  location_label text not null,
  region text not null check (region in ('caba', 'buenos-aires', 'entre-rios', 'barcelona')),
  country text not null default 'AR',
  lat double precision not null check (lat between -90 and 90),
  lng double precision not null check (lng between -180 and 180),
  category text not null default 'bar'
    check (category in ('bar', 'banda', 'evento', 'tv', 'calle', 'festival')),
  shows_count integer not null default 1 check (shows_count >= 1),
  period_label text,
  note text,
  maps_url text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.trajectory_places enable row level security;

create policy "Public can read active trajectory_places"
  on public.trajectory_places for select
  using (active = true or public.is_admin());

create policy "Admin can write trajectory_places"
  on public.trajectory_places for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 10. Storage Bucket público "media" (imágenes ya comprimidas en WebP)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  3145728, -- Máximo 3 MB por archivo para evitar fotos sin comprimir
  array['image/webp', 'image/avif', 'image/jpeg', 'image/png', 'application/pdf']
)
on conflict (id) do nothing;

create policy "Public read access on media bucket"
  on storage.objects for select
  using (bucket_id = 'media');

create policy "Admin write access on media bucket"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'media' and public.is_admin());

create policy "Admin update access on media bucket"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'media' and public.is_admin());

create policy "Admin delete access on media bucket"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'media' and public.is_admin());
