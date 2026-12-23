# UI rules

The main screen answers one question at arm's length: is it free? Everything
else is secondary to that.

## Direction

- Mobile first, one-handed. Primary actions sit within thumb reach and touch
  targets are at least 44px.
- Capacity is drawn as one segment per unit, filled when occupied, next to a
  text count ("1 of 3 free"). It is the product's signature element; use the
  same component everywhere. Above about 10 units, switch to a single bar.
- Calm surfaces, strong type. Colour is mostly reserved for availability, so
  status stands out. One accent colour for actions.
- Avoid the generic template look: purple gradients, glass panels, a grid of
  identical shadowed cards, emoji as icons, marketing copy inside the app.
- Light and dark themes both follow the system setting.

In the design-system slice, build one real screen (the equipment list with
sample data) and show it to the user before building the remaining components.
Changing direction is cheap at that point and expensive afterwards.

## Tokens

Define colour, type, spacing, radius and motion as CSS variables in
`styles.scss`. Components use tokens only, never raw hex or one-off sizes. Name
them by role (`--surface`, `--text-muted`, `--status-full`), not by appearance.
Self-host fonts.

## Behaviour

- Loading: skeletons shaped like the content, with no layout shift.
- Empty: say what is missing and offer the next action.
- Error: say what happened and how to recover, and keep the user's input.
- Start and finish: disable while pending, then show the server's result. Do not
  show success early, because another member may take the last unit first.
- Live updates change a row in place. Do not reorder the list under a finger.
- When the live connection drops, say so and show when data was last updated.
  Stale availability presented as live is worse than none.

## Accessibility (WCAG 2.2 AA)

- Status is never shown by colour alone; it always has a text label.
- Contrast: 4.5:1 for text, 3:1 for large text and control boundaries. Measure
  it in both themes.
- Everything works by keyboard with a visible focus ring. Dialogs trap focus and
  return it on close.
- Inputs have visible labels, and errors are linked with `aria-describedby`.
- Announce the user's own start and finish in a polite live region. Do not
  announce every other member's change.
- Honour `prefers-reduced-motion`.

## Wording

Short and plain. Buttons say what they do: "Start using", "Finish". The same
action keeps the same name throughout the app.
