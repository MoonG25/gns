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

## Remaining Follow-ups

- [ ] Install and configure real Storybook dependencies instead of relying on story files only
- [ ] Add axe-core / `jest-axe` accessibility assertions to match the original handoff target
- [ ] Add stricter Playwright interaction coverage for Drawer, ActionSheet, and SegmentedControl
- [ ] Capture visual QA screenshots for mobile, tablet, and desktop states
- [ ] Verify all stories inside an actual Storybook viewport addon workflow
