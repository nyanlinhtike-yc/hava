## 1. Auth Context & Hook

- [x] 1.1 Create `src/context/AuthContext.tsx` — `AuthProvider` wrapping children with `session`, `user`, `loading` state; uses `supabase.auth.onAuthStateChange` for reactive sync; exposes `signUp(email, password)`, `signIn(email, password)`, `signInWithGoogle()`, `signOut()` methods
- [x] 1.2 Create `src/hooks/useAuth.ts` — typed hook wrapping `useContext(AuthContext)` with a guard that throws if used outside provider
- [x] 1.3 Wire `AuthProvider` into `src/App.tsx` wrapping the `<RouterProvider>`

## 2. Auth Page UI

- [x] 2.1 Rewrite `src/pages/onboarding/AuthPage.tsx` — single-card layout (max-w-sm centered, no RootLayout chrome): Hava branding at top, email + password inputs, submit button, mode toggle link, Google button below an "or" divider, inline error banner
- [x] 2.2 Add mode toggle: `useState` switches between "sign-up" and "sign-in" modes; submit button label changes ("Sign up" / "Sign in"); toggle link text swaps ("Already have an account?" / "New to Hava?")
- [x] 2.3 Wire email/password submit to `useAuth().signUp()` / `useAuth().signIn()` depending on mode; show inline error on failure
- [x] 2.4 Wire Google button to `useAuth().signInWithGoogle()` with `redirectTo: window.location.origin + '/home'`

## 3. Route Guards & Router Update

- [x] 3.1 Create `<AuthGuard>` component — if `useAuth().loading`, show centered spinner; if no `session`, `<Navigate to="/">`; otherwise render `<Outlet />`
- [x] 3.2 Create `<GuestGuard>` component — if `useAuth().loading`, show centered spinner; if `session` exists, `<Navigate to="/home">`; otherwise render `<Outlet />`
- [x] 3.3 Update `src/router.tsx` — `/` route renders `AuthPage` inside `<GuestGuard>` (no RootLayout); `/home`, `/community`, `/analytics` wrap in `<AuthGuard>` inside RootLayout
- [x] 3.4 Rename `OnboardingPage` import to `AuthPage` in router (or replace the file entirely)

## 4. Sign-Out & RootLayout Update

- [x] 4.1 Update `src/components/ui/RootLayout.tsx` — add a sign-out button (or user menu trigger) in the header, visible when a session exists
- [x] 4.2 Wire sign-out to `useAuth().signOut()` — on click, session clears and the user is redirected to `/` (handled by AuthGuard)

## 5. Verification

- [x] 5.1 Run `npm run lint` and `npx tsc --noEmit` to verify zero errors
- [x] 5.2 Run `npm run build` to verify production build succeeds
- [x] 5.3 Run `npm run dev` and manually verify: auth page renders at `/`, email/password form toggles modes, Google button is present, invalid credentials show error, route guards redirect correctly
