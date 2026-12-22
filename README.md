# GreenHR website

Public marketing and SEO site for GreenHR, an HRMS by Green Call Technology, Noida.
Next.js 16 App Router, TypeScript, Tailwind v4. The inquiry form saves leads to SQL Server through a Node API route.

## Run

```bash
npm install
# .env.local already exists with empty values; fill it in (see .env.example for notes)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm test                     # payroll calculator tests
node src/lib/locations/locations.test.ts   # location data + near-duplicate content check
```

## Leads database (SQL Server)

The website stores **inquiry leads only**, in one table, `dbo.greenhr_web_leads`.

1. Fill `DB_SERVER`, `DB_NAME`, `DB_USER` and `DB_PASSWORD` in `.env.local`. For a named instance (e.g. `SQLEXPRESS`), set `DB_INSTANCE` and leave `DB_PORT` empty. For a local server without a TLS certificate, set `DB_TRUST_SERVER_CERT=true`.
2. `npm run db:check`: tests the connection, the table, its columns and the login's permissions. If the table is missing it lists the tables that are already in the database.
3. `npm run db:setup`: creates `dbo.greenhr_web_leads` and its indexes. Only creates what is missing; never drops or changes existing data. (Or run `sql/001_create_leads.sql` in SSMS.)
4. For the live site, use a login with **INSERT and SELECT on `dbo.greenhr_web_leads` only**. The commented lines at the end of the SQL file do this.
5. Submit the form on `/contact`, then `npm run leads` (or the admin inbox) should show the new row.

Each lead stores name, phone (+91…), email, company, employee band, the module asked about, message, the page it was sent from, the first landing page, the referrer and UTM tags. If the DB settings are missing or the server is down, the form shows the phone and email instead of losing the lead silently. The same phone within 10 minutes is saved only once.

## Free trial (`/start-free-trial`)

Three-step form (company → contact → modules + setup-call date and time slot, IST, Mon–Sat, next 21 days). Saved to `dbo.greenhr_web_trials` (`sql/002_create_trial_requests.sql`) through `/api/trial`, with the same origin check, honeypot, rate limit (3 per 10 minutes per IP) and a 10-minute duplicate check on phone or email. The visitor gets a reference number (GHR-T00042) and an "Add to calendar" file. Every "Start free trial" button links here; the old greencall.in registration link and the Login button are removed for now.

Files: `src/app/(site)/start-free-trial/page.tsx`, `src/components/trial/TrialForm.tsx`, `src/lib/trialOptions.ts` (choices + validation, tested in `src/lib/trial.test.ts`), `src/lib/trial.ts` (insert).

## Admin (`/admin/auth`): leads, trials, short links

Private pages for the sales team, behind the sign-in at `/admin/auth` (the old `/admin/login` redirects there). **Demo leads**: today / 7 / 30 day counts, top sources and modules asked about, search by name, phone, company or email, date and interest filters, one-tap Call and WhatsApp, and **Export CSV** (opens in Excel, Hindi names included).

- **Trial requests**: same filters and CSV, plus the list of setup calls booked for the next 7 days.
- **Short links**: make `www.greenhr.in/go/<name>` for any long link (optional UTM tags are added to it), copy it, pause it, or change where it goes later without changing the short link. Each link shows clicks (total, unique, today, 7 and 30 days), device, where clicks came from, and leads whose first page was the link's page. Link previews and bots are not counted; the IP is not stored, only a one-way hash for unique counts. Tables: `sql/003_create_short_links.sql`. `/go/` is blocked in `robots.txt` and sent with `noindex`.
- Set `ADMIN_USERNAME`, `ADMIN_PASSWORD` (10+ characters) and `ADMIN_SESSION_SECRET` (32+ random characters) in the environment. Login stays off until all three are set.
- Sign-in uses a signed, httpOnly cookie for 8 hours. 5 wrong tries lock that IP for 15 minutes.
- `/admin` is blocked in `robots.txt`, sent with `noindex` and `no-store`, and has no link from the public site.
- Terminal alternative: `npm run leads` (latest 20) or `npm run leads -- 100`.

## One page = one keyword

Every page in the sitemap targets its own primary keyword: the first entry of its `keywords` metadata, used as an exact phrase in the title and with every word in the H1. Check it against a running site:

```bash
npm run seo:check                          # http://localhost:3000
npm run seo:check -- https://www.greenhr.in   # live site
```

It fails if two pages share a keyword, or a title/H1 misses it, and writes the full list to [docs/keyword-map.md](docs/keyword-map.md).

## Deploy

Server steps, nginx config and the update commands: [docs/deploy.md](docs/deploy.md).

## Where things are

| What | File |
|---|---|
| Login, sign-up and contact links, brand facts | `src/lib/site.ts` (or `.env.local`) |
| Industry pages content | `src/lib/industries.ts` → `/hrms-for/[slug]` |
| Home page FAQs and "why" | `src/lib/home.ts` |
| JSON-LD schema | `src/lib/schema.ts` |
| Sitemap / robots / share image | `src/app/sitemap.ts`, `robots.ts`, `opengraph-image.tsx` |
| Inquiry form → SQL Server | `src/components/QuickDemoForm.tsx` (one question at a time, voice input via `src/lib/voice.ts`), floating button `src/components/FloatingDemo.tsx`, `src/app/api/leads/route.ts`, `src/lib/leads.ts`, `src/lib/db.ts` |
| Admin (leads, trials, short links) | `src/app/admin/`, `src/app/go/[slug]/route.ts`, `src/lib/adminAuth.ts`, `src/lib/leadsAdmin.ts`, `src/lib/shortLinks*.ts`; DB scripts in `scripts/` |
| Public page shell (header + footer) | `src/app/(site)/layout.tsx`. All public pages live in `src/app/(site)/`; the folder name does not appear in URLs |
| Feature pages content | `src/lib/features-pay.ts`, `features-time.ts`, `features-people.ts` |
| Animated product demos | `src/components/demos/` (CSS-only) |
| Hindi pages | `src/app/(site)/hi/`, `src/lib/tools-hi.ts`, `src/lib/home-hi.ts` |
| Professional tax by state | `src/lib/professionalTax.ts` → `/professional-tax/[state]` |
| State & city pages (`/hrms-software/...`) | content: `src/lib/locations/west-south.ts`, `north-east.ts`; photos + credits: `src/lib/locations/photos.ts`, `public/images/cities/` |
| Free calculators: rates and maths (with tests) | `src/lib/calc.ts`, `npm test` |
| Calculator page text and FAQs | `src/lib/tools.ts` |
| AI-search summary | `src/app/llms.txt/route.ts` |
| GA4 + click events | `src/components/Analytics.tsx` |

To add a new SEO page, add an entry to `features.ts` or `industries.ts`. It appears in the page list, sitemap, footer and internal links automatically. Bump `UPDATED` in `sitemap.ts` when content changes.

Rules: no invented customers, reviews, ratings or numbers. Add `aggregateRating` or pricing schema only when they are real.

SEO plan: `docs/seo-growth-plan.md`. Video plan: `docs/video-plan.md`.
