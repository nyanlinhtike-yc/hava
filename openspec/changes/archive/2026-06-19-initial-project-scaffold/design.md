## Context

Hava is a greenfield project. No code exists yet. The CLAUDE.md defines a clear technical architecture (Vite + React 18 + Tailwind CSS v3+ + Supabase) and a component/state management pattern (Context API for global state, local state for UI, logic hooks separated from presentation). This design covers the project foundation — everything needed before feature work can start.

Constraints from CLAUDE.md:
- React 18+ Strict Mode enforced
- Tailwind CSS v3+, utility-first (global CSS limited to CSS variable definitions only)
- Supabase (PostgreSQL 15+) with JWT auth
- `react-i18next` with `en` (fallback) and `my` (Burmese)
- Functional components only, explicit prop typing
- Mobile-first DOM structure

## Goals / Non-Goals

**Goals:**
- Scaffold a working dev server (`npm run dev`) that renders a React app
- Establish the folder structure and naming conventions for the entire project
- Configure Tailwind with the project's color token system as CSS variables
- Provide a typed Supabase client singleton ready for all feature modules
- Set up routing with placeholder pages for the four core screens
- Initialize i18n with English and Burmese locale files
- Enforce code quality with ESLint + Prettier

**Non-Goals:**
- Implementing any feature screens beyond placeholder "Hello" components
- Setting up Supabase Auth UI (just the client config)
- Database schema or RLS policies
- CI/CD pipeline
- Vercel deployment configuration
- Testing infrastructure (Vitest, React Testing Library — deferred to a follow-up)

## Decisions

### 1. Vite over Create React App
**Choice**: Vite 5+ with `@vitejs/plugin-react`.
**Rationale**: CRA is deprecated. Vite provides faster cold starts, HMR, and builds. It's the current React community standard and aligns with CLAUDE.md.

### 2. Folder Structure
```
src/
├── main.tsx              # Entry point, StrictMode wrapper
├── App.tsx               # Root component: providers + router
├── config/               # App configuration constants
│   └── index.ts
├── lib/                  # Third-party client singletons
│   └── supabase.ts       # Typed Supabase client
├── hooks/                # Custom hooks (logic layer)
├── components/           # Shared presentational components
│   └── ui/               # Primitive UI atoms
├── pages/                # Route-level page components
│   ├── onboarding/
│   ├── home/
│   ├── community/
│   └── analytics/
├── i18n/                 # i18n configuration + locale files
│   ├── index.ts
│   └── locales/
│       ├── en.json
│       └── my.json
├── styles/               # Global styles (CSS variables only)
│   └── globals.css
├── types/                # Shared TypeScript types
│   └── index.ts
└── vite-env.d.ts
```
**Rationale**: Colocation by function (hooks/, components/, pages/) rather than by feature — appropriate for a project this early. Feature colocation (`features/habits/`) can be adopted later if modules grow complex. `lib/` holds initialized third-party singletons; `config/` holds app-wide constants. This avoids scattering initialization logic across the tree.

### 3. Tailwind Configuration — CSS Variables for Design Tokens
**Choice**: Define design tokens as CSS custom properties in `globals.css`, referenced in `tailwind.config.ts` via `extend.colors`.
**Rationale**: CLAUDE.md mandates CSS variables for `primary-bg`, `accent-action`, `surface`. This approach keeps Tailwind utility-first while allowing runtime theme switching (dark mode) by toggling CSS variable values. Color stop values defined once in globals.css, never hardcoded in components.

### 4. Supabase Client — Singleton with TypeScript Types
**Choice**: Single `createClient()` call in `lib/supabase.ts`, exported as a module singleton. Pass `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from environment.
**Rationale**: One client instance avoids redundant initialization. The typed client stub (`Database` type from `supabase/schema.ts`) is left as a placeholder — actual types will be generated from the database schema once tables exist. Using Vite's `import.meta.env` pattern (VITE_ prefix) for environment variables.

### 5. Routing — Lazy-Loaded Route Tree
**Choice**: React Router v6 with `createBrowserRouter` and `React.lazy()` code-splitting per page.
**Rationale**: Each core screen loads independently, keeping the initial bundle small. Placeholder pages are simple components; they'll be replaced with real implementations as features are built. A simple `<RootLayout>` wraps all routes with shared shell (header, nav placeholder).

### 6. i18n — Namespace-Ready Initialization
**Choice**: `react-i18next` with a single `translation` namespace for now. English is the fallback language. Burmese (`my`) is configured as an additional locale.
**Rationale**: Starting with a flat namespace avoids premature complexity. Namespaces can be split later (e.g., `onboarding`, `home`) if the translation file grows unwieldy. The i18n instance is initialized in `i18n/index.ts` and imported in `main.tsx`.

## Risks / Trade-offs

- **Supabase client without schema types**: The client will use `any` for query results until database types are generated. → Mitigation: add a `supabase/schema.ts` placeholder and generate types via `supabase gen types` once the database exists.
- **No test infrastructure in this change**: Bugs caught only by manual testing. → Mitigation: follow up immediately with a test infrastructure change (Vitest + Testing Library) before feature work begins.
- **Placeholder pages**: All four routes show static text — not useful for verification. → Mitigation: intentional. Pages are scaffold targets for subsequent changes.

## Open Questions

- Should we adopt `@tanstack/react-query` for server state now, or defer? (Defer — Supabase client calls are manageable initially.)
- Dark mode toggle strategy — CSS variable approach supports it, but the toggle mechanism itself is deferred.
