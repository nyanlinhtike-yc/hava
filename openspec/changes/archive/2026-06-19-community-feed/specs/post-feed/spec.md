## ADDED Requirements

### Requirement: Feed displays posts as a virtualized flat list
The system SHALL render posts in a virtualized flat list using `react-window` to maintain 60fps scrolling performance with any number of posts.

#### Scenario: Posts are rendered in a virtualized container
- **WHEN** the community page loads with posts
- **THEN** each post is rendered inside a `FixedSizeList` component with consistent height

#### Scenario: Scrolling stays performant with many posts
- **WHEN** the feed contains 100+ posts
- **THEN** scrolling remains at 60fps and only visible rows are mounted in the DOM

### Requirement: Each post displays avatar, name, text, and momentum
The system SHALL render every post with a user avatar (image or emoji fallback), display name, post text (max 280 characters), a momentum progress bar, and a habit category label.

#### Scenario: Post card renders all required elements
- **WHEN** a post renders in the feed
- **THEN** it shows an avatar, the author's display name, the post text, a momentum bar, and a category label

#### Scenario: Missing avatar URL shows emoji fallback
- **WHEN** a post has no `avatarUrl`
- **THEN** a consistent seeded emoji fallback is displayed in place of the avatar image

### Requirement: Post text is capped at 280 characters
The system SHALL enforce a maximum character length of 280 for post text, both at creation and in display.

#### Scenario: Post text does not exceed 280 characters in the feed
- **WHEN** a post renders
- **THEN** its text is truncated or prevented from exceeding 280 characters

### Requirement: Posts are ordered by recency
The system SHALL display posts in reverse chronological order (newest first).

#### Scenario: Newest post appears at the top
- **WHEN** two posts exist with different `createdAt` timestamps
- **THEN** the more recent post appears above the older post
