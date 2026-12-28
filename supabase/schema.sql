-- =============================================================================
-- Dharmapuri Startup Foundation (DSF)
-- Complete PostgreSQL Schema, Indexes, Triggers & Row Level Security (RLS)
-- =============================================================================

create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- 1. ENUMS
-- -----------------------------------------------------------------------------
do $$ begin
  create type user_role as enum ('user', 'founder', 'mentor', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type approval_status as enum ('draft', 'pending', 'approved', 'rejected', 'archived');
exception when duplicate_object then null; end $$;

do $$ begin
  create type application_status as enum ('submitted', 'under_review', 'shortlisted', 'accepted', 'rejected', 'withdrawn');
exception when duplicate_object then null; end $$;

do $$ begin
  create type startup_stage as enum ('idea', 'prototype', 'mvp', 'early_revenue', 'growth');
exception when duplicate_object then null; end $$;

-- -----------------------------------------------------------------------------
-- 2. PROFILES (extends auth.users)
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  full_name_ta text,
  phone text,
  city text default 'Dharmapuri',
  bio_en text,
  bio_ta text,
  avatar_url text,
  linkedin_url text,
  organization text,
  preferred_language text not null default 'en' check (preferred_language in ('en', 'ta')),
  role user_role not null default 'founder',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 3. STARTUPS
-- -----------------------------------------------------------------------------
create table if not exists public.startups (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name_en text not null,
  name_ta text not null,
  tagline_en text not null,
  tagline_ta text not null,
  description_en text not null,
  description_ta text not null,
  problem_en text,
  problem_ta text,
  solution_en text,
  solution_ta text,
  industry text not null,
  stage startup_stage not null default 'idea',
  location text not null default 'Dharmapuri',
  founded_year int,
  team_size int default 1 check (team_size >= 1 and team_size <= 5000),
  website_url text,
  logo_url text,
  cover_image_url text,
  pitch_deck_url text,
  contact_email text,
  status approval_status not null default 'pending',
  is_featured boolean not null default false,
  is_demo boolean not null default false,
  review_notes text,
  reviewed_by uuid references public.profiles(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_startups_status on public.startups(status);
create index if not exists idx_startups_industry on public.startups(industry);
create index if not exists idx_startups_stage on public.startups(stage);
create index if not exists idx_startups_owner on public.startups(owner_id);

-- -----------------------------------------------------------------------------
-- 4. STARTUP FOUNDERS
-- -----------------------------------------------------------------------------
create table if not exists public.startup_founders (
  id uuid primary key default gen_random_uuid(),
  startup_id uuid not null references public.startups(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete set null,
  name text not null,
  role_title_en text not null,
  role_title_ta text,
  linkedin_url text,
  bio_en text,
  bio_ta text,
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_startup_founders_startup on public.startup_founders(startup_id);

-- -----------------------------------------------------------------------------
-- 5. PROGRAMMES
-- -----------------------------------------------------------------------------
create table if not exists public.programmes (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_en text not null,
  title_ta text not null,
  summary_en text not null,
  summary_ta text not null,
  description_en text not null,
  description_ta text not null,
  eligibility_en text,
  eligibility_ta text,
  benefits_en text,
  benefits_ta text,
  category text not null default 'Incubation',
  duration_en text,
  duration_ta text,
  format text default 'Hybrid',
  application_deadline date,
  start_date date,
  cover_image_url text,
  is_open boolean not null default true,
  is_demo boolean not null default false,
  status approval_status not null default 'approved',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 6. PROGRAMME APPLICATIONS
-- -----------------------------------------------------------------------------
create table if not exists public.programme_applications (
  id uuid primary key default gen_random_uuid(),
  programme_id uuid not null references public.programmes(id) on delete cascade,
  applicant_id uuid not null references public.profiles(id) on delete cascade,
  startup_id uuid references public.startups(id) on delete set null,
  applicant_name text not null,
  applicant_email text not null,
  applicant_phone text,
  idea_summary text not null,
  stage startup_stage default 'idea',
  supporting_doc_url text,
  status application_status not null default 'submitted',
  admin_notes text,
  reviewed_by uuid references public.profiles(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_prog_apps_programme on public.programme_applications(programme_id);
create index if not exists idx_prog_apps_applicant on public.programme_applications(applicant_id);

-- -----------------------------------------------------------------------------
-- 7. MENTORS
-- -----------------------------------------------------------------------------
create table if not exists public.mentors (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  profile_id uuid references public.profiles(id) on delete set null,
  name_en text not null,
  name_ta text not null,
  title_en text not null,
  title_ta text not null,
  organization text,
  expertise text[] not null default '{}',
  bio_en text not null,
  bio_ta text not null,
  availability_en text,
  availability_ta text,
  languages text[] not null default '{English, Tamil}',
  avatar_url text,
  linkedin_url text,
  status approval_status not null default 'pending',
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 8. MENTORSHIP REQUESTS
-- -----------------------------------------------------------------------------
create table if not exists public.mentorship_requests (
  id uuid primary key default gen_random_uuid(),
  mentor_id uuid not null references public.mentors(id) on delete cascade,
  requester_id uuid not null references public.profiles(id) on delete cascade,
  startup_id uuid references public.startups(id) on delete set null,
  topic text not null,
  message text not null,
  preferred_mode text not null default 'online',
  status application_status not null default 'submitted',
  mentor_response text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 9. EVENTS
-- -----------------------------------------------------------------------------
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_en text not null,
  title_ta text not null,
  summary_en text not null,
  summary_ta text not null,
  description_en text not null,
  description_ta text not null,
  event_type text not null default 'Workshop',
  start_at timestamptz not null,
  end_at timestamptz,
  venue_en text not null,
  venue_ta text not null,
  mode text not null default 'in_person' check (mode in ('in_person', 'online', 'hybrid')),
  capacity int default 100,
  registration_open boolean not null default true,
  cover_image_url text,
  is_demo boolean not null default false,
  status approval_status not null default 'approved',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 10. EVENT REGISTRATIONS
-- -----------------------------------------------------------------------------
create table if not exists public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  full_name text not null,
  email text not null,
  phone text,
  organization text,
  role_type text default 'Student',
  notes text,
  status text not null default 'registered' check (status in ('registered', 'attended', 'cancelled')),
  created_at timestamptz not null default now(),
  unique (event_id, email)
);

-- -----------------------------------------------------------------------------
-- 11. FUNDING OPPORTUNITIES
-- -----------------------------------------------------------------------------
create table if not exists public.funding_opportunities (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_en text not null,
  title_ta text not null,
  provider_en text not null,
  provider_ta text not null,
  funding_type text not null default 'Grant',
  amount_range_en text,
  amount_range_ta text,
  eligibility_en text not null,
  eligibility_ta text not null,
  description_en text not null,
  description_ta text not null,
  application_url text,
  deadline date,
  is_verified boolean not null default false,
  is_demo boolean not null default false,
  status approval_status not null default 'approved',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 12. RESOURCES
-- -----------------------------------------------------------------------------
create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_en text not null,
  title_ta text not null,
  summary_en text not null,
  summary_ta text not null,
  content_en text not null,
  content_ta text not null,
  category text not null default 'Guide',
  format text not null default 'Article',
  external_url text,
  file_url text,
  reading_time_minutes int default 5,
  is_demo boolean not null default false,
  status approval_status not null default 'approved',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Saved Resources junction table
create table if not exists public.saved_resources (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  resource_id uuid not null references public.resources(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, resource_id)
);

-- -----------------------------------------------------------------------------
-- 13. DISTRICT OPPORTUNITIES
-- -----------------------------------------------------------------------------
create table if not exists public.district_opportunities (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_en text not null,
  title_ta text not null,
  category text not null,
  summary_en text not null,
  summary_ta text not null,
  potential_ideas_en text[] not null default '{}',
  potential_ideas_ta text[] not null default '{}',
  local_context_en text not null,
  local_context_ta text not null,
  research_status text not null default 'potential' check (research_status in ('potential', 'under_study', 'verified')),
  cover_image_url text,
  is_demo boolean not null default false,
  status approval_status not null default 'approved',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 14. CONTACT ENQUIRIES (general, partnership, mentor_interest)
-- -----------------------------------------------------------------------------
create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  enquiry_type text not null default 'general' check (enquiry_type in ('general', 'partnership', 'mentor_interest', 'media')),
  full_name text not null,
  email text not null,
  phone text,
  organization text,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'in_progress', 'resolved', 'archived')),
  admin_notes text,
  handled_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 15. NOTIFICATIONS
-- -----------------------------------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title_en text not null,
  title_ta text not null,
  message_en text not null,
  message_ta text not null,
  link_url text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_notifications_user on public.notifications(user_id, is_read);

-- -----------------------------------------------------------------------------
-- 16. AUDIT LOGS
-- -----------------------------------------------------------------------------
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  actor_email text,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_audit_logs_created on public.audit_logs(created_at desc);

-- -----------------------------------------------------------------------------
-- 17. CMS CONTENT (Bilingual editable site strings)
-- -----------------------------------------------------------------------------
create table if not exists public.cms_content (
  key text primary key,
  section text not null default 'general',
  value_en text not null,
  value_ta text not null,
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- HELPER FUNCTIONS & TRIGGERS
-- -----------------------------------------------------------------------------

-- Secure role check helper (SECURITY DEFINER avoids RLS recursion)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin' and is_active = true
  );
$$;

-- Prevent non-admins from escalating their own role
create or replace function public.prevent_role_self_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role then
    if not public.is_admin() then
      raise exception 'Only administrators may change user roles.';
    end if;
  end if;
  if new.is_active is distinct from old.is_active and not public.is_admin() then
    raise exception 'Only administrators may change account active status.';
  end if;
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_prevent_role_escalation on public.profiles;
create trigger trg_prevent_role_escalation
  before update on public.profiles
  for each row execute function public.prevent_role_self_escalation();

-- Auto-create profile row when a new auth user signs up (always role = 'founder')
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, preferred_language, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    coalesce(nullif(new.raw_user_meta_data->>'preferred_language', ''), 'en'),
    'founder'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- -----------------------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS)
-- -----------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.startups enable row level security;
alter table public.startup_founders enable row level security;
alter table public.programmes enable row level security;
alter table public.programme_applications enable row level security;
alter table public.mentors enable row level security;
alter table public.mentorship_requests enable row level security;
alter table public.events enable row level security;
alter table public.event_registrations enable row level security;
alter table public.funding_opportunities enable row level security;
alter table public.resources enable row level security;
alter table public.saved_resources enable row level security;
alter table public.district_opportunities enable row level security;
alter table public.contact_enquiries enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;
alter table public.cms_content enable row level security;

-- PROFILES
create policy "Users can view own profile or admin views all" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

-- STARTUPS
create policy "Public reads approved startups" on public.startups
  for select using (status = 'approved' or owner_id = auth.uid() or public.is_admin());
create policy "Authenticated users submit startups" on public.startups
  for insert with check (auth.uid() = owner_id and status = 'pending');
create policy "Owners update own startups or admin" on public.startups
  for update using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());
create policy "Admin deletes startups" on public.startups
  for delete using (public.is_admin());

-- STARTUP FOUNDERS
create policy "Public reads founders of visible startups" on public.startup_founders
  for select using (
    exists (
      select 1 from public.startups s
      where s.id = startup_id and (s.status = 'approved' or s.owner_id = auth.uid() or public.is_admin())
    )
  );
create policy "Owner manages startup founders" on public.startup_founders
  for all using (
    exists (select 1 from public.startups s where s.id = startup_id and (s.owner_id = auth.uid() or public.is_admin()))
  );

-- PROGRAMMES
create policy "Public reads approved programmes" on public.programmes
  for select using (status = 'approved' or public.is_admin());
create policy "Admin manages programmes" on public.programmes
  for all using (public.is_admin());

-- PROGRAMME APPLICATIONS
create policy "Applicants view own applications or admin" on public.programme_applications
  for select using (applicant_id = auth.uid() or public.is_admin());
create policy "Authenticated users apply to programmes" on public.programme_applications
  for insert with check (auth.uid() = applicant_id);
create policy "Admin updates applications" on public.programme_applications
  for update using (public.is_admin());

-- MENTORS
create policy "Public reads approved mentors" on public.mentors
  for select using (status = 'approved' or profile_id = auth.uid() or public.is_admin());
create policy "Authenticated users apply as mentor" on public.mentors
  for insert with check (auth.uid() = profile_id and status = 'pending');
create policy "Admin manages mentors" on public.mentors
  for all using (public.is_admin());

-- MENTORSHIP REQUESTS
create policy "Requester or admin views mentorship requests" on public.mentorship_requests
  for select using (requester_id = auth.uid() or public.is_admin());
create policy "Authenticated users request mentorship" on public.mentorship_requests
  for insert with check (auth.uid() = requester_id);
create policy "Admin updates mentorship requests" on public.mentorship_requests
  for update using (public.is_admin());

-- EVENTS
create policy "Public reads approved events" on public.events
  for select using (status = 'approved' or public.is_admin());
create policy "Admin manages events" on public.events
  for all using (public.is_admin());

-- EVENT REGISTRATIONS
create policy "Users view own event registrations or admin" on public.event_registrations
  for select using (user_id = auth.uid() or public.is_admin());
create policy "Anyone can register for events" on public.event_registrations
  for insert with check (true);
create policy "Admin manages event registrations" on public.event_registrations
  for update using (public.is_admin());

-- FUNDING OPPORTUNITIES
create policy "Public reads approved funding" on public.funding_opportunities
  for select using (status = 'approved' or public.is_admin());
create policy "Admin manages funding" on public.funding_opportunities
  for all using (public.is_admin());

-- RESOURCES
create policy "Public reads approved resources" on public.resources
  for select using (status = 'approved' or public.is_admin());
create policy "Admin manages resources" on public.resources
  for all using (public.is_admin());

-- SAVED RESOURCES
create policy "Users manage own saved resources" on public.saved_resources
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- DISTRICT OPPORTUNITIES
create policy "Public reads district opportunities" on public.district_opportunities
  for select using (status = 'approved' or public.is_admin());
create policy "Admin manages district opportunities" on public.district_opportunities
  for all using (public.is_admin());

-- CONTACT ENQUIRIES
create policy "Anyone submits contact enquiries" on public.contact_enquiries
  for insert with check (true);
create policy "Admin views and manages contact enquiries" on public.contact_enquiries
  for all using (public.is_admin());

-- NOTIFICATIONS
create policy "Users view own notifications" on public.notifications
  for select using (auth.uid() = user_id or public.is_admin());
create policy "Users mark own notifications read" on public.notifications
  for update using (auth.uid() = user_id or public.is_admin());
create policy "Admin inserts notifications" on public.notifications
  for insert with check (public.is_admin());

-- AUDIT LOGS
create policy "Admin views audit logs" on public.audit_logs
  for select using (public.is_admin());
create policy "Admin inserts audit logs" on public.audit_logs
  for insert with check (public.is_admin());

-- CMS CONTENT
create policy "Public reads CMS content" on public.cms_content
  for select using (true);
create policy "Admin manages CMS content" on public.cms_content
  for all using (public.is_admin());

-- -----------------------------------------------------------------------------
-- STORAGE BUCKET POLICIES (run after creating 'dsf-uploads' bucket in Supabase)
-- Bucket settings: Public = false (signed URLs) or public for logos only
-- Allowed MIME types: image/jpeg, image/png, image/webp, application/pdf
-- Max file size: 5MB
-- -----------------------------------------------------------------------------
-- insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
-- values ('dsf-uploads', 'dsf-uploads', true, 5242880, array['image/jpeg','image/png','image/webp','application/pdf'])
-- on conflict (id) do nothing;
