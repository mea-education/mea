-- Step 2: create the tables for universities, programs and consultation leads.
-- Visitors can read published universities and programs, and can send a lead.
-- Nobody can read leads through the website; you see them in the Supabase dashboard.

-- Keeps updated_at current on every change
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Universities ---------------------------------------------------------------

create table public.universities (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  short_name text,
  type text not null check (type in ('public', 'private', 'branch_campus')),
  city text,
  state text,
  founded smallint check (founded between 1800 and 2100),
  website text,
  summary text,
  highlights text[] not null default '{}',
  intakes text[] not null default '{}',
  -- Rough cost guide: 1 = lower, 2 = middle, 3 = higher. Leave empty if unknown.
  price_tier smallint check (price_tier between 1 and 3),
  accepts_international_undergrad boolean not null default true,
  featured boolean not null default false,
  published boolean not null default true,
  source_url text,
  last_checked date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Programs (fields of study) -------------------------------------------------

create table public.programs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  summary text,
  description text,
  careers text[] not null default '{}',
  levels text[] not null default '{}'
    check (levels <@ array['foundation', 'diploma', 'bachelor', 'master', 'phd']),
  duration_note text,
  featured boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Which university offers which program ------------------------------------

create table public.university_programs (
  university_id uuid not null references public.universities (id) on delete cascade,
  program_id uuid not null references public.programs (id) on delete cascade,
  -- Levels offered here. Empty means "not recorded yet".
  levels text[] not null default '{}'
    check (levels <@ array['foundation', 'diploma', 'bachelor', 'master', 'phd']),
  notes text,
  primary key (university_id, program_id)
);

create index university_programs_program_id_idx on public.university_programs (program_id);

create trigger universities_updated_at before update on public.universities
  for each row execute function public.set_updated_at();
create trigger programs_updated_at before update on public.programs
  for each row execute function public.set_updated_at();

-- Leads from the consultation form ------------------------------------------

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) <= 200 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  phone text check (char_length(phone) <= 40),
  country text check (char_length(country) <= 80),
  study_level text check (study_level in ('foundation', 'diploma', 'bachelor', 'master', 'phd', 'not_sure')),
  message text check (char_length(message) <= 2000),
  interest text check (char_length(interest) <= 200),
  quiz jsonb check (pg_column_size(quiz) <= 4000),
  source_page text check (char_length(source_page) <= 200),
  consent boolean not null check (consent),
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  notes text
);

create index leads_created_at_idx on public.leads (created_at desc);

-- Access rules ---------------------------------------------------------------

alter table public.universities enable row level security;
alter table public.programs enable row level security;
alter table public.university_programs enable row level security;
alter table public.leads enable row level security;

revoke all on public.universities, public.programs, public.university_programs, public.leads from anon, authenticated;
grant select on public.universities, public.programs, public.university_programs to anon, authenticated;
-- The website may only add a lead, and only these columns. It can never read, change or delete one.
grant insert (name, email, phone, country, study_level, message, interest, quiz, source_page, consent)
  on public.leads to anon, authenticated;

create policy "Anyone can read published universities"
  on public.universities for select to anon, authenticated
  using (published);

create policy "Anyone can read published programs"
  on public.programs for select to anon, authenticated
  using (published);

create policy "Anyone can read links between published items"
  on public.university_programs for select to anon, authenticated
  using (
    exists (select 1 from public.universities u where u.id = university_id and u.published)
    and exists (select 1 from public.programs p where p.id = program_id and p.published)
  );

create policy "Anyone can send a consultation request"
  on public.leads for insert to anon, authenticated
  with check (consent);
