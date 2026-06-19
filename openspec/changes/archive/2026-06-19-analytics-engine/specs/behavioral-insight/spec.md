## ADDED Requirements

### Requirement: One plain-language insight is displayed
The system SHALL render exactly one plain-language sentence derived from the user's behavioral data, displayed in a distinct card below the metrics.

#### Scenario: Insight renders after metrics load
- **WHEN** the analytics page finishes loading metric and chart data
- **THEN** a single insight sentence is displayed in an insight card

#### Scenario: Insight is a natural-language sentence
- **WHEN** the insight renders
- **THEN** it reads as a complete, grammatical sentence in plain English (e.g., "Your mornings are your strongest hours — most completions happen before 10am.")

### Requirement: Insight is deterministic and rule-based
The system SHALL generate the insight using a deterministic rules engine (condition-to-sentence map) from the loaded metric data, not from an external AI or API call.

#### Scenario: Same data produces the same insight
- **WHEN** the analytics page loads with a given set of metric values
- **THEN** the same insight sentence is always generated for those values across page reloads

### Requirement: Insight is never judgmental or gamified
The system SHALL phrase the insight as an observation, not a grade or judgment. It SHALL NOT use words like "good", "bad", "fail", "score", "rank", "should", or "must".

#### Scenario: Low metrics do not produce negative language
- **WHEN** completion rate is below 30% and active days are 1
- **THEN** the insight acknowledges the data neutrally without shaming or prescriptive language

### Requirement: Insight loads asynchronously and shows skeleton
The system SHALL fetch insight data through the same RPC layer and show a skeleton placeholder during loading.

#### Scenario: Insight skeleton appears during fetch
- **WHEN** the analytics page is loading insight data
- **THEN** a skeleton text placeholder is shown where the insight will appear
