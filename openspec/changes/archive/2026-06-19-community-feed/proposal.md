## Why

Hava now has a momentum engine that tracks habits privately, but the core philosophy of "safe to fail" needs a social outlet — a space where users share honest struggles and insights without judgment, comparison, or gamified competition. The Community Feed ("Confession Board") is a one-way broadcast of vulnerability that normalizes the asymptotic nature of habit change. Building it now connects individual momentum to shared experience, reinforcing the core loop.

## What Changes

- Replace the placeholder `CommunityPage` with the full Confession Board
- Create a flat `Post` type (max 280 characters of text) with avatar URL, display name, momentum indicator, and habit category
- Add a `<PostCard>` component rendering each post with avatar, momentum bar, text, and reaction buttons
- Implement `Heart` and `Flame` reaction buttons that INSERT into Supabase per `post_id` — no other mutation types
- Add category filtering UI (toggle chips for Focus, Sleep, etc.) that filters the feed client-side
- Virtualize the feed with `react-window` to maintain 60fps scrolling
- Add a `<NewPostForm>` with 280-character limit and optimistic insert
- Enforce fatal anti-goals: no comment schema, no replies, no DMs, no media upload components

## Capabilities

### New Capabilities

- `post-feed`: Flat, virtualized one-way feed of honest text posts (max 280 chars), ordered by recency, with avatar + momentum indicator per post
- `post-reactions`: Heart and Flame reaction buttons only — Supabase INSERT per `post_id` with optimistic count update and user toggle
- `feed-filtering`: Lightweight category toggle (chips) filtering the post feed by habit category
- `new-post`: Text input form for creating a post with 280-character hard limit enforced client-side, optimistic insert, and rollback on failure

### Modified Capabilities

<!-- None — openspec/specs/ is empty; prior changes are archived. -->

## Impact

- **New files**: `src/pages/community/CommunityPage.tsx` (rewrite), `src/pages/community/PostCard.tsx`, `src/pages/community/PostFeed.tsx`, `src/pages/community/NewPostForm.tsx`, `src/pages/community/CategoryFilter.tsx`, `src/pages/community/ReactionButton.tsx`
- **New npm dependency**: `react-window` (virtualized list — per CLAUDE.md spec)
- **Modified files**: `src/types/index.ts` (add `Post`, `PostReaction`, `HabitCategory` types)
- **Routing**: The `/community` route already exists and lazy-loads CommunityPage — route structure unchanged, only page component replaced
