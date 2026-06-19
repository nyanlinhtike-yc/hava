## ADDED Requirements

### Requirement: Four numerical metrics are displayed
The system SHALL display exactly four metric cards: Completion Rate (percentage), Active Days (count), Top Category (string), and Current Momentum (0–100 integer).

#### Scenario: All four metrics render on load
- **WHEN** the analytics page loads successfully
- **THEN** four metric cards are visible, each with a label and a value

#### Scenario: Metrics have descriptive labels
- **WHEN** each metric card renders
- **THEN** it shows a human-readable label (e.g., "Completion Rate", "Active Days", "Top Category", "Current Momentum")

### Requirement: Metrics are computed server-side via Supabase RPC
The system SHALL fetch metric values through typed RPC functions that call Supabase PostgreSQL Views or Remote Procedure Calls, not through client-side aggregation of raw habit rows.

#### Scenario: Metrics are fetched from the RPC layer
- **WHEN** the analytics page mounts
- **THEN** metric values are obtained by calling functions in the `analytics-rpc` layer, not by querying habit tables directly

### Requirement: Metrics display loading skeleton on fetch
The system SHALL show animated placeholder cards while metric data is being fetched.

#### Scenario: Skeleton cards are visible during loading
- **WHEN** the analytics page is loading metric data
- **THEN** four skeleton cards with pulse animation are displayed in place of values

### Requirement: Metrics display error state on fetch failure
The system SHALL show an error message if metric data cannot be fetched.

#### Scenario: Error message is shown on API failure
- **WHEN** the Supabase RPC call for metrics fails
- **THEN** an error message is displayed and the metric cards are not shown

### Requirement: No gamification elements in metrics
The system SHALL NOT display badges, point scores, levels, XP, ranks, or any gamified numeric labeling in the metric cards.

#### Scenario: No gamified elements are present
- **WHEN** the analytics page renders
- **THEN** no badge icons, point values, level numbers, or rank labels appear in or near the metric cards
