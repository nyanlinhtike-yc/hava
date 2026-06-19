## ADDED Requirements

### Requirement: Heart and Flame reactions are the only reaction types
The system SHALL provide exactly two reaction buttons per post: Heart (❤️) and Flame (🔥). No other reaction types, emoji pickers, or custom reactions SHALL exist in the UI.

#### Scenario: Only two reaction buttons are visible
- **WHEN** a post renders in the feed
- **THEN** exactly two reaction buttons are displayed: Heart and Flame

#### Scenario: No other reaction UI exists
- **WHEN** the community page is inspected
- **THEN** no reaction picker, emoji selector, or additional reaction types are present

### Requirement: Reactions are optimistic and toggleable
The system SHALL immediately update the reaction count and button state on tap, and send the INSERT or DELETE to Supabase optimistically with rollback on failure.

#### Scenario: Tapping a reaction adds it optimistically
- **WHEN** the user taps the Heart button on a post they have not reacted to
- **THEN** the Heart count increments immediately and the button shows an active state, before the server confirms

#### Scenario: Tapping the same reaction removes it optimistically
- **WHEN** the user taps the Heart button on a post they have already Heart-reacted
- **THEN** the Heart count decrements immediately and the button returns to inactive state

#### Scenario: Failed reaction reverts to previous state
- **WHEN** the reaction INSERT fails due to a network error
- **THEN** the reaction count reverts to its previous value and the button returns to its previous state

### Requirement: Reaction counts are displayed per button
The system SHALL display the current count next to each reaction button.

#### Scenario: Reaction count is visible
- **WHEN** a post has 5 Hearts and 3 Flames
- **THEN** the Heart button shows "5" and the Flame button shows "3"

### Requirement: Reactions use Supabase INSERT
The system SHALL use the existing `@supabase/supabase-js` client singleton to INSERT a reaction row containing `post_id`, `user_id`, and `reaction_type` on tap.

#### Scenario: Reaction persists via Supabase
- **WHEN** a user taps the Flame button
- **THEN** a row with `post_id`, `user_id`, and `reaction_type: 'flame'` is sent to Supabase via the existing client
