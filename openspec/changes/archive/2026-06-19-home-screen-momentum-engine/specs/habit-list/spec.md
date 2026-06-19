## ADDED Requirements

### Requirement: Habit list renders interactive SVG circles
The system SHALL display each habit as an interactive SVG circle (r=32) that responds to tap with a visual fill transition.

#### Scenario: Habit circles are rendered
- **WHEN** the home screen loads with habit data
- **THEN** each habit is displayed as an SVG circle with the habit name as an accessible `<title>` element

#### Scenario: Untapped circle has no fill
- **WHEN** a habit has not been completed for the current period
- **THEN** the SVG circle renders with a transparent fill and a visible stroke in the accent color

### Requirement: Tap-to-complete uses optimistic state
The system SHALL immediately fill the habit circle on tap and optimistically update state before the Supabase UPDATE resolves.

#### Scenario: Tapping a habit circle fills it immediately
- **WHEN** the user taps an unfilled habit circle
- **THEN** the circle fill animates to 100% within the same frame, before any server response

#### Scenario: Failed UPDATE reverts the circle fill
- **WHEN** the Supabase UPDATE for a habit completion fails
- **THEN** the circle fill reverts to its previous state and a subtle shake or pulse animation indicates the failure

### Requirement: Habit list enforces anti-goals
The system SHALL NOT display numeric streak counts, countdown timers, days-left values, gamified badges, or checkbox-style toggles anywhere in the habit list.

#### Scenario: No numeric streak is shown
- **WHEN** the home screen renders the habit list
- **THEN** no integer values (streak count, days, points) appear adjacent to or within any habit circle

#### Scenario: No checkbox inputs are used
- **WHEN** the home screen renders the habit list
- **THEN** no `<input type="checkbox">` elements are present in the habit list section

### Requirement: Deep green and gold color palette is applied
The system SHALL use the project's CSS variable tokens (`--primary-bg`, `--accent-action`) for habit circle stroke and fill colors, accessed through Tailwind utility classes.

#### Scenario: Habit circles use project color tokens
- **WHEN** a habit circle renders
- **THEN** the circle stroke uses the gold `accent-action` color and filled circles use the deep green `primary-bg` color
