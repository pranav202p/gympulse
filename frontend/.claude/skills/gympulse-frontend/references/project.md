# Project facts

Checked against the code on 2026-12-23. Recheck anything a slice depends on.

## Users

- Member: on a phone, in the gym, between sets. Wants "is it free?" in seconds.
- Admin: usually at a desk. Maintains gyms, equipment and capacity.

## Stack

Angular 22, SCSS, strict TypeScript, Vitest, no zone.js. Spring Boot backend on
`http://localhost:8080`, base path `/api/v1`. The remote is a GitHub repository.
The intended folder layout is in `frontend/docs/folder_structure.md`.

Each slice adds the folders it needs under `src/app`. `npm run start:mock` serves
every shared component at `/gallery`; add new ones there.

## Roadmap

Status: `todo`, `in review`, `done`.

| # | Slice | Contains | Status |
|---|---|---|---|
| 0 | foundation | Angular 22, lint, CI, dev proxy, mocks, `CLAUDE.md` | done |
| 1 | design-system | Tokens, themes, app shell, button, capacity meter, availability, equipment row, empty/error/loading states | in review |
| 2 | auth | Login, register, form fields, token handling, interceptors, guards | todo |
| 3 | gyms | Gym list and selection | todo |
| 4 | equipment-list | Availability per gym from the existing equipment row, filter by type and status | todo |
| 5 | sessions | Start, finish, elapsed time, restore after reload | todo |
| 6 | realtime | STOMP updates, reconnect and refetch | todo |
| 7 | admin | Gym and equipment management, role guard | todo |
| 8 | e2e | Playwright: sign in, pick a gym, start, finish | todo |

Out of scope for the MVP: notifications, history, refresh tokens, waitlist,
analytics (contract section 11).

## Decisions

Settled in `docs/adr`: Angular 22, no SSR, own UI components, signals with the
token in `sessionStorage`, contract first with development mocks.

## Backend versus contract

`backend/docs/api-contract.md` is the target. The code currently differs:

| Area | Contract | Code today | Effect on the frontend |
|---|---|---|---|
| Success body | Plain resource | `{ success, message, data }` | Unwrap in the data-access layer |
| Errors | Problem JSON with `code` | `{ success: false, message, data: null }`, for two exceptions only | No codes to branch on |
| Ids | UUID strings | Numeric for users and gyms, UUID for equipment | Treat ids as opaque strings |
| Register | Returns token and user | Requires `phoneno`; token is null | Log in after registering |
| Login | `accessToken`, `expiresIn`, `user.role` | `token`, name, email, id; no role | Admin UI cannot be decided |
| Roles | MEMBER, ADMIN | `Role` enum is empty | Blocks the admin slice |
| Access rules | Token required, admin writes | `/api/v1/**` is `permitAll` | Anyone can add or delete gyms |
| Gym response | Includes `id` | No `id`; address, city, state, postal code, phone, email | Blocks opening a gym's equipment |
| Edit gym | `PUT /gyms/{id}` | `PUT /gyms` without an id; saves a new row | Editing creates duplicates |
| Equipment list | `GET /gyms/{id}/equipment` | `GET /equipment`, always empty | Blocks slice 4 without a mock |
| Equipment by id, delete | Work by UUID | Take a `Long`; return null and do nothing | Not usable |
| Equipment update | `PUT /equipment/{id}` | Missing | Blocks editing |
| Equipment type | Includes `OTHER` | `FUNCTIONAL` instead | Unknown types show as "Other"; agree one list |
| Equipment status | LIMITED from half full | LIMITED from the first user; adds `OUT_OF_SERVICE` | Show the server's value; never compute it |
| Occupied count | Computed from sessions | Sent by the client on create | Agree before the admin form |
| `/users/me/session`, start, finish | Defined | Missing | Blocks slice 5 without a mock |
| WebSocket `/ws` | Defined | Missing | Blocks slice 6 without a mock |
| CORS | Configured | Missing | Use the dev proxy |

Login failures and expired tokens have no dedicated handling in the security
chain, so check the real status codes before relying on a 401.

Part of the equipment code was uncommitted work on `equipment-service` when this
was written, so expect those rows to change first.
