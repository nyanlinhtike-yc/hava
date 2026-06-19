## Why

The scaffold provides a blank canvas, but users need their first meaningful interaction immediately. The Home Screen is the heart of Hava — it must deliver the core promise of momentum-based habit tracking in a way that feels immediate, tactile, and safe to fail. Without it, Hava is just an empty shell. Building the momentum engine now validates the core philosophy before investing in secondary screens.

## What Changes

- Replace the placeholder `HomePage` with a full Momentum Engine screen
- Add a `MoodCheck` component: 1-tap Discord-style emoji selector with 500ms debounce and optimistic UI, persisting to Supabase via the existing client
- Add a `HabitList` component: interactive SVG circles for each habit, tap-to-complete with optimistic state rendering before the Supabase `UPDATE` resolves
- Add per-habit status labels using strictly enumerated string literals: `"just starting"`, `"building"`, `"on track"`
- Create a `MomentumProvider` (React Context) wrapping the home screen for global momentum state
- Create a `useMomentum` custom hook separating logic from presentation components
- Enforce anti-goals: no numeric streaks, no countdowns, no gamified badges, no checkbox lists

## Capabilities

### New Capabilities

- `mood-check`: 1-tap emoji-based mood selector with optimistic UI, 500ms debounce on API calls, and Supabase persistence — with proper error handling and rollback on failure
- `habit-list`: Interactive SVG circle habit display with tap-to-complete, immediate client-side state rendering before server confirmation, and proper Supabase RLS compliance
- `status-labels`: Plain-language status string display derived from momentum data, enforcing the three allowed literals only
- `momentum-state`: React Context API provider and `useMomentum` custom hook managing optimistic habit state, mood state, and loading/error boundaries

### Modified Capabilities

- `routing`: The `/home` route will now render a fully functional momentum engine instead of a placeholder — no route structure changes, only the page component replacement

## Impact

- **New files**: `src/pages/home/MoodCheck.tsx`, `src/pages/home/HabitList.tsx`, `src/pages/home/HabitCircle.tsx`, `src/pages/home/StatusLabel.tsx`, `src/context/MomentumContext.tsx`, `src/hooks/useMomentum.ts`, `src/hooks/useDebounce.ts`
- **Modified files**: `src/pages/home/HomePage.tsx` (replace placeholder with composed layout)
- **Depends on**: Existing `src/lib/supabase.ts` client, `src/config/index.ts` constants, Tailwind color tokens
- **No new npm dependencies** required — all UI is hand-built SVG + Tailwind
