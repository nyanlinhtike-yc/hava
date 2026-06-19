## ADDED Requirements

### Requirement: Typed RPC functions mirror Supabase PostgreSQL signatures
The system SHALL define typed async functions in a dedicated RPC module (`src/lib/analytics-rpc.ts`) whose signatures match the planned Supabase PostgreSQL RPC functions for metrics, weekly chart data, and insights.

#### Scenario: RPC module exports typed functions
- **WHEN** the `analytics-rpc.ts` module is imported
- **THEN** it exports `rpcGetMetrics`, `rpcGetWeeklyChart`, and `rpcGetInsight` with typed parameters and return types

### Requirement: RPC functions return mock data when Supabase is unavailable
The system SHALL provide mock implementations of each RPC function that return realistic sample data with simulated network latency, matching the same type signatures.

#### Scenario: Mock data is returned during development
- **WHEN** a component calls `rpcGetMetrics('user-001')`
- **THEN** four metric values are returned after a short simulated delay with the correct types

### Requirement: RPC layer is swap-ready for real Supabase calls
The system SHALL structure each RPC function body so that replacing the mock implementation with a `supabase.rpc(...)` call requires changing only the function body, not the signature or call sites.

#### Scenario: Swap to real Supabase requires only function body changes
- **WHEN** a developer replaces the mock body of `rpcGetMetrics` with `return await supabase.rpc('get_metrics', { user_id: userId })`
- **THEN** no changes are required in any component or hook that calls `rpcGetMetrics`
