# 004: Signals for state, login token in sessionStorage

Status: accepted, 2026-12-23

## Context
State is small and mostly per feature. The API uses a bearer token and has no refresh token.

## Decision
Keep state in signal-based stores, one per feature, without NgRx. Keep the token in `sessionStorage`.

## Consequences
Login survives a reload and ends with the tab. Any script on the page can read the token, so `innerHTML` and third-party scripts are avoided.
