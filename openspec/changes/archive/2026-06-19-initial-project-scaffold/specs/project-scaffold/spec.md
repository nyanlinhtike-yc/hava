## ADDED Requirements

### Requirement: Vite dev server starts successfully
The system SHALL provide a Vite development server that starts successfully with `npm run dev` and serves a React application on `localhost`.

#### Scenario: Developer starts the dev server
- **WHEN** the developer runs `npm run dev` from the project root
- **THEN** the Vite dev server starts within 3 seconds and serves the app at `http://localhost:5173`

#### Scenario: Hot module replacement is active
- **WHEN** a source file is edited and saved
- **THEN** the browser reflects the change without a full page reload

### Requirement: React 18 Strict Mode is enforced
The system SHALL wrap the root component tree in `<StrictMode>` to surface potential issues during development.

#### Scenario: Application renders in strict mode
- **WHEN** the app mounts in the browser
- **THEN** React renders components twice in development (StrictMode double-invoke behavior)

### Requirement: TypeScript compilation succeeds
The system SHALL provide a `tsconfig.json` with strict mode enabled and no type errors in the scaffold.

#### Scenario: TypeScript check passes
- **WHEN** the developer runs `npx tsc --noEmit`
- **THEN** no type errors are reported

### Requirement: Tailwind CSS processes utility classes
The system SHALL include Tailwind CSS v3+ configured to scan all component files and output utility classes in the build.

#### Scenario: Tailwind utility class renders correctly
- **WHEN** a component uses a Tailwind utility class (e.g., `className="text-red-500"`)
- **THEN** the corresponding CSS is generated and the style is applied in the browser

### Requirement: CSS variables define design tokens
The system SHALL define `primary-bg`, `accent-action`, and `surface` as CSS custom properties in `globals.css`, and expose them as Tailwind color tokens.

#### Scenario: Design token is available as a Tailwind utility
- **WHEN** a component uses `className="bg-primary-bg text-accent-action"`
- **THEN** the correct CSS variable values are applied

### Requirement: ESLint and Prettier are configured
The system SHALL include ESLint with React Hooks plugin and Prettier with sensible defaults. `npm run lint` SHALL exit cleanly on scaffold code.

#### Scenario: Lint passes on scaffold code
- **WHEN** the developer runs `npm run lint`
- **THEN** no lint errors or warnings are reported

### Requirement: Project follows the defined folder structure
The system SHALL organize source files under `src/` with the directory layout: `config/`, `lib/`, `hooks/`, `components/ui/`, `pages/{onboarding,home,community,analytics}/`, `i18n/locales/`, `styles/`, `types/`.

#### Scenario: Folder structure is present
- **WHEN** the repository is cloned and dependencies are installed
- **THEN** all specified directories exist with at least one file each (excluding empty hooks/ which may be populated later)
