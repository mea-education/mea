-- One row per paying member. The account page reads it; only the server may write it.
create table public.members (
  user_id uuid primary key references auth.users (id) on delete cascade,
  status text not null,
  kind text not null default 'subscription' check (kind in ('subscription', 'one_time')),
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.members enable row level security;

revoke all on public.members from anon, authenticated;
grant select on public.members to authenticated;
grant all on public.members to service_role;

create policy "Members can read their own row"
  on public.members for select
  to authenticated
  using ((select auth.uid()) = user_id);
