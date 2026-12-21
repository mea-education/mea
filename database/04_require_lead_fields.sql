-- 04: Make phone, country and study level required for new leads.
-- The website already requires them. This makes the database enforce it too,
-- so a request sent straight to the API can't skip them.
-- "not valid" means rows already in the table are left alone; only new rows are checked.
-- Safe to run more than once.

alter table public.leads drop constraint if exists leads_phone_required;
alter table public.leads drop constraint if exists leads_country_required;
alter table public.leads drop constraint if exists leads_study_level_required;

alter table public.leads
  add constraint leads_phone_required check (phone is not null and char_length(btrim(phone)) > 0) not valid;
alter table public.leads
  add constraint leads_country_required check (country is not null and char_length(btrim(country)) > 0) not valid;
alter table public.leads
  add constraint leads_study_level_required check (study_level is not null) not valid;
