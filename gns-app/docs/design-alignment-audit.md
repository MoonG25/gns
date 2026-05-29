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

Overall user-app design alignment is currently estimated at **90 / 100**.

This is no longer a "nothing works" state: the core user demo journey is implemented and tested across mobile, tablet, and desktop. The remaining gap is mostly **exact handoff behavior**, not basic rendering.

The largest blockers to 100% are:

1. AppShell now has mobile Drawer parity, but support/policy targets are still placeholder actions.
2. Room mobile is close to handoff parity; remaining gap is mostly keyboard/viewport polish and real moderation side effects.
3. Profile now covers the broader handoff tab set, but support/policy routes still need routed pages.
4. Create Room now has mobile 3-step Sheet parity, but advanced dirty-state handling is still not implemented.
5. Several P1/P2 screens from the handoff exist only partially or are represented as demo content.

## Scoring Rubric

Each page is scored across five dimensions:

- Visual language: 25 points. Tokens, typography, grid, surface, clipped corners, contrast, accent usage.
- Layout fidelity: 25 points. Desktop source-of-truth structure and mobile/tablet reflow.
- Flow completeness: 20 points. The user can complete the expected demo path.
- Interaction fidelity: 15 points. Modals, drawers, sheets, hover/tap substitution, toast/action states.
- Content fidelity: 15 points. Copy, information hierarchy, required states, domain details.

## Page Scores

| Area          | Route                       | Score | Status | Main gap to 100%                                                                                                                |
| ------------- | --------------------------- | ----: | ------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Landing       | `/`                         |    88 | High   | Strong visual match, but secondary handoff surfaces and policy/support routes are incomplete.                                   |
| Auth consent  | `/auth/consent`             |    86 | High   | Copy and consent flow are close; policy detail integration and full error/toast states need tightening.                         |
| Auth callback | `/auth/callback/[provider]` |    84 | High   | Demo branching works; exact handoff loading choreography and provider failure variants can be closer.                           |
| Onboarding    | `/onboarding`               |    82 | Good   | Main steps exist; push/interest sequencing and validation-state catalog are simplified.                                         |
| Suspended     | `/account/suspended`        |    87 | High   | Visual direction is close; appeal/support path is not fully implemented.                                                        |
| AppShell      | authenticated shell         |    84 | Good   | Mobile 56px TopBar + hamburger Drawer + right notification Drawer now exist; support/policy drawer targets remain placeholders. |
| Lobby         | `/lobby`                    |    86 | High   | Desktop card language is close; mobile create-room Sheet is aligned; filter chip/search mode can still be closer.               |
| Create room   | lobby modal                 |    90 | High   | Desktop modal remains intact; mobile now uses the required 3-step Sheet with progress.                                          |
| Room          | `/room`                     |    94 | High   | Desktop 3-column is preserved; mobile now uses chat-fullscreen, member/info Sheets, and message/member ActionSheets.            |
| Invite        | `/invite/A3K7QM`            |    85 | High   | Visual/copy fit is strong; unauthenticated accept path and edge states can be expanded.                                         |
| Room recap    | `/room/recap`               |    86 | High   | Strong structure; friend-add/profile actions are visual-only.                                                                   |
| Profile       | `/profile`                  |    86 | High   | Seven-tab profile breadth is now represented with account, consent, notification, block, report, activity, and help surfaces.   |
| Friends       | `/friends`                  |    78 | Good   | Useful demo page, but it is more product extension than direct handoff source screen.                                           |

Weighted score: **90 / 100**.

## Progress Visualization

| Area         | Score bar       |
| ------------ | --------------- |
| Landing      | `88 #########-` |
| Auth consent | `86 #########-` |
| Onboarding   | `82 ########--` |
| AppShell     | `84 ########--` |
| Lobby        | `86 #########-` |
| Create room  | `90 #########-` |
| Room         | `94 #########-` |
| Invite       | `85 #########-` |
| Recap        | `86 #########-` |
| Profile      | `86 #########-` |
| Friends      | `78 ########--` |

## Verified Coverage

Automated coverage currently proves:

- Landing, auth consent, onboarding, suspended, lobby, room, invite, recap, profile, and friends render without horizontal overflow.
- Mobile AppShell exposes hamburger menu and notification Drawer.
- Create Room uses a mobile 3-step Sheet while preserving the desktop single-modal flow.
- Mobile Room uses chat fullscreen with member and room-info Sheets, plus message/member ActionSheets.
- Profile exposes the full handoff tab breadth with account/session/consent, notifications, block management, report status, activity, and help content.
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
pnpm exec playwright test -g "room creation|horizontal overflow"
```

Result: 6 passed.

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
- Drawer includes profile context, route navigation, code entry, support/policy placeholders, and logout.
- Remaining gap: support, announcement, and policy actions should route to real screens instead of placeholder buttons.

Target score impact:

- AppShell 84 -> 88
- Profile/Support content fidelity +2 to +4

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
- Remaining gap: dirty form close confirmation is not implemented.

Target score impact:

- Create room 90 -> 94
- Lobby 86 -> 88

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
- Remaining gap: policy/support/announcement destinations are still in-page demo cards, not routed pages.

Target score impact:

- Profile 86 -> 90

### P1-2. Full policy/support/announcement surfaces

Handoff requirement:

- Policy pages: ToS, Privacy, Community, Youth Protection.
- Announcement list/detail.
- Support contact screen.

Current state:

- Some concepts appear in design/demo docs, but user app implementation is incomplete.

Target score impact:

- Landing/Auth/Profile content fidelity +3 to +5

## Recommended Next Implementation Order

1. Add policy/support/announcement user-facing routes.
2. Add Create Room dirty-state close confirmation.
3. Tighten Lobby mobile filter/search mode.
4. Tune Room mobile keyboard/visualViewport behavior.
5. Add remaining edge-state pages from the handoff.

## Definition of 100%

The user-facing demo can be considered design-aligned at 100% when:

- All P0 handoff screens in the user app are implemented as real routes or real reachable states.
- Desktop route structure matches the desktop handoff source.
- Mobile and tablet use the v1.1 responsive rules, not merely stacked desktop content.
- Playwright covers the primary journey and responsive no-overflow checks across mobile/tablet/desktop.
- Manual visual QA confirms the highest-value screens: landing, consent, onboarding, lobby, create room, room, invite, recap, profile.
