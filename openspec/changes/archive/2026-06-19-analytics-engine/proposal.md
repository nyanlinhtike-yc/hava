## Why

Three screens are built — onboarding scaffold, momentum engine, and community feed. The loop is incomplete without honest self-reflection. The Analytics Engine gives users a mirror: not a gamified scoreboard, but four clean metrics and one plain-language insight that help them see their own patterns without judgment. Positioning it last among the core screens ensures the data models from the home screen and community feed are well-understood before computing derived metrics.

## What Changes

- Replace the placeholder `AnalyticsPage` with the full Analytics Engine
- Display four numerical metrics: Completion Rate, Active Days This Week, Top Category, and Current Momentum (0–100 scale derived from habit frequency, not arbitrary points)
- Build a lightweight SVG weekly bar chart (7-day habit completion counts) with no external charting library
- Create a single plain-language insight section that reads behavioral data and renders one natural-language sentence (e.g., "Your mornings are your strongest hours — most completions happen before 10am.")
- Structure data hooks to call Supabase RPC-style functions for metric computation, offloading aggregation from the client
- Create a `useAnalytics` hook with mock data that mirrors what PostgreSQL Views/RPCs would return, ready for Supabase swap-in

## Capabilities

### New Capabilities

- `analytics-metrics`: Four numerical metrics displayed as clean stat cards — Completion Rate (%), Active Days (count), Top Category (string), Current Momentum (0–100) — computed server-side via Supabase Views/RPC calls
- `weekly-chart`: Lightweight SVG bar chart showing 7-day habit completion counts with gold bars on a minimal grid, built entirely with inline SVG — no charting library dependency
- `behavioral-insight`: One plain-language sentence derived from aggregated user data, rendered in a distinct card, updated alongside metrics
- `supabase-rpc`: Typed placeholder functions in the Supabase client layer that mirror PostgreSQL RPC signatures for metric computation — mock implementations today, real Supabase functions tomorrow

### Modified Capabilities

<!-- None — openspec/specs/ is empty; prior changes are archived with their own capability specs. -->

## Impact

- **New files**: `src/pages/analytics/AnalyticsPage.tsx` (rewrite), `src/pages/analytics/MetricCard.tsx`, `src/pages/analytics/WeeklyChart.tsx`, `src/pages/analytics/BehavioralInsight.tsx`, `src/hooks/useAnalytics.ts`, `src/lib/analytics-rpc.ts`
- **Modified files**: `src/types/index.ts` (add `AnalyticsData`, `WeeklyDay`, `Insight` types)
- **Routing**: The `/analytics` route already exists and lazy-loads AnalyticsPage — route structure unchanged
- **No new npm dependencies** — SVG bars are hand-authored inline
