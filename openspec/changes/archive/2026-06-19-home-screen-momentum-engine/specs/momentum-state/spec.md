## ADDED Requirements

### Requirement: MomentumProvider wraps the home screen
The system SHALL provide a `MomentumProvider` React Context component that wraps the home page and manages habit list state, mood state, loading state, and error state.

#### Scenario: Provider makes momentum state available to children
- **WHEN** the home page renders with `MomentumProvider` wrapping its content
- **THEN** child components can access habit data, mood data, and mutation functions via the `useMomentum` hook

### Requirement: useMomentum hook exposes typed API
The system SHALL provide a `useMomentum` custom hook returning: `habits` (array), `mood` (emoji string or null), `loading` (boolean), `error` (string or null), `completeHabit(id)` (function), `setMood(emoji)` (function), `fetchHabits()` (function).

#### Scenario: Hook returns habit data
- **WHEN** a component calls `useMomentum()` inside the `MomentumProvider`
- **THEN** it receives a typed `habits` array with each habit containing `id`, `name`, `completed`, and `status` fields

#### Scenario: Hook throws outside provider
- **WHEN** a component calls `useMomentum()` without a parent `MomentumProvider`
- **THEN** it throws a descriptive error indicating the provider is missing

### Requirement: Optimistic updates include error recovery
The system SHALL revert optimistic state changes when the corresponding Supabase call fails and set an error message accessible via `useMomentum().error`.

#### Scenario: Error is set on API failure
- **WHEN** a `completeHabit(id)` call fails because Supabase returns an error
- **THEN** `useMomentum().error` is set to a human-readable error message and the habit's `completed` field reverts to its previous value

### Requirement: Momentum state is isolated to the home screen
The system SHALL mount `MomentumProvider` only around the home route, not at the application root, so momentum state does not persist across page navigations by default.

#### Scenario: Navigating away and back resets momentum state
- **WHEN** the user navigates from `/home` to `/community` and back to `/home`
- **THEN** the momentum state is re-initialized (fetched fresh from the data source)
