## ADDED Requirements

### Requirement: Weekly bar chart renders seven days
The system SHALL display a bar chart with seven bars representing the current week (Monday through Sunday), where each bar height corresponds to the number of habit completions on that day.

#### Scenario: Seven bars are rendered
- **WHEN** the analytics page loads with weekly data
- **THEN** seven vertical bars are displayed with day labels (Mon, Tue, Wed, Thu, Fri, Sat, Sun)

#### Scenario: Bar height reflects completion count
- **WHEN** Monday has 3 completions and Tuesday has 1 completion
- **THEN** the Monday bar is taller than the Tuesday bar in correct proportion

### Requirement: Chart is built with hand-authored SVG only
The system SHALL render the bar chart using inline SVG elements (`<svg>`, `<rect>`, `<text>`, `<line>`) with no third-party charting library dependency.

#### Scenario: No charting library is imported
- **WHEN** the chart component file is inspected
- **THEN** no imports from Recharts, Chart.js, Nivo, Victory, or any other charting library are present

### Requirement: Chart uses the project color palette
The system SHALL use the gold `accent-action` color for bar fills and a subtle gray for the baseline, drawn from the project's CSS custom properties.

#### Scenario: Bars are gold-colored
- **WHEN** a bar is rendered
- **THEN** its fill color is sourced from `var(--accent-action)`

### Requirement: Chart is accessible
The system SHALL include `<title>` and `<desc>` elements in the SVG and provide text alternatives for the chart data.

#### Scenario: Screen reader can interpret the chart
- **WHEN** a screen reader encounters the chart
- **THEN** it can access a title and description of the weekly data via SVG accessibility elements
