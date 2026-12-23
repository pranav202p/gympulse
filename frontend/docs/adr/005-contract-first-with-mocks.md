# 005: Build to the API contract, with development mocks

Status: accepted, 2026-12-23

## Context
The backend does not yet match `backend/docs/api-contract.md` and several endpoints are missing.

## Decision
Build to the contract. `npm run start:mock` answers selected endpoints with sample data; `npm start` uses the real backend. Only the `mock` configuration includes mock code.

## Consequences
Lint blocks mock imports elsewhere, and CI checks that no mock file was an input to the production build. A feature tested only against mocks is not finished until it has run against the backend.
