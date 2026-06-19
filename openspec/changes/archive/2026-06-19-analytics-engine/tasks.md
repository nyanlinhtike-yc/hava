## 1. Types & RPC Layer

- [x] 1.1 Add `Metrics`, `WeeklyDay`, `Insight`, and `AnalyticsState` types to `src/types/index.ts` (Metrics: completionRate, activeDays, topCategory, currentMomentum; WeeklyDay: day, count; Insight: text string)
- [x] 1.2 Create `src/lib/analytics-rpc.ts` — typed RPC functions (`rpcGetMetrics`, `rpcGetWeeklyChart`, `rpcGetInsight`) with mock data implementations and simulated latency

## 2. Analytics Data Hook

- [x] 2.1 Create `src/hooks/useAnalytics.ts` — calls the three RPC functions on mount, manages `metrics`, `weeklyData`, `insight`, `loading`, `error` state; returns all data plus a `refresh()` function

## 3. Metric Cards

- [x] 3.1 Create `src/pages/analytics/MetricCard.tsx` — stat card component accepting `label: string` and `value: string | number`; renders in a minimal card with the deep green `primary-bg` accent on the label and large gold `accent-action` value text
- [x] 3.2 Add loading skeleton state: four `MetricCard` skeletons with pulse animation while `useAnalytics().loading` is true
- [x] 3.3 Add error state: display an inline error message with a retry button that calls `refresh()` when RPC calls fail

## 4. Weekly SVG Bar Chart

- [x] 4.1 Create `src/pages/analytics/WeeklyChart.tsx` — renders an inline `<svg>` with 7 `<rect>` bars (Mon–Sun), a horizontal baseline `<line>`, and abbreviated day labels; bar heights scale proportionally to max count; uses `var(--accent-action)` for bar fill
- [x] 4.2 Add accessibility: `<title>`, `<desc>`, and `aria-label` on the SVG
- [x] 4.3 Add loading state: show skeleton bars (gray rects with pulse) while weekly data is loading
- [x] 4.4 Add empty state: when all seven days have zero completions, show a gentle message ("No habit completions logged this week — that's okay. Start when you're ready.")

## 5. Behavioral Insight

- [x] 5.1 Create `src/pages/analytics/BehavioralInsight.tsx` — accepts `Metrics` and `WeeklyDay[]`, applies deterministic rules to select one insight sentence from a condition→sentence map, renders in a distinct card with a subtle left border accent
- [x] 5.2 Implement at least 5 insight rules covering: high consistency (active days ≥ 6), low consistency (active days ≤ 2), morning dominance (if derivable), best day pattern, and a default fallback
- [x] 5.3 Add loading skeleton and error state

## 6. Analytics Page Assembly

- [x] 6.1 Rewrite `src/pages/analytics/AnalyticsPage.tsx` — compose `<MetricCard>` × 4 + `<WeeklyChart>` + `<BehavioralInsight>` inside a mobile-first Tailwind layout (`max-w-lg mx-auto px-4 pt-6 pb-12 space-y-6`); add a manual refresh button
- [x] 6.2 Verify anti-goals: grep the analytics page directory for forbidden patterns (badge, point, score, level, xp, rank, leaderboard, gamif) and confirm zero matches
- [x] 6.3 Run `npm run lint` and `npx tsc --noEmit` to verify zero errors
- [x] 6.4 Run `npm run dev` and manually verify: four metric cards render with data, weekly chart shows 7 bars, insight displays a relevant sentence
