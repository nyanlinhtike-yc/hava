# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Hava** — a high-performance web app to disrupt distraction loops through realistic, momentum-based habit tracking. Built for people aged ~15–45 who struggle with low energy, poor focus, and endless browsing.

**Lead Developer:** Asher

**Core Philosophy:** Habit change is asymptotic, not binary. Optimize for continuous momentum, not finite gamified endpoints. Progress is measured by forward momentum and honest streaks, not countdowns to a finish line.

## Technical Architecture

| Layer | Choice |
|---|---|
| **Frontend Framework** | React 18+ (Strict Mode enforced) via Vite |
| **Styling** | Tailwind CSS v3+, utility-first. Global CSS limited to CSS variable definitions only |
| **State Management** | React Context API for global state (auth, themes); local component state for ephemeral UI. Optimistic UI updates for all habit interactions |
| **Backend/DB** | Supabase (PostgreSQL 15+) |
| **Auth** | Supabase Auth (JWT-based) |
| **i18n** | `react-i18next` — `en` (fallback), `my` (Burmese) |
| **Deployment** | Vercel (frontend) |
| **Future** | iOS + Android native apps (v2), once the web app is validated |

## Commands

```sh
npm run dev      # Start Vite dev server
npm run build    # Production build
npm run preview  # Preview production build locally
npm run lint     # Lint the codebase
npm run test     # Run tests
```

## Design System

- **Paradigm:** High-contrast minimalism. Mobile-first DOM structure. Tactile, native-feeling interactions.
- **Vibe:** Duolingo's ease-of-use meets Discord's energetic youthfulness. Inspiring and safe to fail — NOT sterile "tech-bro" productivity.
- **Color variables (enforced):**
  - `primary-bg`: Deep green (stability/grounding)
  - `accent-action`: Gold (momentum/interaction)
  - `surface`: Pure white or deep dark-mode equivalents (no muddy grays)
- **Typography:** Web-safe sans-serif (Inter or Roboto), strict tracking and leading for legibility.
- **Avatars:** SVG or standardized WebP emojis (Discord-style routing). Supports anonymous/pseudonymous identities.

## Database & Security (Supabase)

- **Row Level Security (RLS):** 100% enforcement. No table without an explicit RLS policy.
  ```sql
  create policy "Users can update own habits" on habits
    for update using (auth.uid() = user_id);
  ```
- **Primary Keys:** `UUID` for all tables.
- **Timestamps:** `timestamptz` for all date/time entries (global timezone handling).
- **Privacy Partitioning:**
  - `habit_categories` (e.g., Sleep, Focus) — public/filtered access.
  - `habit_rules` (e.g., "No phone before 9am") — strict `auth.uid()` isolation.
- **Aggregation:** Compute streaks and momentum metrics in PostgreSQL Views or RPCs — offload calculation from the client.

## Feature Specifications

### Onboarding
- **Constraint:** Time-to-first-value under 30 seconds.
- **Implementation:** Single-page React component with tap-based event listeners mapping directly to a pre-warmed database payload. Bypass sequential forms entirely.

### Home Screen (Momentum Engine)
- **Mood Check:** 1-tap boolean/enum at the top of screen. Debounce `onClick` by 500ms to prevent duplicate API calls.
- **Habit List:** Interactive SVG circles, tap-to-complete. Immediate optimistic state rendering on the client before the Supabase `UPDATE` resolves.
- **Status Labels:** Enforce string literals only — `"just starting"`, `"building"`, `"on track"`.
- **Privacy:** High-level categories may be public. Specific personal rules are strictly private unless explicitly shared.

### Community Feed (The Confession Board)
- **Structure:** One-way feed. Flat list of honest text posts (max 280 characters) about real struggles or insights.
- **Context:** Each post shows avatar + momentum progress bar.
- **Interactions:** "Heart" and "Flame" reactions only — `INSERT` on the `post_id`. No other mutations.
- **Filtering:** By habit category.
- **Performance:** Virtualized/lazy-loaded feed (`react-window`) to maintain 60fps scrolling.
- ❌ No comments schema, no DMs, no photo/video storage.

### Analytics Engine
- **Metrics:** Four clean numerical metrics.
- **Visualization:** Standard HTML5 Canvas or lightweight SVG bar chart (weekly). No heavy charting libraries.
- **Insights:** One plain-language behavioral insight generated from aggregated data.

## Hard Anti-Goals (Rejection Criteria)

*Refuse implementation of any of the following:*

- ❌ **Temporal Endpoints:** No countdown timers, "days left", or finite 30/60-day challenges.
- ❌ **Traditional Scheduling:** No `Date` objects for calendar blocking, no CRUD to-do lists.
- ❌ **Gamification:** No point-scoring algorithms, badge components, or leveling systems.
- ❌ **Social Bloat:** No DMs, threaded comments, friend graphs beyond simple one-way follow. No global webhooks broadcasting individual milestones to the public feed.

## Code Standards

- **Components:** Functional components only, with explicit prop typing.
- **Separation:** Logic (custom hooks) split from presentation components.
- **Styling:** Tailwind utility classes only — no inline CSS styles.
- **Error Handling:** Always handle Supabase async errors with fallback UI states.
- **Responsiveness:** Code mobile-first. The web app must feel like a native app on a phone browser.
