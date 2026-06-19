## Context

Hava has all four screen routes built (auth placeholder, momentum engine, community feed, analytics engine). The onboarding screen at `/` is a bare placeholder. The Supabase client singleton is already initialized and validated in `src/lib/supabase.ts`. The project has `.env.example` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` configured.

The CLAUDE.md specifies time-to-first-value under 30 seconds and bypassing sequential forms — a single-card auth page with Google OAuth meets both constraints. The existing `RootLayout` component renders a header with the app name; the auth page should render outside this layout since unauthenticated users don't need app chrome.

## Goals / Non-Goals

**Goals:**
- Replace the onboarding placeholder with a single-card auth page (sign-up + sign-in toggle)
- Support email/password sign-up and sign-in via Supabase Auth
- Support Google OAuth sign-in via `supabase.auth.signInWithOAuth`
- Auto-redirect authenticated users from `/` to `/home`
- Guard protected routes (`/home`, `/community`, `/analytics`) — unauthenticated users redirect to `/`
- Show inline errors for auth failures with clear, non-technical messages

**Non-Goals:**
- Magic link / passwordless email auth (can be added later)
- Full onboarding wizard (habit selection, profile setup — deferred to a follow-up change)
- Admin role or multi-org auth
- Supabase project configuration (Google provider must be enabled in the Supabase dashboard manually)
- Database schema for user profiles — we use Supabase's built-in `auth.users` table
- Dark mode toggle (still deferred)

## Decisions

### 1. Auth Page Renders Outside RootLayout
**Choice**: The auth route at `/` does not use `RootLayout` (no header with app name). The auth card is the entire viewport — centered, minimal, no chrome.
**Rationale**: Auth is the first impression. The app chrome distracts from the core action (sign up / sign in). The app name is shown inside the card itself as a branded heading. After sign-in, the user is redirected to `/home` which does use RootLayout.

### 2. AuthProvider at the App Root
**Choice**: `AuthProvider` wraps the entire router tree in `App.tsx`. It uses `supabase.auth.onAuthStateChange` to listen for session changes and exposes `{ session, user, loading, signIn, signUp, signInWithGoogle, signOut }` via context.
**Rationale**: Per CLAUDE.md: "React Context API for global state (auth, themes)." Auth state must be globally accessible so any component can read the current user. The listener syncs state across tabs (Supabase manages the underlying session in localStorage). Loading state covers the initial session check on page load.

### 3. Route Guards via Component Wrappers
**Choice**: Two thin wrapper components in `router.tsx`:
- `<AuthGuard>` — wraps `/home`, `/community`, `/analytics`. If `useAuth().loading` is true, render a full-page spinner. If `session` is null, `<Navigate to="/">`. Otherwise render `<Outlet />` or children.
- `<GuestGuard>` — wraps `/`. If `session` exists, `<Navigate to="/home">`. Otherwise render the auth page.
**Rationale**: Simple, declarative guards are easier to reason about than a route `loader` function. No data fetching needed — the session is already in context.

### 4. Google OAuth — Single Button, Handles Both Sign-Up and Sign-In
**Choice**: One "Continue with Google" button that calls `supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${window.location.origin}/home` } })`. No separate sign-up vs sign-in for OAuth — Supabase handles account creation automatically on first login.
**Rationale**: Google OAuth is a single flow that creates an account if none exists and signs in if one does. There's no concept of "sign up with Google" vs "sign in with Google" from the user's perspective — one button, both paths.

### 5. Auth Page Design — Single Card, No Multi-Step
**Choice**: The auth page renders a white rounded card (max-w-sm, centered) containing:
- Hava logo/name + tagline at top
- Email input + password input
- "Sign up" / "Sign in" submit button (label changes with mode toggle)
- Google button below a subtle "or" divider
- Toggle link: "Already have an account?" / "New to Hava?"
- Inline error banner below the form
**Rationale**: Single-screen, no stepping, taps get the user into the app in one interaction. The toggle between sign-up and sign-in keeps the page feeling fast — no separate routes.

## Risks / Trade-offs

- [Risk] Google OAuth popup blocked by browsers → Mitigation: use `redirectTo` as fallback (no popup if the browser blocks it; Supabase falls back to a full-page redirect).
- [Risk] No profile DB row on sign-up → Mitigation: Supabase Auth stores user identity in `auth.users` automatically. The `user` object has `id`, `email`, `user_metadata` (full_name, avatar_url from Google). A `profiles` table can be added later for extra fields.
- [Risk] The Auth page is the root route — users who land on `/` and are already signed in see a flash of the auth card before redirect. → Mitigation: `GuestGuard` checks `loading` first; while loading, show a minimalist spinner. Only render the auth form once the session check confirms no active session.

## Open Questions

- Should we collect a display name during email sign-up? (Defer — Supabase's `signUp` accepts `options.data` for user_metadata; we can pass displayName there later with an additional field on the form.)
- Should the onboarding wizard (habit selection) appear after first sign-up? (Defer to a follow-up change — for now, redirect to `/home`.)
