-- All objects are prefixed ll_ because this Supabase project may be shared with other apps.
-- LessonLoom schema. Run once in Supabase Dashboard > SQL Editor.

create table if not exists public.ll_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'teacher' check (role in ('teacher','student','admin_staff','school_leader')),
  school text,
  created_at timestamptz not null default now()
);

create table if not exists public.ll_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','plus','school')),
  status text not null default 'active' check (status in ('active','past_due','canceled')),
  current_period_end timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists public.ll_generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tool text not null,
  title text not null,
  input jsonb not null default '{}'::jsonb,
  output text not null,
  created_at timestamptz not null default now()
);
create index if not exists ll_generations_user_created on public.ll_generations (user_id, created_at desc);

create table if not exists public.ll_favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  tool text not null,
  primary key (user_id, tool)
);

alter table public.ll_profiles enable row level security;
alter table public.ll_subscriptions enable row level security;
alter table public.ll_generations enable row level security;
alter table public.ll_favorites enable row level security;

drop policy if exists "ll_profiles own select" on public.ll_profiles;
drop policy if exists "ll_profiles own update" on public.ll_profiles;
drop policy if exists "ll_profiles own insert" on public.ll_profiles;
create policy "ll_profiles own select" on public.ll_profiles for select using (auth.uid() = id);
create policy "ll_profiles own update" on public.ll_profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "ll_profiles own insert" on public.ll_profiles for insert with check (auth.uid() = id);

-- Subscriptions are read-only for users. Only the service role / SQL editor (trusted admin) may change a plan.
drop policy if exists "ll_subs own select" on public.ll_subscriptions;
create policy "ll_subs own select" on public.ll_subscriptions for select using (auth.uid() = user_id);

drop policy if exists "ll_gen own all" on public.ll_generations;
create policy "ll_gen own all" on public.ll_generations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "ll_fav own all" on public.ll_favorites;
create policy "ll_fav own all" on public.ll_favorites for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- New user bootstrap: profile + free subscription.
create or replace function public.ll_handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.ll_profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''),
          coalesce(nullif(new.raw_user_meta_data->>'role',''),'teacher'))
  on conflict (id) do nothing;
  insert into public.ll_subscriptions (user_id) values (new.id) on conflict (user_id) do nothing;
  return new;
end $$;

drop trigger if exists ll_on_auth_user_created on auth.users;
create trigger ll_on_auth_user_created after insert on auth.users
  for each row execute function public.ll_handle_new_user();

-- Backfill users created before this migration.
insert into public.ll_profiles (id, full_name) select id, coalesce(raw_user_meta_data->>'full_name','') from auth.users on conflict do nothing;
insert into public.ll_subscriptions (user_id) select id from auth.users on conflict do nothing;

-- To activate a paid plan after verifying a Selar payment (trusted admin step):
--   update public.ll_subscriptions set plan='starter', status='active', current_period_end=now()+interval '30 days', updated_at=now()
--   where user_id = (select id from auth.users where email='buyer@example.com');

-- Public contact form (anyone may insert, nobody can read via the API).
create table if not exists public.ll_contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, topic text, message text not null,
  created_at timestamptz not null default now()
);
alter table public.ll_contact_messages enable row level security;
drop policy if exists "ll_contact insert" on public.ll_contact_messages;
create policy "ll_contact insert" on public.ll_contact_messages for insert to anon, authenticated
  with check (char_length(message) between 5 and 4000 and char_length(name) between 1 and 200 and char_length(email) between 3 and 320);
