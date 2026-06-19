## ADDED Requirements

### Requirement: Protected routes redirect unauthenticated users
The system SHALL redirect unauthenticated users from `/home`, `/community`, and `/analytics` to the root auth page.

#### Scenario: Unauthenticated user navigates to /home
- **WHEN** a user without an active session visits `/home`
- **THEN** they are redirected to `/`

#### Scenario: Unauthenticated user navigates to /community
- **WHEN** a user without an active session visits `/community`
- **THEN** they are redirected to `/`

### Requirement: Authenticated users are redirected from the auth page
The system SHALL redirect authenticated users from `/` to `/home`.

#### Scenario: Authenticated user visits the root route
- **WHEN** a user with an active session visits `/`
- **THEN** they are redirected to `/home` without seeing the auth form

### Requirement: Auth guards show a loading spinner during session check
The system SHALL display a minimal full-screen spinner while `useAuth().loading` is true, rather than flashing the auth form or a protected page.

#### Scenario: Loading spinner shown during initial auth check
- **WHEN** the app loads and the session is being verified
- **THEN** a centered spinner or loading indicator is displayed, not the auth form or any protected content

## MODIFIED Requirements

### Requirement: Application has four core routes
The system SHALL provide routes for the four core screens: onboarding/auth (`/`), home (`/home`), community (`/community`), and analytics (`/analytics`). The `/` route SHALL render the auth page outside of RootLayout. The `/home`, `/community`, and `/analytics` routes SHALL be protected behind an auth guard.

#### Scenario: User navigates to the root URL
- **WHEN** the user visits `/`
- **THEN** the auth page (sign-up / sign-in) is rendered without the app header chrome

#### Scenario: User navigates to home
- **WHEN** the user visits `/home`
- **THEN** the home page component is rendered with the full Momentum Engine wrapped in a MomentumProvider, only if an active session exists

#### Scenario: User navigates to community
- **WHEN** the user visits `/community`
- **THEN** the community page component is rendered, only if an active session exists

#### Scenario: User navigates to analytics
- **WHEN** the user visits `/analytics`
- **THEN** the analytics page component is rendered, only if an active session exists
