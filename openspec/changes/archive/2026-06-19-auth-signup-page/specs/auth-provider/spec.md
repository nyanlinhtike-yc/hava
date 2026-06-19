## ADDED Requirements

### Requirement: AuthProvider wraps the application and exposes auth state
The system SHALL provide an `AuthProvider` React Context component that wraps the router and exposes `session`, `user`, `loading`, `signUp`, `signIn`, `signInWithGoogle`, and `signOut`.

#### Scenario: Auth state is available to child components
- **WHEN** any component calls `useAuth()` inside the AuthProvider
- **THEN** it receives the current Supabase `Session`, `User`, and auth methods

#### Scenario: Session is restored on page load
- **WHEN** a previously authenticated user refreshes the page
- **THEN** the Supabase session is restored from localStorage and `useAuth().session` is non-null

#### Scenario: Sign-out clears the session
- **WHEN** `useAuth().signOut()` is called
- **THEN** the Supabase session is destroyed and `useAuth().session` becomes null

### Requirement: Auth state stays in sync via onAuthStateChange
The system SHALL listen for Supabase auth state changes and update the context state reactively.

#### Scenario: Session change in another tab is reflected
- **WHEN** the user signs in or out in another browser tab
- **THEN** the current tab's auth state updates within seconds

### Requirement: Loading state covers initial session check
The system SHALL set `loading: true` while the initial session check is in progress and `false` once confirmed.

#### Scenario: Loading is true during initial check
- **WHEN** the application first mounts
- **THEN** `useAuth().loading` is `true` until the Supabase session is resolved
