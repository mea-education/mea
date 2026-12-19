# Malaysia Education Advisory

Website for Malaysia Education Advisory, built with Next.js, TypeScript, Tailwind CSS and Supabase.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. The site works without Supabase; login stays off until it is set up.

## Set up Supabase

1. Create a project at https://supabase.com.
2. Copy `.env.example` to `.env.local` and fill in the project URL and **publishable** key.
3. Run the SQL in `supabase/migrations/` in the Supabase SQL Editor.
4. In Authentication > URL Configuration, set the Site URL and add these redirect URLs
   (and the same two for the live domain):
   - `http://localhost:3000/account`
   - `http://localhost:3000/login?mode=new`
5. Restart `npm run dev`.

Payments are not built yet. The account page expects a Supabase Edge Function named `billing`.

## Where things are

| What | Where |
| --- | --- |
| Questions and checklist wording | `src/content/home.ts` |
| Home page sections | `src/components/home/` |
| Login and account | `src/components/account/` |
| Brand colours and font | `src/app/globals.css` |
| Home page styles and animation | `src/styles/home.css` |
| Supabase client | `src/lib/supabase.ts` |
