# M2 Plan

Focus: auth route skeleton plus the first responsive authenticated shell.

## Scope in this batch

1. Marketing landing becomes the entry point for demo auth scenarios.
2. Auth route skeletons exist for:
   - `/auth/callback/:provider`
   - `/auth/consent`
   - `/onboarding`
   - `/auth/signin-failed`
   - `/account/suspended`
3. Authenticated routes start under a dedicated shell:
   - `/lobby`
   - `/friends`
   - `/profile`
4. Shell supports:
   - desktop 72px top bar
   - mobile 56px top bar
   - left navigation drawer on mobile
   - right notifications drawer on mobile
   - desktop notification / profile affordances

## Deferred to the next batch

- real middleware cookie guard
- MSW auth endpoints and branching data
- callback API integration
- real nickname validation states and onboarding persistence
- desktop notifications popover parity with the handoff spec
- Playwright auth-flow e2e for new and existing users
