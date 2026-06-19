## ADDED Requirements

### Requirement: Auth page renders a sign-up form with email and password
The system SHALL render a single-card auth page at `/` containing email and password input fields, a submit button, and a Google OAuth button.

#### Scenario: Auth page loads at root route
- **WHEN** an unauthenticated user visits `/`
- **THEN** a centered card is displayed with email input, password input, a "Sign up" button, and a "Continue with Google" button

#### Scenario: Auth card shows Hava branding
- **WHEN** the auth page renders
- **THEN** the Hava app name and tagline are visible inside the card above the form fields

### Requirement: Email and password sign-up creates a Supabase account
The system SHALL call `supabase.auth.signUp()` with the entered email and password on form submit and display the result.

#### Scenario: Successful sign-up
- **WHEN** the user submits a valid email and password not already registered
- **THEN** Supabase creates the account and the user is redirected to `/home`

#### Scenario: Sign-up fails with duplicate email
- **WHEN** the user submits an email that is already registered
- **THEN** an inline error message is displayed ("An account with this email already exists")

### Requirement: Sign-in mode toggles the form
The system SHALL provide a toggle link below the form that switches between sign-up and sign-in modes, updating the submit button label accordingly.

#### Scenario: Toggle to sign-in mode
- **WHEN** the user taps "Already have an account? Sign in"
- **THEN** the form switches to sign-in mode, the submit button reads "Sign in", and the toggle reads "New to Hava? Sign up"

#### Scenario: Successful sign-in
- **WHEN** the user submits valid credentials in sign-in mode
- **THEN** the user is authenticated and redirected to `/home`

### Requirement: Google OAuth button initiates provider sign-in
The system SHALL render a "Continue with Google" button that calls `supabase.auth.signInWithOAuth({ provider: 'google' })`.

#### Scenario: Google OAuth button is present
- **WHEN** the auth page renders
- **THEN** a "Continue with Google" button is displayed below a visual divider

#### Scenario: Google OAuth redirects on tap
- **WHEN** the user taps "Continue with Google"
- **THEN** the Supabase OAuth flow is initiated and the user is redirected to Google for authorization
