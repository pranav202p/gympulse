# 002: Single-page app without server-side rendering

Status: accepted, 2026-12-23

## Context
Every useful screen is behind login, so server rendering gives no search or first-load benefit. It would also need token handling on the server.

## Decision
Remove SSR, prerendering and Express. The build output is static files.

## Consequences
Any static host works, as planned with nginx. The host must return `index.html` for unknown paths and proxy `/api` and `/ws`.
