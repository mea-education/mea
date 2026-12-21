# Project rules (from the project owner, always follow)

## Git and GitHub: the owner does this manually

- Never run `git commit` or `git push`, and never change GitHub in any other way (pull requests, merges, branches, tags, settings).
- Prepare the commit message and the commands, and give them to the owner to run.
- Read-only commands such as `git status`, `git diff` and `git log` are fine.

## Database (Supabase): read only

- Never create, update or delete anything in the database: no data, tables, policies, functions, users or storage.
- Never seed data, and never create or run migrations.
- Only read from the database.
- When a change is needed, write the SQL script and give it to the owner. The owner runs it in the Supabase SQL Editor.
- This also covers indirect writes, such as test sign-ups, scripts, or app code run against the real project.

An earlier approval does not carry over. These rules stay in force until the owner changes them.

## Architecture: hybrid feature-based

- `src/app/` holds routes only: load data, then put feature components together.
- `src/features/<name>/` owns everything for one feature. Other code imports it only through its `index.ts`.
- `src/shared/` holds code used everywhere and never imports from `src/features/`.
- Browser code imports catalog helpers from `@/features/catalog`; only server code imports `@/features/catalog/server`.
- Prepared SQL for the owner goes in `database/`, numbered in run order. Never run it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
