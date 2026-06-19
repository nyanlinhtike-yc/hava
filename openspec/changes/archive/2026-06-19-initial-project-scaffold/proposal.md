## Why

Hava has a detailed architecture and feature specification in CLAUDE.md but no codebase yet. The project needs a minimal, well-structured foundation so feature work (onboarding, momentum engine, community feed, analytics) can begin on solid ground. Starting now avoids retrofitting conventions later.

## What Changes

- Scaffold a Vite + React 18 (TypeScript, Strict Mode) project with the folder structure defined in the architecture spec
- Install and configure Tailwind CSS v3+ with the project's color token system (CSS variables for `primary-bg`, `accent-action`, `surface`)
- Wire up Supabase JS client with a typed client stub and environment variable configuration
- Add React Router v6+ with placeholder routes for the four core screens (onboarding, home, community, analytics)
- Set up `react-i18next` with English (fallback) and Burmese (`my`) locale files
- Configure ESLint and Prettier with sensible defaults
- Establish the component organization pattern: logic hooks separated from presentation components, functional components only, explicit prop typing

## Capabilities

### New Capabilities

- `project-scaffold`: Vite + React 18 + TypeScript project foundation with Tailwind CSS, folder structure, and tooling configuration
- `supabase-client`: Supabase JS client initialization, typed client stub, and environment-based configuration
- `routing`: React Router v6+ route tree with placeholder screens for onboarding, home, community, and analytics
- `i18n-setup`: react-i18next initialization with English (`en`) and Burmese (`my`) namespaces

### Modified Capabilities

<!-- None — this is the first change in the project. -->

## Impact

- **New repo files**: `package.json`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.js`, `index.html`, `.env.example`, `.eslintrc.cjs`, `.prettierrc`
- **New source tree**: `src/` with `main.tsx`, `App.tsx`, `config/`, `lib/`, `hooks/`, `components/`, `pages/`, `i18n/`, `styles/`
- **Dependencies added**: react, react-dom, react-router-dom, @supabase/supabase-js, react-i18next, i18next, tailwindcss, postcss, autoprefixer
- **Dev dependencies added**: vite, @vitejs/plugin-react, typescript, @types/react, @types/react-dom, eslint, prettier, eslint-config-prettier, eslint-plugin-react-hooks
