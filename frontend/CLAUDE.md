# GymPulse frontend

Angular 22 app showing gym members which equipment is free. Use the
`gympulse-frontend` skill for feature work. Decisions are in `docs/adr`, feature
specs in `docs/specs`, the API contract in `../backend/docs/api-contract.md`.

## Commands (Node 24.15 or later)
- `npm start`: against the backend on localhost:8080
- `npm run start:mock`: with sample data, no backend needed for mocked endpoints
- `npm run lint`, `npm run format`, `npm test -- --watch=false`, `npm run build`
- `npm run test:tools`: tests for the custom lint rule
- `npm run check:no-mocks`: after a production build

## Architecture
- `core/`: singletons (auth, interceptors, layout). `shared/`: reusable UI and
  models, no business logic. `features/<name>/`: lazy-loaded, never imports
  another feature.
- Only `*.service.ts` files and `core/` use `HttpClient`.
- Signals hold view state. There is no zone.js, so plain fields do not update
  the view.

## UI
- Colours, sizes and spacing come from the variables in `src/styles.scss`.
- Reuse `shared/ui`. With `npm run start:mock`, `/gallery` shows every component.
- Status colours are for availability only. Status always has text as well.

## Rules
- Reactive forms only. No `any`.
- No new dependency without the user's approval.
- No secrets in this folder: the bundle is public.
- Do not disable a lint rule or skip a test to get a pass.

## Done means
Lint, format check, tests and build pass, new logic has tests, and the UI works
by keyboard.
