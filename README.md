# Liyu Outfit

Storefront + admin dashboard for Liyu Outfit — authentic Habesha dresses and
outfits for men, women and kids. Built with Next.js (App Router, TypeScript),
Tailwind CSS and Supabase (Postgres, Auth, Storage).

## One-time setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

`.env.local` already contains the Supabase project URL/anon key and the
Telegram contact handle. Update `NEXT_PUBLIC_TELEGRAM_USERNAME` /
`NEXT_PUBLIC_TELEGRAM_CHANNEL` in `.env.local` if those ever change.

### 3. Run the database schema

Open the Supabase project's **SQL Editor** and run the contents of
[`supabase/schema.sql`](./supabase/schema.sql). It creates the `products` and
`orders` tables, row-level security policies, and the public `product-images`
storage bucket. The script is idempotent — safe to re-run.

### 4. Create an admin login

In the Supabase dashboard: **Authentication → Users → Add user**, create an
email/password user for your friend. That email/password is what's used to
sign in at `/admin/login`. (Public sign-up is not exposed anywhere in the
app — admin accounts are created manually in Supabase.)

### 5. Run the app

```bash
npm run dev
```

- Storefront: http://localhost:3000
- Admin: http://localhost:3000/admin/login

## Project structure

- `src/app/(site)` — public storefront (home, category browsing, ordering)
- `src/app/admin` — admin login + protected dashboard (products, orders)
- `src/proxy.ts` — Next.js 16's replacement for `middleware.ts`; refreshes
  the Supabase session and gates `/admin/*` routes to signed-in users
- `src/lib/supabase` — browser/server Supabase client factories
- `src/lib/i18n` — English/Amharic translations + language context
- `supabase/schema.sql` — full database schema, RLS policies, storage bucket

## Notes

- Orders are stored in Supabase only — there is no outgoing email
  notification. Your friend checks new orders in the admin **Orders** tab.
- Product photos are uploaded through the admin **Add/Edit product** form
  directly to Supabase Storage (`product-images` bucket, public read).
- The floating Telegram button (bottom-right) links to the handle configured
  in `NEXT_PUBLIC_TELEGRAM_USERNAME`.
