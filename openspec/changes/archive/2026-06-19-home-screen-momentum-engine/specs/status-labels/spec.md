## ADDED Requirements

### Requirement: Status labels use only three string literals
The system SHALL render per-habit status labels using exactly three enumerated values: `"just starting"`, `"building"`, and `"on track"`.

#### Scenario: Status label renders for each habit
- **WHEN** the habit list is displayed
- **THEN** each habit row shows a status label containing exactly one of: "just starting", "building", or "on track"

#### Scenario: TypeScript enforces valid status values
- **WHEN** a developer attempts to pass an invalid status string to the StatusLabel component
- **THEN** TypeScript reports a compile-time type error

### Requirement: Status is derived from habit data, not user input
The system SHALL compute each habit's status label from its completion history and momentum data, not from a user-selected dropdown or form control.

#### Scenario: Status changes based on habit completion patterns
- **WHEN** a habit transitions from infrequent to regular completion
- **THEN** its status label transitions from "just starting" to "building" without user intervention

### Requirement: Status labels are visually distinct
The system SHALL apply distinct Tailwind styling to each status variant so they are visually distinguishable at a glance.

#### Scenario: Status variants have different visual treatments
- **WHEN** three habits with different statuses ("just starting", "building", "on track") are displayed
- **THEN** each label has a unique visual treatment (color, opacity, or weight) that differentiates it from the others
