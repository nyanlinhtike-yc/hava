## Why

The root route (`/`) currently shows a bare placeholder. It must be the first thing a new user sees — a warm, inviting sign-up page that gets them inside Hava in seconds. The CLAUDE.md spec calls for "time-to-first-value under 30 seconds" and "bypass sequential forms entirely." A single screen with Google OAuth is the fastest path: one tap, one redirect, inside the app.

## What Changes

- Replace the placeholder `OnboardingPage` with a full Auth page (root route `/`)
- Build a clean single-card UI with email/password sign-up, a divider ("or"), and a Google OAuth button
- Wire both flows through the existing Supabase client (`src/lib/supabase.ts`):
  - `supabase.auth.signUp()` for email/password
  - `supabase.auth.signInWithOAuth({ provider: 'google' })` for Google
- On success, redirect to `/home` (the momentum engine)
- Show inline error messages on auth failure (e.g., "Email already registered")
- Add a "Already have an account? Sign in" toggle that switches the form to email/password sign-in mode
- Create an `AuthProvider` (React Context) that exposes `session`, `user`, `signOut`, and wraps the authenticated route tree
- Guard `/home`, `/community`, and `/analytics` behind an auth check — unauthenticated users redirect to `/`

## Capabilities

### New Capabilities

- `auth-page`: Single-screen sign-up / sign-in page with email/password form, Google OAuth button, inline error states, and a mode toggle
- `auth-provider`: Global auth context exposing Supabase session, user, and signOut, with an onAuthStateChange listener that syncs state automatically
- `auth-guards`: Route-level protection that redirects unauthenticated users to `/` and authenticated users from `/` to `/home`

### Modified Capabilities

- `routing`: The `/` route now renders the Auth page (outside RootLayout to avoid the app chrome) — authenticated users are auto-redirected to `/home`; `/home`, `/community`, `/analytics` require an active session

## Impact

- **New files**: `src/pages/onboarding/AuthPage.tsx` (rewrite), `src/context/AuthContext.tsx`, `src/hooks/useAuth.ts`
- **Modified files**: `src/router.tsx` (wrap routes in AuthProvider, add auth guards), `src/components/ui/RootLayout.tsx` (add sign-out affordance), `src/pages/onboarding/OnboardingPage.tsx` (replace with re-export to AuthPage or remove)
- **Env**: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` already configured — Google OAuth requires the Supabase project to have the Google provider enabled in the dashboard (no code changes needed)
- **No new npm dependencies** — all auth features built on existing `@supabase/supabase-js`
