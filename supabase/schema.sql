-- ============================================================================
-- Downtown Digital Den — membership schema
-- Run this in the Supabase Dashboard → SQL Editor.
-- Safe to re-run (uses IF NOT EXISTS / CREATE OR REPLACE).
-- ============================================================================

-- 1) Profiles: one row per auth user, holds Stripe + subscription state.
create table if not exists public.profiles (
  id                    uuid primary key references auth.users (id) on delete cascade,
  email                 text,
  full_name             text,
  stripe_customer_id    text unique,
  -- Stripe subscription status: active | trialing | past_due | canceled | incomplete | null
  subscription_status   text,
  price_id              text,
  current_period_end    timestamptz,
  cancel_at_period_end  boolean not null default false,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);

-- Convenience flag: is this user currently a paying member?
create or replace function public.is_premium(status text)
returns boolean
language sql
immutable
as $$
  select status in ('active', 'trialing');
$$;

-- 2) Row Level Security: users can read/update only their own profile.
alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Note: inserts + subscription updates are done by the service role
-- (signup trigger below and the Stripe webhook), which bypasses RLS.

-- 3) Auto-create a profile row whenever a new auth user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 4) Keep updated_at fresh on profile changes.
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute function public.touch_updated_at();

-- 5) Backfill profiles for any users that already exist.
insert into public.profiles (id, email)
select id, email from auth.users
on conflict (id) do nothing;

-- ============================================================================
-- 6) Leads: contact-form submissions.
-- Inserts and reads happen server-side via the service-role client, so RLS is
-- enabled with no public policies (deny-all to anon/authenticated).
-- ============================================================================
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  name        text,
  email       text not null,
  message     text,
  source      text not null default 'contact_form',
  created_at  timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

alter table public.leads enable row level security;
-- No policies on purpose: only the service role (server actions / admin) can
-- read or write this table.

-- ============================================================================
-- 7) Business dashboard (/app) — team CRM tables.
-- V1 UI currently reads sample data; these tables are the target schema to
-- wire in. Team model: authenticated internal users share one workspace.
-- Add a role to profiles for team permissions.
-- ============================================================================
alter table public.profiles add column if not exists role text not null default 'member';
-- roles: 'admin' | 'member'  (owner sets admins manually)

create table if not exists public.contacts (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  email        text,
  phone        text,
  company      text,
  tags         text[] default '{}',
  stage        text default 'New',
  owner_id     uuid references auth.users (id),
  created_at   timestamptz not null default now(),
  last_activity timestamptz not null default now()
);

create table if not exists public.pipeline_stages (
  id     text primary key,
  name   text not null,
  sort   int not null default 0
);

create table if not exists public.opportunities (
  id         uuid primary key default gen_random_uuid(),
  title      text not null,
  contact_id uuid references public.contacts (id) on delete set null,
  value      numeric not null default 0,
  stage_id   text references public.pipeline_stages (id),
  created_at timestamptz not null default now()
);

create table if not exists public.conversations (
  id          uuid primary key default gen_random_uuid(),
  contact_id  uuid references public.contacts (id) on delete cascade,
  channel     text not null default 'web',   -- email | sms | web
  unread      boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.messages (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid references public.conversations (id) on delete cascade,
  direction       text not null,             -- inbound | outbound
  body            text not null,
  created_at      timestamptz not null default now()
);

create table if not exists public.appointments (
  id         uuid primary key default gen_random_uuid(),
  title      text not null,
  contact_id uuid references public.contacts (id) on delete set null,
  starts_at  timestamptz not null,
  duration   int not null default 30,
  status     text not null default 'pending', -- pending | confirmed | completed
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id         uuid primary key default gen_random_uuid(),
  author     text not null,
  rating     int not null,
  body       text,
  source     text,                            -- Google | Facebook | ...
  sentiment  text,                            -- positive | neutral | negative
  created_at timestamptz not null default now()
);

-- RLS: internal team app — any authenticated user in the workspace can access.
-- (Tighten per-role later; multi-tenant would scope by a workspace_id.)
alter table public.contacts        enable row level security;
alter table public.pipeline_stages enable row level security;
alter table public.opportunities   enable row level security;
alter table public.conversations   enable row level security;
alter table public.messages        enable row level security;
alter table public.appointments    enable row level security;
alter table public.reviews         enable row level security;

do $$
declare t text;
begin
  foreach t in array array['contacts','pipeline_stages','opportunities','conversations','messages','appointments','reviews']
  loop
    execute format('drop policy if exists "Authenticated team access" on public.%I;', t);
    execute format('create policy "Authenticated team access" on public.%I for all using (auth.role() = ''authenticated'') with check (auth.role() = ''authenticated'');', t);
  end loop;
end $$;
