# Design system

As a member standing in the gym, I want to see at a glance what is free, so that
I can choose my next machine without searching.

This slice delivers the look, the app shell and the first shared components.
Later slices only assemble them.

## Look
- Capacity is drawn as plates on a bar: one plate per unit, filled when in use.
  A loaded bar means full. The free count sits beside it in large numerals.
- Green, amber and red are used only for availability. Blue is used only for
  actions. Everything else is neutral.
- Archivo, self-hosted, one 35 kB file for all weights.
- Rows in a single list, not a grid of cards. On phones the active session is a
  bar at the bottom of the screen; on wide screens it is a side panel.

## Acceptance criteria
1. Colours, type, spacing, radius and motion are CSS variables in `styles.scss`.
   Light and dark follow the system setting.
2. Text has at least 4.5:1 contrast and control outlines at least 3:1 in both
   themes, checked by a test that reads the variables.
3. The capacity meter shows one plate per unit up to 10, and a single
   proportional bar above that. Screen readers hear "2 of 3 in use".
4. The availability label shows "1 of 3 free" or "Full", plus the status in
   words, using the status sent by the server. It is never colour alone.
5. The button has primary, secondary and pending states. While pending it cannot
   be pressed again, keeps its width and is announced as busy.
6. Loading, empty and error components exist. Loading matches the shape of the
   list; empty and error can hold an action.
7. The shell has a skip link, a header, and one main region. It has no sideways
   scrolling at 320px.
8. Everything is usable by keyboard with a visible focus ring, touch targets are
   at least 44px, and motion stops under `prefers-reduced-motion`.
9. `/gallery` shows the equipment list with sample data and every component
   state. It exists only with `npm run start:mock`, never in production.

## Edge cases
Capacity 1, 10, 11 and 50; more in use than capacity (after a capacity change);
long equipment names; an unknown status from the server; 200% zoom.

## Endpoints
None. Known difference for later: the backend also has an `OUT_OF_SERVICE`
status that the contract lacks. It is shown as "Out of service", with no plates.

## Out of scope
Form fields (built with login), dialogs (built with admin), real data, working
filters, start and finish.

## Plan
New files are under `src/app` unless stated.

1. `src/styles.scss`: variables, both themes, base styles. Test: 1, 2.
2. `shared/models/equipment.model.ts`: status type and equipment model.
3. `shared/ui/capacity-meter/`: plates and bar. Test: 3.
4. `shared/ui/availability/`: count and status in words. Test: 4.
5. `shared/ui/button/`: a component on native `button` and `a`. Test: 5.
   `features/equipment/equipment-row/`: one list line, used by the gallery now
   and by the equipment list later.
6. `shared/ui/state/`: skeleton rows, empty state, error state. Test: 6.
7. `core/layout/shell.component.ts` and `header.component.ts`. Test: 7.
8. `src/mocks/gallery/`, plus a `routes` entry in the environment files so only
   the mock configuration has it. Test: 9, by the existing bundle check.
9. Browser check at 320, 375 and 1280px, light and dark, by keyboard. Test: 8.

New dependency: `@fontsource-variable/archivo` 5.3.1 (OFL-1.1), font files only,
no JavaScript. Angular CDK is not needed yet.

Build order: steps 1 to 4 and the equipment list in the gallery first, then the
remaining components. Expected size: about 600 lines including tests.
