# CHSN Runs Hub

Minimal runs hub with Supabase Auth (Google). Users sign in and land on a placeholder Dashboard. Next steps are adding weekly mileage and run management.

## Quick start

1) Install deps

```
npm i
```

2) Configure environment

- Copy `.env.example` → `.env.local` and set your values:

```
VITE_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR-ANON-KEY
```

3) Run dev server

```
npm run dev
```

Open http://localhost:5173 and click “Continue with Google”. After login you’ll see the Dashboard and your email in the header. Use “Sign out” to end the session.

## Auth flow

- Login page calls `supabase.auth.signInWithOAuth({ provider: 'google' })`.
- Supabase stores the session in localStorage.
- `AuthProvider` watches auth state and exposes `{ user, session, loading }`.
- `App.tsx` renders `<Dashboard />` when `user` exists, else `<Login />`.

## Project structure

- `src/lib/supabaseClient.ts` – Supabase client
- `src/auth/AuthProvider.tsx` – session provider + `useAuth()` hook
- `src/pages/Login.tsx` – styled login screen
- `src/pages/Dashboard.tsx` – default landing page after login

## Supabase migrations (optional)

SQL files live under `supabase/migrations`. Apply with the Supabase CLI if you’re managing DB schema in this repo.

## Notes

- Do not commit real API keys. Use `.env.local` (gitignored). Rotate any keys that were previously committed.
- Styling uses Tailwind utility classes from the Vite template.
