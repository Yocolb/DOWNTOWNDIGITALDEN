# Supabase Admin Auth — Setup

This project uses Supabase for a private, **admin-only** login (no public sign-up).
Login lives at `/login` and gates the protected `/admin` dashboard.

## 1. Create a Supabase project

1. Go to <https://supabase.com/dashboard> and create a new project.
2. Open **Project Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 2. Add environment variables

Create a `.env.local` file in the project root (see `.env.example`):

```bash
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
RESEND_API_KEY=your-resend-api-key
```

On Vercel, add the same variables under **Project → Settings → Environment Variables**.

## 3. Create your admin user

Because there is **no public sign-up**, create the admin account manually:

- Supabase Dashboard → **Authentication → Users → Add user**
- Enter your email and password, and enable **Auto Confirm User** so it can log in immediately.

To keep it locked down, go to **Authentication → Providers → Email** and turn **off**
"Allow new users to sign up" so only users you create in the dashboard can exist.

## 4. Log in

Run `npm run dev`, visit `/login`, and sign in with the credentials you created.
You'll be redirected to `/admin`. The middleware in `middleware.ts` redirects any
unauthenticated visitor away from `/admin` back to `/login`.

## Files

| File | Purpose |
| --- | --- |
| `lib/supabase/client.ts` | Browser client (Client Components) |
| `lib/supabase/server.ts` | Server client (Server Components / Actions) |
| `lib/supabase/middleware.ts` | Session refresh + `/admin` route guard |
| `middleware.ts` | Wires the guard into every request |
| `app/login/` | Login page + `login` server action |
| `app/admin/` | Protected dashboard + `signOut` action |
