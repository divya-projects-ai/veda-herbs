# Unit Test Rules

## Objective
Define consistent unit testing rules for React frontend and Node.js backend modules.

## Tooling Standard
- Frontend: Vitest + React Testing Library
- Backend: Jest or Vitest (pick one and keep consistent)
- Coverage reports enabled in CI

## File Naming and Location
1. Co-locate unit tests with source files where possible.
2. Use naming pattern:
   - `*.test.ts`
   - `*.test.tsx`
3. Keep integration tests in a separate folder (`tests/integration`).

## What Must Be Unit Tested
1. Utility functions (`src/utils`).
2. Custom hooks (`src/hooks`).
3. Service adapters and API mappers.
4. Validation logic (forms, schema rules).
5. Backend business logic functions.

## Frontend Unit Test Rules
1. Test user-visible behavior, not implementation details.
2. Use semantic queries (`getByRole`, `getByLabelText`) first.
3. Mock network calls at service boundary.
4. Keep one clear assertion goal per test case.
5. Cover loading, success, empty, and error states.

## Backend Unit Test Rules
1. Unit tests must not hit real DB or external APIs.
2. Mock repository/data layer dependencies.
3. Test success path plus expected failure path.
4. Validate input edge cases and error messages.

## Coverage Baseline
- Statements: `>= 80%`
- Branches: `>= 70%`
- Functions: `>= 80%`
- Lines: `>= 80%`

## Test Quality Rules
1. Tests must be deterministic and isolated.
2. No sleeps/time-based flaky assertions.
3. No shared mutable global state across tests.
4. Use descriptive test names:
   - `should calculate discounted total when coupon is valid`

## CI Rules
1. Run unit tests on every PR.
2. Block merge when tests fail.
3. Block merge when coverage threshold drops below baseline.
