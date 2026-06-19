## 1. Project Initialization

- [x] 1.1 Scaffold a Vite + React + TypeScript project using `npm create vite@latest`
- [x] 1.2 Install runtime dependencies: `react-router-dom`, `@supabase/supabase-js`, `react-i18next`, `i18next`
- [x] 1.3 Install dev dependencies: `tailwindcss`, `postcss`, `autoprefixer`, `eslint`, `prettier`, `eslint-config-prettier`, `eslint-plugin-react-hooks`, `@types/react`, `@types/react-dom`
- [x] 1.4 Initialize Tailwind CSS config (`tailwind.config.ts`, `postcss.config.js`) with content paths scanning `src/**/*.{ts,tsx}`
- [x] 1.5 Configure `tsconfig.json` with strict mode, path aliases (`@/` → `src/`), and JSX preserve

## 2. Folder Structure & Styles

- [x] 2.1 Create the full directory tree under `src/`: `config/`, `lib/`, `hooks/`, `components/ui/`, `pages/{onboarding,home,community,analytics}/`, `i18n/locales/`, `styles/`, `types/`
- [x] 2.2 Write `styles/globals.css` with `@tailwind` directives and CSS custom properties for `--primary-bg`, `--accent-action`, `--surface`
- [x] 2.3 Extend Tailwind theme colors in `tailwind.config.ts` to expose CSS variables as `primary-bg`, `accent-action`, `surface` utilities
- [x] 2.4 Create `types/index.ts` with shared TypeScript interfaces (placeholder, expandable)

## 3. Supabase Client

- [x] 3.1 Create `.env.example` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` placeholders
- [x] 3.2 Create `src/lib/supabase.ts` with client initialization, environment variable validation, and a typed client export
- [x] 3.3 Create `src/config/index.ts` with app-wide constants (app name, default locale)

## 4. Internationalization

- [x] 4.1 Create `src/i18n/locales/en.json` with starter keys (`app.name`, `app.tagline`)
- [x] 4.2 Create `src/i18n/locales/my.json` with Burmese translations for the same starter keys
- [x] 4.3 Create `src/i18n/index.ts` initializing `i18next` with `react-i18next`, English fallback, and Burmese locale

## 5. Routing & Pages

- [x] 5.1 Create placeholder page components for Onboarding (`pages/onboarding/OnboardingPage.tsx`), Home (`pages/home/HomePage.tsx`), Community (`pages/community/CommunityPage.tsx`), Analytics (`pages/analytics/AnalyticsPage.tsx`), and NotFound (`pages/NotFoundPage.tsx`)
- [x] 5.2 Create `components/ui/RootLayout.tsx` with a minimal shared shell (header with app name from i18n)
- [x] 5.3 Configure React Router with `createBrowserRouter`, lazy-loaded routes, and a Suspense fallback

## 6. App Entry & Final Assembly

- [x] 6.1 Write `src/App.tsx` composing providers (i18n, router) and rendering the router
- [x] 6.2 Write `src/main.tsx` with StrictMode wrapper and global CSS import
- [x] 6.3 Update `index.html` with proper meta tags, title ("Hava"), and font preloads (Inter or Roboto)
- [x] 6.4 Configure ESLint (`.eslintrc.cjs`) with React Hooks plugin and Prettier integration
- [x] 6.5 Configure Prettier (`.prettierrc`) with semicolons, single quotes, trailing commas, and 2-space indent
- [x] 6.6 Add `lint` and `format` scripts to `package.json`
- [x] 6.7 Run `npm run lint` and `npx tsc --noEmit` to verify zero errors
- [x] 6.8 Run `npm run dev` and verify all four routes render without console errors
