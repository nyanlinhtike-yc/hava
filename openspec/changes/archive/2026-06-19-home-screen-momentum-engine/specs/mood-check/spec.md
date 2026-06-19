## ADDED Requirements

### Requirement: Mood check displays five emoji options
The system SHALL render five Discord-style emoji buttons (😔 😐 🙂 😄 🔥) in a horizontal row as the top section of the home screen.

#### Scenario: Mood emojis are visible on page load
- **WHEN** the home screen loads
- **THEN** five emoji buttons are displayed in a horizontal row with equal spacing

#### Scenario: User taps an emoji
- **WHEN** the user taps a mood emoji button
- **THEN** that emoji is visually highlighted (scale + color change) and all other emojis return to default state

### Requirement: Mood selection uses optimistic UI with 500ms debounce
The system SHALL immediately update the UI when a mood is selected and debounce the Supabase API call by 500ms to prevent duplicate requests.

#### Scenario: Mood selection updates UI immediately
- **WHEN** the user taps a mood emoji
- **THEN** the selected emoji highlights within the same frame (no perceptible lag)

#### Scenario: Rapid taps do not trigger multiple API calls
- **WHEN** the user taps three different mood emojis within 400ms
- **THEN** only one Supabase INSERT is made, corresponding to the final selection

#### Scenario: Failed API call reverts mood and shows error
- **WHEN** the debounced Supabase INSERT fails with a network error
- **THEN** the mood selection reverts to its previous state and an inline error message is displayed

### Requirement: Mood check uses no text inputs
The system SHALL NOT include any text input fields in the mood check section. Interaction SHALL be exclusively tap-based on emoji buttons.

#### Scenario: No text input is present
- **WHEN** the home screen renders the mood check section
- **THEN** no `<input>`, `<textarea>`, or free-text elements are present in the mood check area
