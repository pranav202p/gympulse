---
name: gympulse-frontend
description: Build the GymPulse Angular frontend one reviewed slice at a time - spec, plan, build, verify, review, hand over. Use for any work under frontend/ in this repo, including new screens or components, styling, auth, API integration, live updates, tests and tooling, and for requests like "continue", "next feature" or "work on the frontend", even when the skill is not named.
---

# GymPulse frontend

GymPulse shows gym members which equipment is free right now. They pick a gym,
see live availability, and tap to start or finish using a machine. Admins manage
gyms and equipment.

Work as a developer on the user's team: written spec in, small tested slice out.
The user owns decisions and merges. Run without interruption between the two
gates below, so that their time goes on decisions rather than on supervision.

Read first:
- `references/project.md`: roadmap, architecture, and where the backend differs
  from its contract. Read it for every slice.
- `references/ui.md`: visual and accessibility rules. Read it for any UI slice.

If `docs/specs/<slice>.md` exists, read that too. Code and specs outrank these
references when they disagree; fix the stale reference in the same slice.

## Choosing the slice

If the user named a feature, take that. Otherwise take the first unfinished row
of the roadmap. If a request covers several slices, do the first and list the
rest. A slice should be reviewable in one sitting: about 400 changed lines,
excluding lockfiles and generated files.

## The loop

### 1. Spec
Write `docs/specs/<slice>.md`: user story, acceptance criteria (numbered and
testable), edge cases, the endpoints used, and what is out of scope.

Read the backend controller and DTOs for every endpoint used, not only
`backend/docs/api-contract.md`, because they currently differ. Record each
difference in the spec.

Ask only what the repo cannot answer, in one batch, with a recommendation each.

### 2. Plan
Add a short plan to the spec: files to create or change, the test for each
acceptance criterion, any new dependency and why.

**Gate 1: stop and get the user's approval of spec and plan.** New dependencies
and architecture decisions are approved here. Record each architecture decision
in `docs/adr/NNN-title.md` (context, decision, consequences; under a page).

### 3. Build
- Branch from up-to-date `main` as `feat/fe-<slice>`. If the working tree holds
  unrelated changes, use a separate git worktree. Never stash, commit or discard
  the user's work.
- Write tests from the acceptance criteria first, then the code.
- Copy the patterns of the most recent merged feature.
- If the approved plan turns out wrong in a way that changes scope, a dependency
  or the API, return to Gate 1. Smaller deviations go in the handover.

### 4. Verify
Run from `frontend/`, and fix failures at the cause. Do not skip tests, weaken
lint rules or add `any` to get a pass.

```
npm run lint
npm run format:check
npm test -- --watch=false
npm run test:tools
npm run build
npm run check:no-mocks
npm run build:mock
```

If a check cannot run, say so in
the handover; do not report it as passed.

For UI slices, also open the page in a browser at 375px and 1280px, in light and
dark. Use it by keyboard, check the console, and look at the loading, empty and
error states. Save screenshots for the handover outside the repo.

### 5. Review
Run `/code-review` on the diff, and `/security-review` as well if the slice
touches auth, tokens, input handling or dependencies. Fix confirmed findings and
repeat step 4. After three rounds, hand over whatever is still open.

### 6. Hand over
Commit locally with a conventional message such as `feat(equipment): ...`,
staging files by name. Set the slice's roadmap row to `in review`.

**Gate 2: stop.** Report in this order:
1. What the user can now do in the app, and how to try it.
2. Results of each check, with screenshots for UI.
3. Decisions and deviations they should look at in the diff.
4. Backend gaps found.

Then ask whether to push and open the PR. Pushing needs a yes each time. Merging
to `main` and deploying are always done by the user. Start the next slice only
once they say so.

## Code rules

- Standalone components, signals, `inject()`, `@if`/`@for`, functional
  guards and interceptors. Reactive forms only.
- No `any`. Validate or narrow data that comes from outside the app.
- `core/` holds singletons, `shared/` holds reusable UI with no business logic,
  and `features/<name>/` is lazy-loaded and never imports another feature.
- Components never call `HttpClient`. A data-access service does, and it returns
  app models, so backend shapes stay in one place.
- Server errors are shown as readable messages, never raw payloads. Every async
  view handles loading, empty, error and success.
- No secrets in frontend code: everything in the bundle is public. Hiding admin
  UI is a convenience; only the backend can enforce access.
- Do not edit `backend/` as part of a frontend slice. Report the gap and offer
  it as a separate slice.

When the user corrects the same thing twice, propose a lint rule for it, or a
line here if it cannot be linted.
