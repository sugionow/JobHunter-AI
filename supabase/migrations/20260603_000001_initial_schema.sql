create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  target_country text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.cvs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  file_name text not null,
  file_path text not null unique,
  file_size_bytes bigint,
  is_primary boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.job_search_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  keywords text[] not null default '{}',
  preferred_locations text[] not null default '{}',
  remote_only boolean not null default false,
  visa_sponsorship boolean not null default false,
  skills text[] not null default '{}',
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  source_platform text not null,
  source_job_id text not null,
  title text not null,
  company text not null,
  location text,
  salary_text text,
  description text,
  employment_type text,
  apply_url text not null,
  remote_flag boolean not null default false,
  sponsorship_flag boolean not null default false,
  metadata jsonb not null default '{}'::jsonb,
  scraped_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now()),
  constraint jobs_source_unique unique (source_platform, source_job_id)
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  job_id uuid not null references public.jobs (id) on delete cascade,
  cv_id uuid references public.cvs (id) on delete set null,
  status text not null default 'saved',
  cover_letter_text text,
  notes text,
  applied_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint applications_status_check check (
    status in ('saved', 'reviewing', 'ready_to_apply', 'applied', 'skipped')
  ),
  constraint applications_user_job_unique unique (user_id, job_id)
);

create index if not exists idx_cvs_user_id on public.cvs (user_id);
create index if not exists idx_job_search_profiles_user_id on public.job_search_profiles (user_id);
create index if not exists idx_jobs_source_platform on public.jobs (source_platform);
create index if not exists idx_jobs_remote_flag on public.jobs (remote_flag);
create index if not exists idx_jobs_sponsorship_flag on public.jobs (sponsorship_flag);
create index if not exists idx_jobs_scraped_at on public.jobs (scraped_at desc);
create index if not exists idx_applications_user_id on public.applications (user_id);
create index if not exists idx_applications_job_id on public.applications (job_id);

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

drop trigger if exists set_cvs_updated_at on public.cvs;
create trigger set_cvs_updated_at
before update on public.cvs
for each row
execute function public.set_updated_at();

drop trigger if exists set_job_search_profiles_updated_at on public.job_search_profiles;
create trigger set_job_search_profiles_updated_at
before update on public.job_search_profiles
for each row
execute function public.set_updated_at();

drop trigger if exists set_applications_updated_at on public.applications;
create trigger set_applications_updated_at
before update on public.applications
for each row
execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.cvs enable row level security;
alter table public.job_search_profiles enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
on public.profiles
for select
to authenticated
using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
on public.profiles
for insert
to authenticated
with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
on public.profiles
for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "cvs_select_own" on public.cvs;
create policy "cvs_select_own"
on public.cvs
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "cvs_insert_own" on public.cvs;
create policy "cvs_insert_own"
on public.cvs
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "cvs_update_own" on public.cvs;
create policy "cvs_update_own"
on public.cvs
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "cvs_delete_own" on public.cvs;
create policy "cvs_delete_own"
on public.cvs
for delete
to authenticated
using (auth.uid() = user_id);

drop policy if exists "job_search_profiles_select_own" on public.job_search_profiles;
create policy "job_search_profiles_select_own"
on public.job_search_profiles
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "job_search_profiles_insert_own" on public.job_search_profiles;
create policy "job_search_profiles_insert_own"
on public.job_search_profiles
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "job_search_profiles_update_own" on public.job_search_profiles;
create policy "job_search_profiles_update_own"
on public.job_search_profiles
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "job_search_profiles_delete_own" on public.job_search_profiles;
create policy "job_search_profiles_delete_own"
on public.job_search_profiles
for delete
to authenticated
using (auth.uid() = user_id);

drop policy if exists "jobs_select_authenticated" on public.jobs;
create policy "jobs_select_authenticated"
on public.jobs
for select
to authenticated
using (true);

drop policy if exists "applications_select_own" on public.applications;
create policy "applications_select_own"
on public.applications
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "applications_insert_own" on public.applications;
create policy "applications_insert_own"
on public.applications
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "applications_update_own" on public.applications;
create policy "applications_update_own"
on public.applications
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "applications_delete_own" on public.applications;
create policy "applications_delete_own"
on public.applications
for delete
to authenticated
using (auth.uid() = user_id);

insert into storage.buckets (id, name, public)
values ('cv-uploads', 'cv-uploads', false)
on conflict (id) do nothing;

drop policy if exists "cv_storage_select_own" on storage.objects;
create policy "cv_storage_select_own"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'cv-uploads'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "cv_storage_insert_own" on storage.objects;
create policy "cv_storage_insert_own"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'cv-uploads'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "cv_storage_update_own" on storage.objects;
create policy "cv_storage_update_own"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'cv-uploads'
  and (storage.foldername(name))[1] = auth.uid()::text
)
with check (
  bucket_id = 'cv-uploads'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "cv_storage_delete_own" on storage.objects;
create policy "cv_storage_delete_own"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'cv-uploads'
  and (storage.foldername(name))[1] = auth.uid()::text
);
