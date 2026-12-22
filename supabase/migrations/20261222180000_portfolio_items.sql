-- Portfolio categories + admin-uploaded videos/photos (2026-12-22)
-- Public reads published items only; only the owner can write/upload.

create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  title text not null,
  category text not null check (category in (
    'Salon','Jewellery','Gym','Sports','Education','Influencers / Creators',
    'Devotional / Astrology','Workshop / Events','Music','Automobiles',
    'Studio Shoots','UGC Videos','Fashion','Podcast','AI Videos',
    'Clothing Brand / Manufacturer','Hospitality','Real Estate'
  )),
  media_type text not null default 'video' check (media_type in ('video','image')),
  media_url text not null,
  thumbnail_url text,
  storage_path text,
  is_published boolean not null default true,
  sort_order integer not null default 0
);

alter table public.portfolio_items enable row level security;

drop policy if exists "Public can view published portfolio items" on public.portfolio_items;
create policy "Public can view published portfolio items"
  on public.portfolio_items for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Owner can manage portfolio items" on public.portfolio_items;
create policy "Owner can manage portfolio items"
  on public.portfolio_items for all
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = auth.uid() and role = 'owner'))
  with check (exists (select 1 from public.admin_users where user_id = auth.uid() and role = 'owner'));

grant select on public.portfolio_items to anon, authenticated;
grant insert, update, delete on public.portfolio_items to authenticated;

-- Storage bucket for portfolio videos/photos (public read via public bucket,
-- owner-only upload/update/delete through policies below).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media', 'portfolio-media', true, 209715200,
  array['video/mp4','video/webm','video/quicktime','image/jpeg','image/png','image/webp','image/avif']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Owner can upload portfolio media" on storage.objects;
create policy "Owner can upload portfolio media"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'portfolio-media'
    and exists (select 1 from public.admin_users where user_id = auth.uid() and role = 'owner')
  );

drop policy if exists "Owner can update portfolio media" on storage.objects;
create policy "Owner can update portfolio media"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'portfolio-media'
    and exists (select 1 from public.admin_users where user_id = auth.uid() and role = 'owner')
  )
  with check (
    bucket_id = 'portfolio-media'
    and exists (select 1 from public.admin_users where user_id = auth.uid() and role = 'owner')
  );

drop policy if exists "Owner can delete portfolio media" on storage.objects;
create policy "Owner can delete portfolio media"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'portfolio-media'
    and exists (select 1 from public.admin_users where user_id = auth.uid() and role = 'owner')
  );
