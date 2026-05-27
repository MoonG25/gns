# M1 Plan

Execution order follows the agreed priority sequence while keeping dependencies between primitives sane.

## Batch 0 - prep

1. Finalize `packages/ui` folder shape for component-per-folder structure.
2. Decide Storybook dependency set before first `.stories.tsx` files are wired in.
3. Add shared test helpers for RTL component rendering.

## Batch 1 - first primitives

1. `Button`
   - variants: primary, secondary, ghost, danger
   - sizes: `sm`, `md`, `lg`
   - loading, disabled, icon-only `aria-label`
   - mobile hit target sizing
2. `Input`
   - six status states
   - helper, counter, prefix/suffix slots
   - mobile `font-size: 16px`
3. `Toggle`
   - `role="switch"`
   - controlled/uncontrolled support
   - minimum 44px hit target

## Batch 2 - supporting selection/display

4. `Chip`
5. `Tabs`
6. `Banner`
7. `Avatar`

## Batch 3 - overlays and mobile-first substitutions

8. `Modal`
9. `Sheet`
10. `Drawer`
11. `ActionSheet`
12. `Toast`
13. `SegmentedControl`

## Verification rules for every component

- Add `Component.tsx`, `Component.test.tsx`, `Component.stories.tsx`, `index.ts`
- Cover default behavior, one variant, and one accessibility path in RTL
- Keep the public API typed and minimal
- Verify light/dark appearance before moving to the next primitive

## Current blocker

Storybook packages are not installed yet. Before creating real story files, we should decide whether to add the Storybook dependency set now or complete the first components and introduce Storybook in one dedicated dependency commit.
