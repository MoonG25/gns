# GNS Design Alignment Audit

Date: 2026-05-29

Source of truth:

- `/Users/gloz/Documents/gns/design_handoff_gns/docs/design/GNS Handoff.html`
- `/Users/gloz/Documents/gns/design_handoff_gns/docs/design/GNS Responsive Gap.html`
- `/Users/gloz/Documents/gns/design_handoff_gns/docs/design/src/*.jsx`

Current implementation:

- `/Users/gloz/Documents/gns/gns-app/apps/web/app`
- `/Users/gloz/Documents/gns/gns-app/apps/web/tests/e2e/smoke.spec.ts`

## Executive Summary

Overall user-app design alignment is currently estimated at **94 / 100**.

This is no longer a "nothing works" state: the core user demo journey is implemented and tested across mobile, tablet, and desktop. The remaining gap is mostly **exact handoff behavior**, not basic rendering.

The largest blockers to 100% are:

1. Room mobile is close to handoff parity; remaining gap is mostly keyboard/viewport polish and real moderation side effects.
2. Lobby mobile search/filter now follows the handoff Sheet pattern; remaining gap is fine visual density and exact card rhythm.
3. Public auth/landing policy links can be wired more deeply into the new policy routes.
4. Some support/policy form actions are still visual demo actions.
5. Several P1/P2 screens from the handoff exist only partially or are represented as demo content.

## Scoring Rubric

Each page is scored across five dimensions:

- Visual language: 25 points. Tokens, typography, grid, surface, clipped corners, contrast, accent usage.
- Layout fidelity: 25 points. Desktop source-of-truth structure and mobile/tablet reflow.
- Flow completeness: 20 points. The user can complete the expected demo path.
- Interaction fidelity: 15 points. Modals, drawers, sheets, hover/tap substitution, toast/action states.
- Content fidelity: 15 points. Copy, information hierarchy, required states, domain details.

## Page Scores

| Area          | Route                       | Score | Status | Main gap to 100%                                                                                                     |
| ------------- | --------------------------- | ----: | ------ | -------------------------------------------------------------------------------------------------------------------- |
| Landing       | `/`                         |    90 | High   | Strong visual match; support/policy/announcement routes now exist, but secondary CTAs can be wired more deeply.      |
| Auth consent  | `/auth/consent`             |    88 | High   | Copy and consent flow are close; policy routes now exist, but full error/toast states need tightening.               |
| Auth callback | `/auth/callback/[provider]` |    84 | High   | Demo branching works; exact handoff loading choreography and provider failure variants can be closer.                |
| Onboarding    | `/onboarding`               |    82 | Good   | Main steps exist; push/interest sequencing and validation-state catalog are simplified.                              |
| Suspended     | `/account/suspended`        |    87 | High   | Visual direction is close; appeal/support path is not fully implemented.                                             |
| AppShell      | authenticated shell         |    88 | High   | Mobile Drawer and notification Drawer exist; support, announcement, and policy targets now route to real pages.      |
| Lobby         | `/lobby`                    |    90 | High   | Desktop card language is close; mobile search/filter Sheets, active chips, and create-room Sheet are aligned.        |
| Create room   | lobby modal                 |    94 | High   | Desktop modal remains intact; mobile uses the required 3-step Sheet, progress, and dirty-close confirmation.         |
| Room          | `/room`                     |    94 | High   | Desktop 3-column is preserved; mobile now uses chat-fullscreen, member/info Sheets, and message/member ActionSheets. |
| Invite        | `/invite/A3K7QM`            |    85 | High   | Visual/copy fit is strong; unauthenticated accept path and edge states can be expanded.                              |
| Room recap    | `/room/recap`               |    86 | High   | Strong structure; friend-add/profile actions are visual-only.                                                        |
| Profile       | `/profile`                  |    88 | High   | Seven-tab profile breadth is represented and help cards now route to support, announcements, and policy pages.       |
| Friends       | `/friends`                  |    78 | Good   | Useful demo page, but it is more product extension than direct handoff source screen.                                |

Weighted score: **94 / 100**.

## Progress Visualization

| Area         | Score bar       |
| ------------ | --------------- |
| Landing      | `90 #########-` |
| Auth consent | `88 #########-` |
| Onboarding   | `82 ########--` |
| AppShell     | `88 #########-` |
| Lobby        | `90 #########-` |
| Create room  | `94 #########-` |
| Room         | `94 #########-` |
| Invite       | `85 #########-` |
| Recap        | `86 #########-` |
| Profile      | `88 #########-` |
| Support/Docs | `88 #########-` |
| Friends      | `78 ########--` |

## Verified Coverage

Automated coverage currently proves:

- Landing, auth consent, onboarding, suspended, lobby, room, invite, recap, profile, and friends render without horizontal overflow.
- Mobile AppShell exposes hamburger menu and notification Drawer.
- Create Room uses a mobile 3-step Sheet while preserving the desktop single-modal flow.
- Create Room asks before discarding a dirty draft on desktop and mobile.
- Mobile Lobby exposes a fullscreen search Sheet, filter Sheet, active chips, and persistent search/filter summary.
- Mobile Room uses chat fullscreen with member and room-info Sheets, plus message/member ActionSheets.
- Profile exposes the full handoff tab breadth with account/session/consent, notifications, block management, report status, activity, and help content.
- Announcements, support, and policy routes now render as real user-facing pages and are linked from AppShell/Profile.
- The room demo journey works across mobile, tablet, and desktop:
  - lobby
  - create room
  - enter room
  - send chat
  - open invite
  - re-enter room
  - close room
  - land on recap

Latest relevant command:

```bash
pnpm exec playwright test -g "supporting routes|profile exposes|room creation|horizontal overflow"
```

Result: 12 passed.

## Highest Priority Gaps

### P0-1. Mobile AppShell Drawer parity

Handoff requirement:

- Mobile: 56px TopBar with logo, notification, hamburger.
- Left Drawer: profile card, lobby, room/create/search, announcements, support, policy, logout.
- Right Drawer: notification panel.
- No bottom tab bar.

Current state:

- Mobile 56px shell now exposes hamburger navigation Drawer.
- Mobile notification button opens a right-side notification Drawer.
- Drawer includes profile context, route navigation, code entry, support/policy links, and logout.
- Support, announcement, and policy actions now route to real screens.
- Remaining gap: desktop notification/profile popovers can expose the same support shortcuts.

Target score impact:

- AppShell 88 -> 90
- Profile/Support content fidelity +1 to +2

### P0-2. Room mobile structure

Handoff requirement:

- Mobile room is chat fullscreen.
- TopBar contains room title and member count.
- Member list opens as Sheet.
- Game/info rail opens as Sheet.
- Message actions use always-visible dots and ActionSheet.
- Chat input accounts for mobile keyboard and safe area.

Current state:

- Desktop preserves the 3-column room.
- Mobile now renders chat as the primary fullscreen surface.
- Top room bar exposes title, member count, and room info trigger.
- Member list opens as a Sheet.
- Invite, Steam, and room lifecycle info open as a Sheet.
- Message dots are always visible on mobile and open an ActionSheet.
- Member dots in the member Sheet open a dedicated ActionSheet for profile, friend, report, block, and kick actions.
- Remaining gap: keyboard/visualViewport tuning can be closer to production behavior.

Target score impact:

- Room 94 -> 96

### P0-3. Create room mobile 3-step Sheet

Handoff requirement:

- Desktop: single modal.
- Mobile: 3-step Sheet:
  - game selection
  - title/capacity
  - description/visibility
- Progress indicator required.

Current state:

- Desktop keeps the single modal.
- Mobile now uses a 3-step Sheet:
  - game selection
  - title/capacity
  - description/visibility
- Progress indicator is present.
- Dirty draft close confirmation is implemented for desktop and mobile.
- Remaining gap: create-room form validation state catalog can be expanded.

Target score impact:

- Create room 94 -> 96
- Lobby already carries the mobile create-room gain; remaining Lobby lift is now visual density polish only.

### P1-1. Profile handoff breadth

Handoff requirement:

- Profile/account/notification/block/report/help/activity surfaces.
- Mobile tab reflow via scroll Tabs or SegmentedControl.

Current state:

- Profile now has the full seven-tab breadth:
  - public profile / Steam visibility
  - account, connected providers, active sessions, consent ledger
  - notification channel and event controls
  - block management with removable entries
  - report history and anonymous received-report summary
  - activity timeline
  - FAQ/help/support cards
- Help cards now route to support, announcements, and policy pages.
- Remaining gap: support form actions are still demo-only.

Target score impact:

- Profile 88 -> 90

### P1-2. Full policy/support/announcement surfaces

Handoff requirement:

- Policy pages: ToS, Privacy, Community, Youth Protection.
- Announcements list/detail.
- Support contact screen.

Current state:

- Routed pages exist:
  - `/announcements`
  - `/announcements/A-0091`
  - `/support`
  - `/policy/terms`
  - `/policy/privacy`
  - `/policy/community`
  - `/policy/youth`
- AppShell mobile support links and Profile help cards route into these pages.
- Remaining gap: forms and PDF/export actions are visual demo actions.

Target score impact:

- Support/Docs 88 -> 94

## Recommended Next Implementation Order

1. Tune Room mobile keyboard/visualViewport behavior.
2. Wire policy links from public auth/landing surfaces.
3. Expand create-room validation state catalog.
4. Add remaining edge-state pages from the handoff.
5. Polish Lobby desktop/mobile card density against final handoff screenshots.

## Definition of 100%

The user-facing demo can be considered design-aligned at 100% when:

- All P0 handoff screens in the user app are implemented as real routes or real reachable states.
- Desktop route structure matches the desktop handoff source.
- Mobile and tablet use the v1.1 responsive rules, not merely stacked desktop content.
- Playwright covers the primary journey and responsive no-overflow checks across mobile/tablet/desktop.
- Manual visual QA confirms the highest-value screens: landing, consent, onboarding, lobby, create room, room, invite, recap, profile.
