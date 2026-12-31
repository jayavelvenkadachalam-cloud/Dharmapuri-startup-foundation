-- =============================================================================
-- Dharmapuri Startup Club — Additional Database Models & RLS
-- Extends supabase/schema.sql with:
--   Partner, Testimonial, News, CommunityPost, StartupApplication
-- =============================================================================

create table if not exists public.startup_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  founder_name text not null,
  email text not null,
  phone text not null,
  startup_name text not null,
  website_url text,
  sector text not null,
  problem_statement text not null,
  solution text not null,
  stage text not null,
  team_size int not null default 1 check (team_size >= 1),
  business_model text not null,
  dpiit_recognition text default 'Not yet',
  funding_requirement text,
  pitch_deck_url text,
  additional_info text,
  privacy_consent boolean not null default false,
  status text not null default 'Pending' check (status in ('Pending', 'Under Review', 'Shortlisted', 'Accepted', 'Rejected')),
  reviewer_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  name_en text not null,
  name_ta text not null,
  category text default 'Community',
  website_url text,
  logo_url text,
  is_verified boolean not null default false,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  role_label text not null,
  quote_en text not null,
  quote_ta text not null,
  is_approved boolean not null default false,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.news_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  category text not null default 'Announcement',
  title_en text not null,
  title_ta text not null,
  summary_en text not null,
  summary_ta text not null,
  body_en text,
  body_ta text,
  published_at timestamptz,
  is_published boolean not null default false,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  category text not null default 'Discussion',
  title text not null,
  body text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'flagged', 'removed')),
  created_at timestamptz not null default now()
);

alter table public.startup_applications enable row level security;
alter table public.partners enable row level security;
alter table public.testimonials enable row level security;
alter table public.news_posts enable row level security;
alter table public.community_posts enable row level security;

create policy "Submit startup applications" on public.startup_applications
  for insert with check (privacy_consent = true);
create policy "View own startup applications or admin" on public.startup_applications
  for select using (user_id = auth.uid() or public.is_admin());
create policy "Admin updates startup applications" on public.startup_applications
  for update using (public.is_admin());

create policy "Public reads verified partners" on public.partners
  for select using (is_verified = true or public.is_admin());
create policy "Admin manages partners" on public.partners
  for all using (public.is_admin());

create policy "Public reads approved testimonials" on public.testimonials
  for select using (is_approved = true or public.is_admin());
create policy "Admin manages testimonials" on public.testimonials
  for all using (public.is_admin());

create policy "Public reads published news" on public.news_posts
  for select using (is_published = true or public.is_admin());
create policy "Admin manages news" on public.news_posts
  for all using (public.is_admin());

create policy "Public reads approved community posts" on public.community_posts
  for select using (status = 'approved' or author_id = auth.uid() or public.is_admin());
create policy "Members create community posts" on public.community_posts
  for insert with check (auth.uid() = author_id);
create policy "Admin moderates community posts" on public.community_posts
  for update using (public.is_admin());
