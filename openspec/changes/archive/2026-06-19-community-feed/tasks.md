## 1. Types & Dependencies

- [x] 1.1 Add `HabitCategory`, `Post`, `PostReaction`, and `FeedState` types to `src/types/index.ts` (Category: "Focus" | "Sleep" | "Movement" | "Mindfulness" | "Nutrition"; Post: id, userId, displayName, avatarUrl?, text, category, momentum, createdAt, heartCount, flameCount, userReaction; PostReaction: "heart" | "flame")
- [x] 1.2 Install `react-window` and `@types/react-window` as dependencies

## 2. Feed Data Hook

- [x] 2.1 Create `src/hooks/useFeed.ts` — local hook managing `posts`, `loading`, `error` state with mock data (5–8 varied posts across categories), `addPost(text, category)` (optimistic insert + rollback), `toggleReaction(postId, type)` (optimistic toggle + rollback), and `fetchPosts()`
- [x] 2.2 Wire optimistic insert for new posts: prepend to `posts[]` immediately, clear input, rollback on failure
- [x] 2.3 Wire optimistic reaction toggle: flip `userReaction` and adjust count immediately, rollback on failure

## 3. Post Card Component

- [x] 3.1 Create `src/pages/community/PostCard.tsx` — renders avatar (image or emoji fallback seeded from displayName), display name, post text (line-clamp-3), momentum mini-bar (gold fill on gray track), and category label
- [x] 3.2 Create `src/pages/community/ReactionButton.tsx` — renders Heart or Flame button with count badge; active/inactive styling; triggers `toggleReaction` from `useFeed`

## 4. Category Filter

- [x] 4.1 Create `src/pages/community/CategoryFilter.tsx` — horizontal row of chip buttons: "All", "Focus", "Sleep", "Movement", "Mindfulness", "Nutrition"; active chip uses `bg-primary-bg text-white`, inactive uses `bg-gray-100`; tapped chip sets local filter state

## 5. New Post Form

- [x] 5.1 Create `src/pages/community/NewPostForm.tsx` — textarea with 280-char hard limit (truncate on input), live character counter ("142/280"), category selector dropdown, and submit button; disabled when empty
- [x] 5.2 Wire submit to `useFeed.addPost()` for optimistic insert; clear form on success; show inline error on failure

## 6. Virtualized Post Feed

- [x] 6.1 Create `src/pages/community/PostFeed.tsx` — imports `FixedSizeList` from `react-window`, passes filtered posts as `itemData`, renders each row as `<PostCard>`. Set `itemSize=130`, use `overscanCount=3`. Wire in `useFeed` for data and `useState` for the active category filter
- [x] 6.2 Add loading state: show skeleton cards (3 placeholder rows) while `useFeed().loading` is true
- [x] 6.3 Add empty state: when filtered posts array is empty, show a friendly message without gamified language

## 7. Community Page Assembly

- [x] 7.1 Rewrite `src/pages/community/CommunityPage.tsx` — compose `<NewPostForm>` + `<CategoryFilter>` + `<PostFeed>` inside a mobile-first Tailwind layout (`max-w-lg mx-auto px-4 pt-6 pb-12`)
- [x] 7.2 Verify anti-goals: grep the community page directory for forbidden patterns (comment, reply, dm, message, media, photo, video, attachment, upload) and confirm zero matches
- [x] 7.3 Run `npm run lint` and `npx tsc --noEmit` to verify zero errors
- [x] 7.4 Run `npm run dev` and manually verify: feed renders posts with avatars + momentum bars, Heart/Flame buttons toggle optimistically, category chips filter the feed, new post form submits and clears
