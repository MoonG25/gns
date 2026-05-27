# M0 Checklist

Status snapshot for the foundation milestone defined in `design_handoff_gns/docs/02-build-order.md`.

## Acceptance Criteria

- [x] `pnpm dev` starts both apps with `apps/web` on `127.0.0.1:3000` and `apps/ops` on `127.0.0.1:3001`
- [x] Both root pages render token-backed placeholder surfaces
- [x] `data-theme="dark"` toggle works on both placeholders
- [x] `pnpm test` passes with at least one placeholder test
- [x] `pnpm build` succeeds for both apps
- [x] GitHub Actions CI workflow includes `typecheck`, `lint`, `test`, and `build`
- [x] `packages/tokens/tokens.json` remains the single source of truth and regenerates CSS + preset outputs
- [x] `apps/web` placeholder has been visually checked in desktop and responsive layout modes
- [x] `apps/ops` does not set `viewport-fit=cover`

## Follow-ups

- Add stronger Playwright viewport assertions once M1 primitives exist.
- Replace current fallback font stacks with repo-local font assets before visual QA becomes stricter.
