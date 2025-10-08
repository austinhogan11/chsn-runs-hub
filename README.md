# CHSN Runs Hub

Centralized running data hub with Supabase Auth (Google). Sign in, add runs (manual or GPX), and view dashboards (coming next).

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

Open http://localhost:5173 and click “Continue with Google”. After login you land on `/add` (Add Run). Use the glass nav pill at the bottom to switch between pages.

## Auth flow

- Login page calls `supabase.auth.signInWithOAuth({ provider: 'google' })`.
- Supabase stores the session in localStorage.
- `AuthProvider` watches auth state and exposes `{ user, session, loading }`.
- `App.tsx` renders `<Dashboard />` when `user` exists, else `<Login />`.

## Project structure

- `src/lib/supabaseClient.ts` – Supabase client
- `src/auth/AuthProvider.tsx` – session provider + `useAuth()` hook
- `src/nav/NavContext.tsx` – exposes `{index, direction}` for transitions
- `src/components/NavPill.tsx` – glass pill navigation (Add / Logs / Calc)
- `src/components/PageSlide.tsx` – crossfade-only page transition
- `src/pages/Login.tsx` – login screen (Google OAuth)
- `src/pages/AddRun.tsx` – add runs (drag & drop GPX + manual form)
- `src/pages/Logs.tsx` – runs list placeholder (to be wired)
- `src/pages/Calculator.tsx` – running calculator placeholder
- `src/pages/Dashboard.tsx` – dashboard placeholder

## Supabase schema (optional)

SQL files live under `supabase/migrations`. Apply with the Supabase CLI if you’re managing DB schema in this repo.

## Notes

- Do not commit real API keys. Use `.env.local` (gitignored). Rotate any keys that were previously committed.
- Styling is custom CSS in `src/index.css` (glass + glow). No Tailwind required.
  - Glass tokens: background blur, soft white fog, optional Miami glow on pages.
  - Nav pill matches card style; active icon glows white.

## Roadmap
- Wire Supabase reads:
  - `useRuns(filters)` for logs and weekly buckets
  - `useRunsWeekly(period)` for trend card
- Insert runs with RLS (manual save)
- GPX upload to Storage + parsed summary insert
- Charts (weekly bars + trend line)
