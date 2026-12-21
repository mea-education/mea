-- Step 1: remove the tables from the old login feature.
-- Login and accounts are no longer part of the site, so nothing reads these tables.
-- This deletes their data for good.

drop table if exists public.checklist_ticks;
drop table if exists public.members;
