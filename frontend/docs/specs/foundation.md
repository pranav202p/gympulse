# Foundation

As a developer, I want a current, tested project setup, so that features start
from a clean base and mistakes are caught automatically.

## Acceptance criteria
1. Lint, format check, tests and production build pass.
2. Lint rejects `any`, imports between features, `HttpClient` in components and
   mock imports outside the mock environment.
3. The production bundle contains no mock code; the check fails on a mock build.
4. The app opens without console errors.
5. CI runs the same checks on every pull request.

## Out of scope
Visual design, login, Playwright and backend changes.

## Notes
CI has no path filter. A required check that never starts would block pull
requests that only change the backend.
