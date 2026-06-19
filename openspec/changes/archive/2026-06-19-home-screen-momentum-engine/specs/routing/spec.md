## MODIFIED Requirements

### Requirement: Application has four core routes
The system SHALL provide routes for the four core screens: onboarding (`/`), home (`/home`), community (`/community`), and analytics (`/analytics`).

#### Scenario: User navigates to the root URL
- **WHEN** the user visits `/`
- **THEN** the onboarding page component is rendered

#### Scenario: User navigates to home
- **WHEN** the user visits `/home`
- **THEN** the home page component is rendered with the full Momentum Engine (mood check, habit list with SVG circles, and status labels) wrapped in a `MomentumProvider`

#### Scenario: User navigates to community
- **WHEN** the user visits `/community`
- **THEN** the community page component is rendered

#### Scenario: User navigates to analytics
- **WHEN** the user visits `/analytics`
- **THEN** the analytics page component is rendered
