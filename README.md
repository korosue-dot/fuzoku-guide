# Japan Venue Guide (prototype)

English-first information site for foreign men in Japan to find adult
entertainment venues (fuzoku) nationwide, across all venue types.
The key value: whether a venue accepts foreign customers, shown with a
verification status (Verified / Official site states / Unverified),
last-checked date, and source.

> **Prototype status:** all listings are clearly labeled **sample data**.
> No real venue is listed, and nothing here claims any real shop accepts
> foreign customers. Real listings must be checked against official
> sources before publishing.

Stack: **Next.js (App Router) + TypeScript**, **Supabase** (Postgres),
**GitHub** (source), **Vercel** (hosting).

## Local development

```bash
cd fuzoku-guide
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
npm run typecheck  # TypeScript check
```

Without Supabase env vars, the site automatically falls back to local
sample data (`lib/data.ts`), so the prototype runs as-is.

## Supabase setup

This site uses the **existing shared Supabase project "Approach AI"**
(shared with other work), not a new dedicated project. To avoid
collisions, all of this site's tables live in a dedicated Postgres
schema named **`site_all`**, and the client is configured with
`db: { schema: "site_all" }` (`lib/supabase.ts`).

1. Open the **Approach AI** project in the Supabase dashboard.
2. Open **SQL Editor**, paste `supabase/schema.sql`, and run it. This
   creates the `site_all` schema with `regions`, `cities`,
   `categories`, `venues`, and `verifications`, enables Row Level
   Security with public-read policies for published venues, and seeds
   cities/categories.
3. **Expose the schema:** in **Project Settings → API → Exposed
   schemas**, add `site_all` (keep `public` and any existing schemas).
   Without this, the REST API / supabase-js cannot see the tables.
4. In **Project Settings → API**, copy the Approach AI project URL and
   the **anon public** key.
5. Copy `.env.example` to `.env.local` and fill in the Approach AI
   project's values:

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://<approach-ai-project-ref>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<approach-ai-anon-public-key>
   ```

6. Add venues in the **Table Editor** (select the `site_all` schema)
   or via SQL. Keep `is_published = false` until foreigner acceptance
   has been checked against an official source, then add a row in
   `verifications` with the status, date, and source.

**Security:** never expose the Supabase **service-role** key in
client-side code or `NEXT_PUBLIC_*` variables — it bypasses Row Level
Security. The site only uses the anon key.

## GitHub setup

GitHub is **not yet connected in Muse**, so create the repository
manually (or connect GitHub first), then:

```bash
cd fuzoku-guide
git init            # if not already a repo
git add .
git commit -m "Prototype: Japan venue guide (Next.js + Supabase)"
git branch -M main
git remote add origin https://github.com/<your-account>/site-all.git
git push -u origin main
```

`.gitignore` already excludes `node_modules`, `.next`, and `.env*`
(except `.env.example`).

## Vercel deployment

Vercel is **not yet connected in Muse**, so deployment happens after
connecting it (or manually):

1. Go to <https://vercel.com>, choose **Add New → Project**, and import
   the GitHub repository.
2. Framework preset: **Next.js** (auto-detected). Root directory:
   the repository root (where `package.json` lives).
3. In **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy. Every push to `main` then redeploys automatically.

## Project structure

```
app/
  layout.tsx          Header/footer + 18+ age gate
  page.tsx            Top page: hero, search, verification explainer,
                      cities, categories
  guide/page.tsx      First-time guide (booking, ID, etiquette, scams)
  venues/[id]/page.tsx  Venue detail view
components/
  AgeGate.tsx         18+ confirmation overlay
  VenueExplorer.tsx   Search/filter + listing cards
  Badges.tsx          Verification / English-support badges
lib/
  data.ts             Cities, categories, SAMPLE venues
  supabase.ts         Supabase client (env-based, nullable)
  venues.ts           Data loading with sample-data fallback
  types.ts            Shared types
supabase/
  schema.sql          Tables, RLS policies, seed reference data
```

## Next steps

- Connect GitHub and Vercel, then deploy the prototype.
- Run `schema.sql` in the shared Approach AI project and add
  `site_all` to its exposed schemas.
- Decide the first cities and start verifying real venues against
  official sources (status + date + source for every listing).
- Add a correction-report form and shop-owner update requests.
- Consider Chinese/Korean language versions after English.

Live at https://guide.rxr.jp — 1,012 venues; 312 foreigner-accepted (53 official-site confirmed, 259 portal-declared) across 22 cities as of 2027-01-01.
