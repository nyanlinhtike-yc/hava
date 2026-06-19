## ADDED Requirements

### Requirement: Category filter chips toggle feed content
The system SHALL render a horizontal row of filter chip buttons above the feed, and SHALL filter displayed posts client-side when a category is selected.

#### Scenario: All categories are displayed by default
- **WHEN** the community page loads
- **THEN** the "All" chip is selected and posts from all categories are visible

#### Scenario: Selecting a category filters the feed
- **WHEN** the user taps the "Focus" chip
- **THEN** only posts with `category: "Focus"` are displayed in the feed

#### Scenario: Tapping the active chip deselects it
- **WHEN** the user taps the currently selected chip again
- **THEN** the filter resets to "All" and all posts are visible

### Requirement: Category chips are lightweight and mobile-friendly
The system SHALL render category chips as a horizontally scrollable row of compact buttons using Tailwind utility classes with the project's color tokens.

#### Scenario: Chips fit on a mobile screen
- **WHEN** the community page renders on a 375px-wide viewport
- **THEN** at least 4 category chips are visible without scrolling, and the remainder are accessible via horizontal swipe

### Requirement: Filtering is client-side with no re-fetch
The system SHALL filter the already-loaded posts array in memory when a category chip is selected, without making additional network requests.

#### Scenario: Category change is instant
- **WHEN** the user switches from "All" to "Sleep"
- **THEN** the feed updates to show Sleep-category posts within a single frame without a loading spinner
