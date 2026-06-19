## Context

The project has three built screens (onboarding placeholder, momentum engine on `/home`, community feed on `/community`). The analytics page at `/analytics` is the last remaining placeholder among the four core routes. Per CLAUDE.md, the Analytics Engine shows "four clean numerical metrics" and "one plain-language behavioral insight" with a "lightweight SVG bar chart (weekly)" — no heavy charting libs. Metrics are computed server-side via PostgreSQL Views or RPCs to offload from the client.

The existing scaffold provides the Supabase client singleton, shared types in `src/types/index.ts`, Tailwind color tokens (`primary-bg`, `accent-action`, `surface`), and lazy-loaded routing.

## Goals / Non-Goals

**Goals:**
- Replace the analytics placeholder with a composed screen: four metric cards + weekly SVG bar chart + one behavioral insight
- Build the chart entirely with hand-authored SVG elements — zero charting library dependency
- Structure data access through a typed RPC layer (`analytics-rpc.ts`) that mirrors PostgreSQL function signatures, with mock implementations
- Create a `useAnalytics` hook consuming the RPC layer, managing loading/error states
- Enforce anti-goals: no badges, no point scores, no leveling algorithms

**Non-Goals:**
- Actual PostgreSQL View/RPC creation in Supabase (DB schema work is a separate change)
- Historical trend lines beyond the single 7-day chart
- Data export (CSV/PDF)
- Comparison to other users or leaderboards
- Push notifications or scheduled insight delivery

## Decisions

### 1. Four Metrics — What to Measure
**Choice**: The four metric cards display:
- **Completion Rate**: percentage of habit targets met this week (e.g., "73%")
- **Active Days**: number of days with at least one habit completion this week (e.g., "5")
- **Top Category**: the habit category with the highest completion count (e.g., "Focus")
- **Current Momentum**: a 0–100 aggregate computed as (completion_rate × active_days / 7 × 100), rounded to integer
**Rationale**: Per CLAUDE.md — "Four clean numerical metrics." These map directly to observable behavior without gamification. Completion Rate and Active Days are honest counts. Top Category reveals patterns. Current Momentum is a derived aggregate — no arbitrary scoring. All values are non-punitive (low numbers are information, not failure).

### 2. Weekly Chart — Hand-authored SVG Bars
**Choice**: Seven `<rect>` elements inside an `<svg>` viewport, one per day of the current week (Mon–Sun). Each bar is `{dayLabel, count}`. Bar height proportional to max count. Bars use `fill="var(--accent-action)"` (gold). A minimal horizontal baseline and subtle day labels below each bar. The SVG is inline in a React component — no `<canvas>`, no Recharts/Chart.js.
**Rationale**: CLAUDE.md: "Standard HTML5 Canvas or lightweight SVG bar chart (weekly). No heavy charting libraries." SVG is simpler for a static 7-bar chart — no canvas context, no imperative drawing. CSS variables work directly in SVG `fill` attributes. The chart is declarative and trivially animated with CSS transitions on bar height.

**Alternatives considered**: Canvas → more code for a 7-bar static chart, no real benefit. Recharts/Nivo → adds 50KB+ for what amounts to 7 rects. CSS-only bar chart → works but less accessible than SVG with `<title>` elements.

### 3. Behavioral Insight — One Plain-Language Sentence
**Choice**: A single `<p>` element rendering one sentence derived by a deterministic function in `useAnalytics` that inspects the metric data. Logic examples:
- If morning habits dominate → "Your mornings are your strongest hours."
- If completion_rate < 50% → "This week was lighter than usual — that's part of the pattern too."
- If active_days = 7 → "You showed up every day this week. Consistency builds momentum."
- Default fallback → "Every data point is a step. Keep going."
The insight is NOT AI-generated; it's a lookup from a small map of conditions.
**Rationale**: CLAUDE.md: "one plain-language behavioral insight generated from aggregated data." A deterministic rules engine is predictable, testable, and honest — no hallucination risk from LLM calls. The insight always sounds human and kind, never judgmental.

### 4. Data Layer — RPC Mirror Pattern
**Choice**: Create `src/lib/analytics-rpc.ts` with typed async functions matching Supabase RPC signatures:
```ts
export async function rpcGetMetrics(userId: string): Promise<Metrics>
export async function rpcGetWeeklyChart(userId: string): Promise<WeeklyDay[]>
export async function rpcGetInsight(userId: string): Promise<Insight>
```
Today these return mock data with simulated latency. When Supabase Views/RPCs are created, replace the function bodies with `supabase.rpc('fn_name', { user_id: userId })` — no other code changes.
**Rationale**: CLAUDE.md: "Compute streaks and momentum metrics in PostgreSQL Views or RPCs." Structuring as an RPC layer now means the client is ready the moment Supabase functions exist. The typed signatures serve as documentation for the DB functions that need to be created.

### 5. Anti-Goal Enforcement — No Gamification Types
**Choice**: The `AnalyticsData` type explicitly excludes `badges`, `points`, `level`, `rank`, `xp`, `score`. No component reads or displays these. No logic computes them.
**Rationale**: CLAUDE.md explicitly rejects "point-scoring algorithms, badge components, or leveling systems." Type-level exclusion prevents drift.

## Risks / Trade-offs

- **Mock data doesn't exercise RLS**: When real Supabase RPCs are swapped in, Row Level Security must be verified on the PostgreSQL functions. → Mitigation: RPC functions accept `user_id` parameter; Supabase RLS policies on underlying tables gate access.
- **Insight rules are simplistic**: A finite set of conditionals won't capture every pattern. → Mitigation: better a simple true insight than a complex wrong one. Rules can be extended incrementally as more data is available.
- **SVG chart on very narrow screens**: 7 bars at 320px width may cramp. → Mitigation: bars have `min-width` via responsive SVG viewport; day labels abbreviate to single letters on small screens.

## Open Questions

- Should the analytics screen auto-refresh or require pull-to-refresh? (Defer: load on mount, manual refresh button.)
- Should the insight be shareable? (Defer: no sharing mechanics until v2.)
