## ADDED Requirements

### Requirement: New post form with 280-character limit
The system SHALL provide a text input form at the top of the community feed for creating a new post, with a hard 280-character limit enforced client-side.

#### Scenario: User types a post within the limit
- **WHEN** the user types 200 characters into the new post form
- **THEN** the character counter shows "200/280" and the submit button is enabled

#### Scenario: Character limit prevents excess input
- **WHEN** the user attempts to type or paste text that would exceed 280 characters
- **THEN** the input is truncated to exactly 280 characters

#### Scenario: Empty post cannot be submitted
- **WHEN** the form contains only whitespace
- **THEN** the submit button is disabled

### Requirement: New post uses optimistic insert
The system SHALL immediately add the new post to the top of the feed on submit and send the INSERT to Supabase optimistically, with rollback on failure.

#### Scenario: Post appears immediately on submit
- **WHEN** the user submits a valid post
- **THEN** the post appears at the top of the feed immediately, before the server confirms

#### Scenario: Failed insert rolls back and shows error
- **WHEN** the Supabase INSERT fails
- **THEN** the post is removed from the feed and an inline error message is displayed

### Requirement: Form clears after successful submit
The system SHALL clear the text input after a post is submitted.

#### Scenario: Input is empty after submit
- **WHEN** the user submits a post
- **THEN** the text input is cleared and the character counter resets to "0/280"

### Requirement: New post form has no media attachment UI
The system SHALL NOT include any file input, image upload, camera capture, or media attachment controls in the new post form.

#### Scenario: No media controls are present
- **WHEN** the new post form renders
- **THEN** no file `<input>`, camera button, or media attachment UI is visible
