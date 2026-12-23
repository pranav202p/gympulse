# 001: Angular 22 with a regenerated project

Status: accepted, 2026-12-23

## Context
The project was generated with Angular 19, which is no longer supported. It held no application code.

## Decision
Use Angular 22, supported until about June 2028, and regenerate the configuration with its CLI. Tests run on Vitest, the default for new projects. File names keep the `.component.ts` and `.service.ts` suffixes from `docs/folder_structure.md`.

## Consequences
Node 24.15 or later is required. The app has no zone.js, so view state must be held in signals. OnPush is the framework default and is not written out in components.
