## ADDED Requirements

### Requirement: Supabase client is initialized from environment variables
The system SHALL create a Supabase JS client singleton using `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` environment variables.

#### Scenario: Client is created with valid environment variables
- **WHEN** `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set in `.env`
- **THEN** the exported `supabase` client is a valid SupabaseClient instance

#### Scenario: Missing environment variables produce a clear error
- **WHEN** `VITE_SUPABASE_URL` or `VITE_SUPABASE_ANON_KEY` is not set
- **THEN** the application throws an error with a message indicating which variable is missing

### Requirement: Environment variables follow Vite conventions
The system SHALL use Vite's `import.meta.env` pattern with `VITE_` prefixed variables for Supabase configuration.

#### Scenario: Environment variables are accessible at build time
- **WHEN** the app is built with `npm run build`
- **THEN** `import.meta.env.VITE_SUPABASE_URL` and `import.meta.env.VITE_SUPABASE_ANON_KEY` are replaced with their values

### Requirement: .env.example documents required variables
The system SHALL provide an `.env.example` file listing all required environment variables with placeholder values.

#### Scenario: Developer can configure the project from .env.example
- **WHEN** a developer copies `.env.example` to `.env` and fills in values
- **THEN** the application starts without environment-related errors
