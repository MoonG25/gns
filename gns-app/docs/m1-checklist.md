# M1 Checklist

Status snapshot for the primitive milestone defined in `design_handoff_gns/docs/02-build-order.md`.

## Acceptance Criteria

- [x] `Button`, `Input`, `Toggle`, `Chip`, `Tabs`, `Banner`, `Avatar` implemented in `packages/ui`
- [x] `Modal`, `Sheet`, `Drawer`, `ActionSheet`, `Toast`, `SegmentedControl` implemented in `packages/ui`
- [x] Every primitive has `Component.tsx`, `Component.test.tsx`, `Component.stories.tsx`, and `index.ts`
- [x] `pnpm test`, `pnpm lint`, `pnpm typecheck`, and `pnpm build` pass after the full primitive set
- [x] `Modal variant="auto"` resolves to `Sheet` on mobile-sized viewports
- [x] `ToastProvider` stacks at most three toasts and changes behavior by severity
- [x] `apps/web/ui` route provides a live responsive showcase for manual QA
- [x] Playwright smoke coverage now includes the showcase route and mobile/desktop overlay assertions
- [x] Playwright interaction coverage now exercises `Drawer`, `ActionSheet`, `SegmentedControl`, and toast stacking on the showcase route
- [x] Storybook is installed with a shared root config and picks up `packages/ui` stories
- [x] `jest-axe` accessibility assertions cover representative primitives
- [x] Representative Storybook screenshots are captured for mobile, tablet, and desktop states

## Remaining Follow-ups

- [ ] Verify all stories inside an actual Storybook viewport addon workflow
