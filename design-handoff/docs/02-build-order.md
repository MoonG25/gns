# 02 · 빌드 순서

마일스톤은 **순차적**이다. 건너뛰지 마라. 각 마일스톤의 acceptance criteria 를 PR description 으로 옮겨 적고 하나씩 체크해라. 1 마일스톤 = 1 새 세션 권장.

---

## M0 · Foundation

**목표**: 빈 폴더에서 시작해서 두 앱이 빌드되고 토큰이 적용된 상태까지.

**참조**:
- `design/GNS Handoff.html` §6 (디자인 토큰 Export — JSON / CSS / Tailwind 3가지 포맷 다 있음)
- `design/GNS Handoff.html` §10 (반응형 시스템 — 브레이크포인트 · fluid type · safe-area)
- `design/src/gns-tokens.jsx` (토큰 정본)

**작업**:
1. pnpm + Turborepo monorepo 스캐폴드 (`apps/web`, `apps/ops`, `packages/*`).
2. Next.js 15 App Router 두 앱 (`apps/web`, `apps/ops`) 초기화.
3. TypeScript strict, ESLint, Prettier, husky, commitlint 설정.
4. `packages/tokens` 만들기 — `tokens.json` 을 source of truth 로, `tokens.css` 와 `tailwind.preset.ts` 자동 생성 (style-dictionary 또는 자체 빌드 스크립트). **브레이크포인트 sm/md/lg/xl + container + hit + safe-area + fluid display 토큰 포함**.
5. Pretendard + Space Grotesk + JetBrains Mono 폰트 로딩 (`next/font`).
6. Light/dark 테마 토글 hook (`data-theme` 속성).
7. Vitest + Playwright + MSW 셋업. **Playwright 에 mobile/tablet/desktop 3-device project 추가** (iPhone 14 · iPad Mini · Desktop 1280).
8. `apps/web` 의 viewport meta 설정: `width=device-width, initial-scale=1, viewport-fit=cover`. **`apps/ops` 는 적용 X (데스크탑 전용 유지)**.
9. CI (GitHub Actions) — typecheck, lint, test, build 4 job.

**Acceptance Criteria**:
- [ ] `pnpm dev` 로 두 앱 동시 기동 (`apps/web` :3000, `apps/ops` :3001)
- [ ] 두 앱의 루트 페이지가 디자인 토큰 적용된 빈 화면 표시 (배경색, 폰트, 격자 배경)
- [ ] `data-theme="dark"` 토글이 동작
- [ ] `pnpm test` 가 placeholder 테스트 1개라도 통과
- [ ] `pnpm build` 가 두 앱 모두 성공
- [ ] GitHub Actions CI 가 PR 에서 4 job 모두 green
- [ ] `packages/tokens` 의 `tokens.json` 만 수정하면 CSS Variables 와 Tailwind preset 이 같이 갱신됨
- [ ] **mobile (390×844) / tablet (768) / desktop (1280) viewport 에서 대시보드 placeholder 가 깨지지 않음**
- [ ] **`apps/ops` 에는 viewport meta 에 viewport-fit=cover 미적용** (데스크탑 전용)

---

## M1 · UI Primitives

**목표**: `packages/ui` 의 코어 컴포넌트 13종을 Storybook 과 함께 완성.

**참조**:
- `design/GNS Handoff.html` §7 (Props · States · A11y 명세) + §10 (신규 컴포넌트 4종 + 모바일 확장 규칙)
- `design/GNS Design System.html` (시각 정본)
- `design/src/gns-shared.jsx` (참고용 React 원본 — 복사하지 말고 패턴만)

**작업**: 다음 컴포넌트를 각각 `Component.tsx` + `Component.test.tsx` + `Component.stories.tsx` 세트로.

**기존 9종**:
1. `Button` — 4 variant × 3 size, loading/disabled, icon-only 시 aria-label 강제. 데스크탑 32/36/44 · 모바일 40/44/52 자동.
2. `Modal` — focus trap, scroll lock, Esc, backdrop click, role=dialog. `variant="auto"` (모바일=Sheet, 데스크탑=dialog) 기본.
3. `Toast` (+ `ToastProvider`) — 5 kind, aria-live, 호버 일시정지, 데스크탑 우하단 / 모바일 상단 stacking max 3.
4. `Input` (Text) — status 6종, helper, counter, prefix/suffix. 모바일 font-size 16px 강제 (iOS auto-zoom 방지).
5. `Avatar` — fallback (머리글자 + 색), presence, role (host crown).
6. `Chip` — selected, removable, role=button + aria-pressed. 가로 스크롤 컨테이너 패턴.
7. `Toggle` — role=switch, label 연결. 터치 타겟 44px.
8. `Tabs` — 키보드 화살표 이동, ARIA. `overflow="scroll"` 모드.
9. `Banner` — info/warn/critical, dismissible (localStorage 24h).

**신규 4종** (모바일 필수):
10. `Sheet` — 바텀시트. drag handle, snap points, scroll lock, swipe-down close, safe-area-bottom.
11. `Drawer` — 좌/우 슬라이드. 햄버거 + 알림 패널 베이스. swipe close.
12. `ActionSheet` — 데스크탑 호버 ⋯ 대체. role=menu, danger tone, desktop 에선 Popover.
13. `SegmentedControl` — Tabs 의 모바일 변형 (2~4 옵션). 5+ 면 scroll Tabs 자동.

**Acceptance Criteria**:
- [ ] 13 컴포넌트 모두 Storybook 에서 모든 variant 노출
- [ ] 각 컴포넌트 RTL 테스트 ≥ 3 (default + 1 variant + 1 a11y)
- [ ] 키보드만으로 Storybook 의 모든 컴포넌트 조작 가능
- [ ] axe-core (jest-axe) 가 0 violation 보고
- [ ] light/dark 토글이 모든 컴포넌트에서 깨지지 않음
- [ ] **모바일 (390×844) viewport 에서 모든 컴포넌트 동작 검증** — Storybook viewport addon
- [ ] **Modal 이 모바일에서 자동으로 Sheet 로 전환**
- [ ] **모든 인터랙티브 요소가 44×44 hit target 만족**
- [ ] `packages/ui` coverage ≥ 70%

---

## M2 · Auth + AppShell

**목표**: 가입 직후 로비까지 보이는 인증 플로우 + 공통 레이아웃 shell.

**참조**:
- `design/GNS Prototype.html` (랜딩부터 로비까지 클릭 가능)
- `design/GNS Handoff.html` §2 (auth 엔드포인트), §4 (다이어그램 2 — 인증 플로우), §10 (모바일 TopBar + Drawer)
- `design/GNS All Screens.html` 01·07 섹션

**작업**:
1. `packages/api-client` — REST client (TanStack Query 친화) + Zod 응답 검증.
2. `packages/types` 의 `User`, `Provider`, 에러 코드 enum 정의.
3. `packages/msw` — auth 엔드포인트 mock (`/auth/providers`, `/auth/callback/:provider`, `/auth/consent`, `/me`, `/me/nickname/check`).
4. 화면 구현:
   - `/` 랜딩 (Discord/Google/Steam 버튼)
   - `/auth/callback/:provider` OAuth 콜백 (2.2s loading → 분기)
   - `/auth/consent` 약관 동의 (필수 3 + 선택 1)
   - `/onboarding` 닉네임 + 관심 게임 + 알림 권한 (3 step)
   - `/auth/signin-failed` 실패
   - `/account/suspended` 정지 안내 (이의신청 링크 포함)
5. `AppShell` (NavBar · 알림 패널 · 프로필 메뉴) — `apps/web/app/(authenticated)/layout.tsx`.
   - **데스크탑**: TopBar 72px (로고 · 검색 · 필터 · 알림 · 프로필)
   - **모바일**: TopBar 56px (로고 · 알림 · ☰) + 좌측 Drawer (메뉴/프로필) + 우측 Drawer (알림 풍높이)
6. Server-side auth guard — middleware 에서 cookie 확인 후 미인증은 `/` 로 redirect.

**Acceptance Criteria**:
- [ ] 신규 사용자: 랜딩 → 가짜 OAuth → 콜백 → 동의 → 온보딩 → 로비 placeholder 까지 풀 플로우 동작 (MSW)
- [ ] 기존 사용자: 콜백 → 바로 로비
- [ ] 정지된 계정: 콜백 → `/account/suspended` (사유 + endsAt + 이의신청)
- [ ] 약관 필수 미동의 → 진행 차단 + `GNS-AUTH-0011` 에러 토스트
- [ ] 닉네임 입력: 중복/금지어/길이 6 상태가 시각적으로 다 보임
- [ ] 세션 만료 시 (mock 으로 401 응답): 인라인 모달 + 재로그인 유도
- [ ] **데스크탑 + 모바일 모두에서 풀 플로우 동작**
- [ ] **모바일에서 프로필 메뉴 (데스크탑) → 좌측 햄버거 Drawer 자동 전환**
- [ ] Playwright e2e: "신규 가입 → 로비 도착" — desktop + mobile project 각각 통과

---

## M3 · 핵심 기능 (로비 · 방 · 채팅)

**목표**: 사용자가 방을 만들고 입장하고 채팅하고 종료하는 풀 플로우.

**참조**:
- `design/GNS Prototype.html` 메인 흐름
- `design/GNS Handoff.html` §1 (Room, Message), §2 (rooms 엔드포인트), §3 (WS 전체), §4 (다이어그램 1 — 방 생애주기)
- `design/GNS All Screens.html` 02·03 섹션

**작업**:
1. **로비** (`/lobby`):
   - 게임/인원/정렬 필터 (chip)
   - 방 카드 그리드 (`GameCover` 사용, 카테고리 hue 적용)
   - 코드로 입장 (TopBar + 별도 모달)
   - 검색 (제목/호스트) + 0건 빈 상태
   - 공지 배너
   - 코치마크 3-step (첫 진입 1회)
2. **방 만들기** 모달 — 게임 검색 (158K+ → `/system/games` debounced) → 제목/인원/설명/공개 여부.
3. **방** (`/r/:id`):
   - 멤버 사이드 + 채팅 메인 + 게임 정보 사이드
   - WebSocket 연결 (`useRoomWebSocket` hook — `packages/api-client/ws.ts`)
   - 채팅 전송 (optimistic + ack)
   - 강퇴 (호스트만), 메시지 신고
   - 재연결 인디케이터 (5단계 backoff)
   - 24h 자동 종료 카운트다운
4. **방 정보 수정** 모달 (호스트만) — `gameId` 비활성, capacity 축소 시 현재 인원 이상 강제.
5. **강퇴당함** 화면 — 방장 권한으로 강퇴 후.
6. **방 종료 직후 요약** 화면 — 멤버 / 머문 시간 / 다시 만들기 버튼.

**모바일 변형 (Sheet · Drawer · ActionSheet 활용)**:
- **로비** — 데스크탑 4~5col → 모바일 1col 그리드. 필터 chip 가로 스크롤 + "더 보기" Sheet. 검색은 풀스크린 모드.
- **방 만들기** — 단일 Modal → **3-step Sheet** (게임 → 제목/인원 → 설명/공개).
- **방 화면** — 3-column → **채팅 풀스크린 + 멤버 Sheet (TopBar 멤버 수 탭) + 게임정보 Sheet (⋯ 메뉴)**.
- **메시지 액션** — 호버 ⋯ → 모바일은 ⋯ 항상 노출, 탭 시 ActionSheet (신고 · 숨기기 · 복사).
- **채팅 입력** — 모바일 키보드 처리: visualViewport API + sticky input + 메시지 영역 자동 스크롤.
- **재연결 · 카운트다운** — TopBar 안 슬림 인디케이터.

**Acceptance Criteria**:
- [ ] 방 생성 → code 발급 → 다른 mock 사용자가 코드로 입장 → 채팅 양방향 (MSW WS)
- [ ] 방장이 강퇴 → 대상이 즉시 "강퇴당함" 화면, 같은 방 재입장 차단
- [ ] 24h 카운트다운 표시 정확
- [ ] WS 끊으면 1s → 2s → 4s → 8s → 15s 백오프 재시도, 5회 실패 시 `GNS-WS-0030`
- [ ] resumeFrom 으로 누락 메시지 백필 동작
- [ ] 차단된 사용자의 방 입장 시 일반화된 메시지 (`GNS-ROOM-0021`)
- [ ] 한 사용자 동시 호스팅 2개 초과 시 `GNS-ROOM-0020` + retryAfter 카운트다운
- [ ] **모바일 방 화면 — 채팅 풀스크린 모드 + 멤버 Sheet + 게임정보 Sheet 동작**
- [ ] **모바일 로비 — 1-column 그리드 + 필터 chip 가로 스크롤 + 검색 풀스크린 모드**
- [ ] **방 만들기 — 모바일에서 3-step Sheet 로 동작** (게임 → 제목/인원 → 설명/공개)
- [ ] **채팅 입력 — 모바일 키보드 올라올 때 입력창 sticky, 메시지 영역 자동 스크롤** (visualViewport API)
- [ ] **메시지 ⋯ 버튼이 모바일에선 항상 노출 → ActionSheet 호출**
- [ ] Playwright e2e 2건: "방 만들기 → 코드 공유 → 두 번째 클라이언트로 입장 → 채팅" / "방장이 강퇴" — desktop + mobile project 각각 통과

---

## M4 · 프로필 · 신고 · 알림

**목표**: 운영 가능성을 위한 신뢰성 기능들.

**참조**:
- `design/GNS Handoff.html` §1 (Report, Sanction, SupportTicket), §2 (reports, support 엔드포인트), §4 (다이어그램 3 — 신고 처리)
- `design/GNS All Screens.html` 04·05 섹션

**작업**:
1. **프로필** (`/me/*`):
   - `/me` 프로필 카드 (수정 모달)
   - `/me/activity` 참여/호스팅 이력
   - `/me/blocks` 차단 목록
   - `/me/reports` 내 신고 상태
   - `/me/accounts` 소셜 연결/해제 + 게임 ID
   - 각 탭의 빈 상태
2. **알림 패널** (NavBar 의 종 아이콘) — 빈 / 가득 / 신고 처리 결과 카드.
3. **신고 모달** — 유저 신고 / 메시지 신고 분기, 카테고리 6, reason ≥ 10자.
4. **로그아웃 / 회원 탈퇴** 모달.
5. **공지 목록 + 상세** (`/announcements`, `/announcements/:id`) — 패치노트 포함.
6. **1:1 문의** (`/support`) — 작성 폼 + 내 문의 목록.

**Acceptance Criteria**:
- [ ] 신고 제출 → 24h 내 같은 대상 재신고 시 `GNS-REPORT-0010`
- [ ] 메시지 신고 시 해당 메시지 ID 가 페이로드에 포함되는지 확인
- [ ] 신고 처리 결과 알림이 처리 상태(접수/검토중/완료/반려)별로 시각화
- [ ] 마지막 남은 provider 해제 시도 → `GNS-AUTH-0030`
- [ ] 회원 탈퇴 플로우 풀스텝 동작 (사유 → 데이터 안내 → 재확인 → 완료)
- [ ] 호스팅 중인 방이 있는 상태로 로그아웃 시도 → 추가 경고 모달

---

## M5 · 정책 · 에러 · Ops Console

**목표**: 런칭 직전. 법적 페이지 + 모든 에러 화면 + 운영자 콘솔.

**참조**:
- `design/GNS All Screens.html` 06·08 섹션
- `design/GNS Ops Console.html` 전체
- `design/GNS Handoff.html` §8 (권한 매트릭스)

**작업 — apps/web**:
1. 정책 페이지 4종 — ToS / Privacy / Community / Youth Protection (`/legal/*`).
2. 에러 화면 — 404, 503 (점검), 429 (rate limit), 차단 입장.
3. 토스트 카탈로그 정리 (실제 사용처에 배포).
4. 이메일 인증 화면 2개 (M3 이메일 가입 도입 시).

**작업 — apps/ops**:
5. Ops 인증 — 별도 origin, scope 다른 JWT.
6. 신고 큐 (`/ops/reports`) — 필터 + 담당자.
7. 신고 상세 (`/ops/reports/:id`) — 3-column 레이아웃 + 채팅 증거 자동 분류.
8. 사용자 프로필 (운영자 시점) (`/ops/users/:id`).
9. 제재 다이얼로그 — kind 4종, 권한별 게이팅 (`GNS Handoff.html` §8 표 그대로).
10. 공지 발행 (`/ops/announcements`).
11. 점검 예약 (`/ops/maintenance`).
12. 감사 로그 (`/ops/audit`) — L3 만.
13. Dashboard — KPI 카드 + 최근 신고.

**Acceptance Criteria**:
- [ ] L1 계정으로 ban 시도 → 권한 부족 UI (액션 자체가 비활성)
- [ ] L2 가 30일 초과 정지 시도 → 2-MAN 게이트 (다른 L2+ 승인 대기)
- [ ] 점검 시작 → 모든 user app 세션이 503 점검 화면으로
- [ ] 모든 ops 액션이 감사 로그에 actor + target + before + after 로 기록
- [ ] 정책 페이지가 SEO 가능 (Next.js Static Generation)
- [ ] Playwright e2e: "L1 이 신고 처리 → 경고 발급 → 알림이 사용자 앱에 도달"

---

## M6 · (런칭 후) 실제 백엔드 연결

이건 너 혼자 결정하지 마라. M5 끝나면 사람이 백엔드 팀과 동기화하고 시작.

준비물:
- `packages/api-client` 의 base URL 환경 변수화 (M0 에서 이미 됨)
- `packages/msw` 를 dev/test 모드에서만 켜기
- Sentry release · environment 분리
- 점검 / 회귀 / 부하 테스트
