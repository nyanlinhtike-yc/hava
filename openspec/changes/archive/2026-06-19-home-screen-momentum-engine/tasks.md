## 1. Shared Types & Utilities

- [x] 1.1 Add `Habit` and `Mood` types to `src/types/index.ts` (Habit: id, name, completed, status; Mood: emoji string union; StatusLabel: "just starting" | "building" | "on track")
- [x] 1.2 Create `src/hooks/useDebounce.ts` — a generic debounce hook that delays value updates by a configurable ms (default 500ms)

## 2. Momentum State (Context + Hook)

- [x] 2.1 Create `src/context/MomentumContext.tsx` with `MomentumProvider` — holds `habits`, `mood`, `loading`, `error` state; provides `completeHabit(id)`, `setMood(emoji)`, `fetchHabits()`, `fetchMood()` with placeholder async functions (mock data, ready for Supabase swap-in)
- [x] 2.2 Create `src/hooks/useMomentum.ts` — typed hook wrapping `useContext(MomentumContext)` with a guard that throws if used outside provider
- [x] 2.3 Wire optimistic update logic: `completeHabit(id)` immediately toggles habit state; on failure, reverts and sets `error`
- [x] 2.4 Wire optimistic mood: `setMood(emoji)` immediately updates mood; debounced API call; on failure, reverts and sets `error`

## 3. Mood Check Component

- [x] 3.1 Create `src/pages/home/MoodCheck.tsx` — horizontal emoji row (😔 😐 🙂 😄 🔥) using Tailwind for spacing and sizing; each emoji is a `<button>` with active/inactive styling
- [x] 3.2 Integrate `useMomentum` for mood state and `useDebounce` for the 500ms API gate; display inline error message from context on failure

## 4. Habit Visual Components

- [x] 4.1 Create `src/pages/home/HabitCircle.tsx` — SVG circle (r=32) with animated fill transition, accessible `<title>`, and tap handler via `onClick`; uses `accent-action` stroke and `primary-bg` fill via Tailwind
- [x] 4.2 Add optimistic tap feedback: CSS transition on fill 0→100% and scale pulse on tap; revert with shake animation on error
- [x] 4.3 Create `src/pages/home/StatusLabel.tsx` — renders a `Status` string literal with distinct Tailwind styling per variant (muted gray for "just starting", golden for "building", deep green for "on track")

## 5. Habit List Assembly

- [x] 5.1 Create `src/pages/home/HabitList.tsx` — maps over habits from `useMomentum`, rendering each as `<HabitCircle>` + habit name + `<StatusLabel>` in a mobile-first stacked layout
- [x] 5.2 Add loading state: show subtle skeleton circles (SVG with pulse animation) while `useMomentum().loading` is true
- [x] 5.3 Add empty state: when habits array is empty, show a friendly message without any numeric or gamified language

## 6. Home Page Assembly

- [x] 6.1 Rewrite `src/pages/home/HomePage.tsx` — wrap in `<MomentumProvider>`, compose `<MoodCheck>` at top + `<HabitList>` below, apply mobile-first Tailwind layout (max-w-md centered, px-4, pt-6)
- [x] 6.2 Verify anti-goals: grep the home page directory for forbidden patterns (streak, count, days, points, badge, checkbox input) and confirm zero matches
- [x] 6.3 Run `npm run lint` and `npx tsc --noEmit` to verify zero errors
- [x] 6.4 Run `npm run dev` and manually verify: mood emojis highlight on tap, habit circles fill on tap and revert on simulated error, status labels render correctly
