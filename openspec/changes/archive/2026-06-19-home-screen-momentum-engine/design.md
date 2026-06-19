## Context

The project scaffold is complete with Vite + React 18 + Tailwind + Supabase + React Router. The home page at `/home` currently renders a placeholder. Hava's core philosophy — "habit change is asymptotic, not binary" — has no interface yet. The Home Screen is the primary surface where users interact with their habits daily. It must feel immediate, tactile, and emotionally safe — like Duolingo meets Discord, not a sterile productivity dashboard.

Constraints from CLAUDE.md:
- Optimistic UI for all habit interactions
- 500ms debounce on mood check onClick
- Status labels: string literals only (`"just starting"`, `"building"`, `"on track"`)
- No temporal endpoints, gamification, checkbox lists, or numeric streak displays
- Mobile-first, functional components only, Tailwind utility classes only

The existing scaffold provides `src/lib/supabase.ts` (typed client), `src/config/index.ts` (constants), and the routing framework with lazy-loaded home route.

## Goals / Non-Goals

**Goals:**
- Replace the home page placeholder with a composed momentum engine: mood check + habit list + status labels
- Implement optimistic state rendering: UI updates immediately before Supabase confirms, with rollback on failure
- Build interactive SVG circles that respond to tap with visual feedback (scale + color transition)
- Provide a Context API provider (`MomentumProvider`) and `useMomentum` hook for clean logic/presentation separation
- Enforce all anti-goals from spec (no numbers, streaks, countdowns, badges, checkboxes)

**Non-Goals:**
- Actual Supabase table creation or RLS policy definition (the client is ready; schema work is a separate change)
- Community feed, analytics, or onboarding screens
- Dark mode toggle (CSS variable approach supports it, toggle deferred)
- User authentication UI (the home screen assumes an auth context placeholder)
- Persisting mood/habit data to a real database — this change wires the data flow with mocked endpoints ready for swap-in

## Decisions

### 1. Mood Check — Emoji Grid with Optimistic State
**Choice**: 5 Discord-style emoji buttons (😔 😐 🙂 😄 🔥) rendered as a horizontal row. Tap sets the mood immediately in local state (`useState` inside `MoodCheck`), then fires a debounced Supabase `INSERT` via `useMomentum`. If the API call fails, revert the local state and show a toast-style inline error.
**Rationale**: Discord uses 5-tap emoji reactions — recognizable and low-friction. Optimistic updates prevent any perceived lag. The 500ms debounce (custom `useDebounce` hook) gates API calls without delaying UI feedback. Supabase is called via the existing client singleton.

**Alternatives considered**: A slider/scale → rejected, requires precision and text. A single "how are you?" text input → rejected, violates "no text inputs" from the brief.

### 2. Habit List — SVG Circles with Tap-to-Complete
**Choice**: Each habit renders as an `<svg>` circle (r=32) with a stroke-dash animation. Tapping the circle triggers an immediate `fill` transition (0→100% via CSS transition on SVG attributes) and calls `useMomentum.completeHabit(habitId)`. The provider optimistically sets `completed: true`; on Supabase error, it reverts and shows a brief shake animation.
**Rationale**: Circles echo the asymptotic, non-linear nature of habit change — no sharp corners, no checkboxes. SVG is lightweight (no canvas API needed), accessible via `<title>`, and animatable with Tailwind-compatible CSS transitions. CLAUDE.md explicitly specifies "Interactive SVG circles."

### 3. Status Labels — Enumerated String Literals
**Choice**: A `StatusLabel` component accepts a `status: "just starting" | "building" | "on track"` prop and renders it with distinct Tailwind styling. The status is computed from `useMomentum` data (frequency of recent completions vs baseline). No numeric data is displayed.
**Rationale**: Plain-language labels are central to Hava's philosophy. The TypeScript union type enforces the three allowed values at compile time.

### 4. State Architecture — Context + Custom Hook
**Choice**: `MomentumProvider` wraps the home page and holds: `habits[]`, `mood`, `loading`, `error`. It exposes `completeHabit(id)`, `setMood(emoji)`, `fetchHabits()`, `fetchMood()` via context. The `useMomentum` hook provides typed access. Individual components (`MoodCheck`, `HabitList`, `HabitCircle`, `StatusLabel`) remain pure presentational components.
**Rationale**: Per CLAUDE.md: "React Context API for global state." The momentum state is page-scoped (not app-global), so the provider wraps just the home route. The hook pattern keeps logic out of components — testable and swappable.

### 5. No Numbers, No Streaks — By Construction
**Choice**: The `Habit` type explicitly excludes `streak_count`, `days_remaining`, `target_date`, `points`, and `badge`. The UI never renders integers associated with habits. Status is always a string. Progress is always visual (circle fill).
**Rationale**: The anti-goals are non-negotiable per CLAUDE.md. Type-level enforcement prevents accidental drift.

## Risks / Trade-offs

- **Optimistic rollback UX**: If the user taps "complete" and walks away before the Supabase call fails, they won't see the rollback. → Mitigation: failure state persists visually (circle returns to unfilled + subtle red pulse) until next page visit or explicit retry.
- **No real database yet**: `useMomentum` will use placeholder async functions that simulate API calls. → Mitigation: all data functions are collocated in the hook, easy to swap with real Supabase queries when the schema exists.
- **SVG circle animation performance**: CSS transitions on SVG attributes can jank on low-end devices if many habits animate simultaneously. → Mitigation: cap habit list at 8 visible items (virtualization not needed yet), use `will-change: transform` on circles.

## Open Questions

- Should the mood check persist daily or per-session? (Assume per-session for now; daily aggregation is an analytics concern.)
- Should habits be reorderable via drag? (Defer — not in scope for v1.)
