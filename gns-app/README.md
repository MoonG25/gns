# GNS App

Implementation workspace for the GNS project based on the `design_handoff_gns` handoff bundle.

## Status

- `M0` foundation complete
- Source of truth: `../design_handoff_gns/CLAUDE.md`
- Build order: `../design_handoff_gns/docs/02-build-order.md`

## Commands

- `pnpm dev` - run `apps/web` on `127.0.0.1:3000` and `apps/ops` on `127.0.0.1:3001`
- `pnpm test` - run Vitest
- `pnpm lint` - run Turbo lint tasks
- `pnpm typecheck` - run Turbo typecheck tasks
- `pnpm build` - regenerate tokens and build all packages/apps
- `pnpm test:e2e:server` - run Playwright with an auto-started dev server

## Notes

- The default `pnpm test:e2e` expects the dev server to already be running.
- `apps/web` is responsive for mobile, tablet, and desktop.
- `apps/ops` remains desktop-only.
