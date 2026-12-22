# Malaysia Education Advisory

Website for Malaysia Education Advisory: advice for students and parents planning to study in Malaysia.
Built with Next.js, TypeScript, Tailwind CSS and Supabase.

## Pages

| Page | What it does |
| --- | --- |
| `/` | Home: about, programs, universities, Find your uni, topics, how we work (with a checklist), questions and the consultation form |
| `/programs`, `/programs/[slug]` | All programs, and a page for each one |
| `/universities`, `/universities/[slug]` | All universities with filters, and a page for each one |
| `/find-your-uni` | Six-question quiz that suggests universities |
| `/privacy` | Privacy policy (PDPA) |

Every page ends with the consultation form. Each request is saved as a lead in Supabase.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev
```

Open http://localhost:3000.

Other commands:

```bash
npm test        # unit tests (form checks, quiz matching, dropdown, 404 proxy)
npm run lint
npm run build   # stop `npm run dev` first: both use the .next folder
```

## Set up the database

Run the scripts in [`database/`](database/README.md) in the Supabase SQL Editor, in order.

## Settings (.env.local)

| Setting | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Universities, programs and saving leads |
| `NEXT_PUBLIC_SITE_URL` | Links for Google (sitemap and page addresses) |
| `RESEND_API_KEY`, `LEAD_NOTIFY_EMAIL` | An email for each new lead |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Spam protection on the form |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_LINK` | Contact email in the privacy policy, WhatsApp link by the form |

Without the optional settings, the site still works: there is simply no email, spam check or WhatsApp link.

## How the code is organised

Hybrid feature-based: routes are thin, each feature owns its code, and shared pieces live apart.

```
src/
  app/        Routes only. Each page loads data and puts feature components together.
  features/
    catalog/      Universities and programs: types, helpers (index.ts) and data loading (server.ts)
    home/         Home page sections
    universities/ University cards, list with filters, profile page, home section
    programs/     Program cards, list, profile page, home section
    find-uni/     Quiz questions, matching rules, quiz screens, home section
    leads/        Consultation form, its server action, checks, email and spam check
  shared/     Used everywhere: config, header and footer, UI pieces, styles, Supabase client, share image fonts
  proxy.ts    Returns a real 404 for unknown university and program links
```

Also: `app/opengraph-image.tsx` draws the picture shown when the site is shared, `next.config.ts` sets the security headers (update its Content-Security-Policy if you add an outside script or service), and visitor stats come from Vercel Web Analytics (it only counts once the site is deployed on Vercel with Analytics turned on).

Rules:

1. `shared/` never imports from `features/`.
2. Import another feature only through its `index.ts`, e.g. `@/features/universities`.
3. Browser code imports catalog helpers from `@/features/catalog`; only server code uses `@/features/catalog/server`. Only `proxy.ts` uses `@/features/catalog/slugs`.

## Where to change things

| What | Where |
| --- | --- |
| Universities and programs | Supabase Table Editor (see `database/README.md`) |
| Header links, site name | `src/shared/config/site.ts` |
| Home page questions and checklist | `src/features/home/content.ts` |
| Quiz questions and matching | `src/features/find-uni/questions.ts`, `match.ts` |
| Colours and font | `src/app/globals.css` |
| Design styles from the original artifact | `src/shared/styles/design.css` |
