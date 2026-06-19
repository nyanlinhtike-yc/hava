## ADDED Requirements

### Requirement: Application has four core routes
The system SHALL provide routes for the four core screens: onboarding (`/`), home (`/home`), community (`/community`), and analytics (`/analytics`).

#### Scenario: User navigates to the root URL
- **WHEN** the user visits `/`
- **THEN** the onboarding page component is rendered

#### Scenario: User navigates to home
- **WHEN** the user visits `/home`
- **THEN** the home page component is rendered

#### Scenario: User navigates to community
- **WHEN** the user visits `/community`
- **THEN** the community page component is rendered

#### Scenario: User navigates to analytics
- **WHEN** the user visits `/analytics`
- **THEN** the analytics page component is rendered

### Requirement: Unknown routes show a 404 page
The system SHALL render a minimal "Not Found" component for any route not matching the four defined paths.

#### Scenario: User navigates to an undefined route
- **WHEN** the user visits `/nonexistent`
- **THEN** a "404 — Page Not Found" message is displayed

### Requirement: Pages are code-split with React.lazy
The system SHALL lazy-load each page component using `React.lazy()` and `Suspense` to enable per-route code splitting.

#### Scenario: Page JavaScript is loaded on demand
- **WHEN** the user navigates to `/community` for the first time
- **THEN** the community page chunk is fetched asynchronously and rendered within a Suspense boundary

### Requirement: A root layout wraps all routes
The system SHALL provide a `<RootLayout>` component that wraps all routes and includes a minimal shared shell (header with app name).

#### Scenario: Root layout is present on all pages
- **WHEN** the user visits any valid route
- **THEN** the shared header is visible above the page-specific content
