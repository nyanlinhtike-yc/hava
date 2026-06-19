## Context

The project has a working scaffold (Vite + React 18 + Tailwind + Supabase client) and a completed Momentum Engine on `/home`. The community page at `/community` renders a placeholder. Hava's community is a "Confession Board" — a one-way broadcast of honest struggles and insights. Per CLAUDE.md, it must be a flat list (no threading), with only Heart and Flame reactions, no comments/DMs/media, and virtualized scrolling at 60fps.

The existing scaffold provides `src/lib/supabase.ts`, shared types in `src/types/index.ts`, and the routing framework with a lazy-loaded community route.

## Goals / Non-Goals

**Goals:**
- Replace the community page placeholder with a virtualized post feed
- Each post shows: avatar (Discord-style emoji fallback), display name, momentum bar, text (≤280 chars), habit category label, and Heart/Flame reaction buttons
- Reactions are optimistic: immediate UI toggle + count increment, Supabase INSERT, rollback on failure
- Category filter chips (Focus, Sleep, etc.) filter the feed client-side
- Install and configure `react-window` for virtualized 60fps scrolling
- New post form with 280-character limit and character counter

**Non-Goals:**
- Supabase table creation (schema work is a separate change — this uses mock data)
- Comment threads, nested replies, or reply buttons
- Direct messaging or friend/follow system
- Photo, video, or rich media upload
- User authentication integration (posts use a mock user)
- Pagination or infinite scroll (feed is flat, virtualization handles performance)

## Decisions

### 1. Virtualization — react-window FixedSizeList
**Choice**: Use `react-window` `FixedSizeList` with `itemSize: 120` for the post feed.
**Rationale**: CLAUDE.md explicitly specifies `react-window` for the community feed. Fixed-size items work because post cards have a consistent height (avatar + 3-line text + reaction row). This avoids the overhead of dynamic measurement (`VariableSizeList`) which requires `getSize` callbacks or `ResizeObserver` hacks.

**Alternatives considered**: `@tanstack/virtual` → newer but adds dependency; CSS `content-visibility` → no 60fps guarantee on mobile. `react-virtuoso` → good but heavier, and CLAUDE.md names `react-window`.

### 2. Avatar — Emoji Fallback (Discord-Style)
**Choice**: Each post has an `avatarUrl` (optional string). If null/falsy, render a seeded emoji from a short list (🦊🐼🐨🐸🦉🐝) based on a hash of the user's `displayName`. Rendered as a 40×40 circle with `bg-primary-bg/10`.
**Rationale**: CLAUDE.md specifies "Discord-style routing" for avatars and supports anonymous/pseudonymous identities. An emoji fallback avoids broken image states and gives each user a consistent visual identity without requiring image upload.

### 3. Momentum Indicator — Mini Progress Bar
**Choice**: Each post card shows a small horizontal bar (width proportional to the user's momentum — a float 0–1 computed from recent habit completions). The bar uses `accent-action` (gold) fill on a `gray-200` track.
**Rationale**: CLAUDE.md says "Each post shows avatar + momentum progress bar." A mini bar is compact, non-numeric, and conveys momentum without gamification. No percentage labels or numbers.

### 4. Reactions — Heart + Flame Only, Optimistic
**Choice**: Two reaction buttons: ❤️ (Heart) and 🔥 (Flame). Each shows a count. Tapping a button toggles the user's reaction for that post — optimistic UI immediately updates the count ±1 and the button's active state. The Supabase INSERT (or DELETE if un-toggling) fires optimistically with rollback on error.
**Rationale**: CLAUDE.md: "'Heart' and 'Flame' reactions only — INSERT on the post_id. No other mutations." Optimistic keeps the feed feeling alive and native. Toggle behavior (add/remove) is the only mutation — no edit/delete of the post itself, no "unlike" ambiguity.

### 5. Category Filter — Client-Side Toggle Chips
**Choice**: A horizontal row of chip buttons above the feed: "All", "Focus", "Sleep", "Movement", "Mindfulness", "Nutrition". Tapping a chip sets a local `useState` filter; the feed filters `posts` array before passing to `FixedSizeList`. All data is already in memory — no re-fetch.
**Rationale**: CLAUDE.md says "Filtering by habit category." Categories are a small fixed set; client-side filtering is instant and avoids extra API calls. The chip pattern is mobile-friendly (horizontal scroll if needed) and matches the emoji mood check UI from the home screen.

### 6. Post Data — Mock Data Until Schema Exists
**Choice**: Like the momentum engine, the feed uses mock data through a `useFeed` hook (or inline in a local context) with placeholder async functions. Posts are typed as `Post` with: `id`, `userId`, `displayName`, `avatarUrl?`, `text`, `category`, `momentum`, `createdAt`, `heartCount`, `flameCount`, `userReaction` (null | 'heart' | 'flame').
**Rationale**: The Supabase schema isn't built yet. Mock data lets us build and test the full UI/UX now. All data functions are co-located in a `useFeed` hook for easy swap-in later.

### 7. Fatal Anti-Goals — Enforcement
**Choice**: No `Comment`, `Reply`, `Message`, `Media`, `Attachment`, or `Photo` types exist in the codebase. No comment input components, no reply buttons, no file input elements. The `Post` type has no `comments`, `replies`, `media`, or `attachments` field.
**Rationale**: CLAUDE.md lists these as rejection criteria — "Refuse implementation." Type-level enforcement prevents accidental drift.

## Risks / Trade-offs

- **react-window sizing**: Fixed 120px item height may clip longer posts or leave gaps for short ones. → Mitigation: 280-char max keeps text to ~3 lines at mobile width. CSS `line-clamp-3` backs the height constraint.
- **Mock data won't match real Supabase schema later**: → Mitigation: all data access is in a single `useFeed` hook — one file to rewrite when tables exist. The `Post` type is already designed to match the planned schema.
- **No auth integration means no real user identity**: → Mitigation: mock users use random display names and seeded emoji avatars. The data model (userId on Post) is auth-ready.

## Open Questions

- Should reactions persist across sessions? (Assume yes — they INSERT into Supabase.)
- Should the new post form be at the top of the feed or a bottom sheet? (Top — always visible as a minimal text area, collapsible on scroll.)
