# GNS App

GNS의 실제 구현이 들어 있는 pnpm/Turborepo 모노레포입니다. 이 문서는 제품 소개가 아니라 **개발자가 같은 방식으로 작업하고, 테스트하고, 리뷰하기 위한 협업 문서**입니다.

프로젝트 설명은 루트 [`../README.md`](../README.md), 디자인 정본은 [`../design-handoff`](../design-handoff)를 먼저 확인하세요.

## 빠른 시작

```bash
pnpm install
pnpm dev
```

개발 서버:

- User App: `http://127.0.0.1:3000`
- Ops Console: `http://127.0.0.1:3001`
- Storybook: `http://127.0.0.1:6006`

요구 런타임:

- Node.js `>=22 <23`
- pnpm `9.12.0`

## 자주 쓰는 명령어

| 명령어                 | 목적                                                  |
| ---------------------- | ----------------------------------------------------- |
| `pnpm dev`             | 토큰 빌드 후 web/ops 개발 서버 실행                   |
| `pnpm build`           | 토큰 재생성 후 전체 앱/패키지 빌드                    |
| `pnpm lint`            | Turbo 기반 lint                                       |
| `pnpm typecheck`       | 전체 TypeScript 타입 검사                             |
| `pnpm test`            | Vitest 단위/컴포넌트 테스트                           |
| `pnpm test:coverage`   | Vitest coverage                                       |
| `pnpm test:e2e`        | 실행 중인 dev server를 대상으로 Playwright 실행       |
| `pnpm test:e2e:server` | production build 후 Playwright가 서버를 띄워 e2e 실행 |
| `pnpm storybook`       | UI primitive 확인용 Storybook 실행                    |

## 모노레포 구조

```text
gns-app/
├─ apps/
│  ├─ web/                  # 사용자 앱, 반응형 대상
│  └─ ops/                  # 운영자 콘솔, 데스크톱 중심
├─ packages/
│  ├─ api-client/           # API boundary와 데모 응답 계약
│  ├─ msw/                  # mock server 구성
│  ├─ tokens/               # 디자인 토큰, Tailwind preset, CSS variables
│  ├─ types/                # 공유 도메인 타입
│  └─ ui/                   # 공용 primitive, Sheet/Drawer/ActionSheet 등
├─ docs/                    # 구현 체크리스트, QA, 디자인 정합성 기록
└─ apps/web/tests/e2e/      # Playwright smoke/responsive 계약 테스트
```

## User App 라우트

주요 데모 라우트는 다음 흐름으로 유지합니다.

| Route                                     | 역할                            |
| ----------------------------------------- | ------------------------------- |
| `/`                                       | 랜딩과 OAuth 데모 진입점        |
| `/auth/consent`                           | 약관 동의                       |
| `/auth/callback/[provider]`               | provider 결과 분기              |
| `/auth/signin-failed`                     | 로그인 실패                     |
| `/onboarding`                             | 신규 사용자 설정                |
| `/account/suspended`                      | 정지 계정 안내                  |
| `/lobby`                                  | 방 탐색, 검색, 필터, 방 만들기  |
| `/room`                                   | 채팅방                          |
| `/invite/A3K7QM`                          | 초대 수락                       |
| `/room/recap`                             | 방 종료 요약                    |
| `/profile`                                | 계정/알림/차단/신고/활동/도움말 |
| `/friends`                                | 친구/동료 확장 데모             |
| `/announcements`, `/support`, `/policy/*` | 지원/공지/정책 표면             |

## 디자인 정합성 원칙

디자인 파일은 참고용이 아니라 구현 기준입니다. 새 화면이나 상태를 만들 때는 아래 순서로 확인합니다.

1. [`../design-handoff/docs/design/GNS Handoff.html`](../design-handoff/docs/design/GNS%20Handoff.html)
2. [`../design-handoff/docs/design/GNS Responsive Gap.html`](../design-handoff/docs/design/GNS%20Responsive%20Gap.html)
3. [`docs/design-alignment-audit.md`](docs/design-alignment-audit.md)
4. 실제 브라우저 QA와 Playwright responsive 테스트

핵심 규칙:

- 데스크톱과 모바일을 같은 레이아웃으로 억지 대응하지 않습니다.
- 모바일 보조 정보는 Sheet, Drawer, ActionSheet로 분리합니다.
- 터치 가능한 요소는 44px 기준을 지킵니다.
- 토큰은 `packages/tokens`를 통해 공유하고 임의 색상/폰트 추가를 최소화합니다.
- 사용자 앱을 우선 개발하며, 운영자 콘솔은 별도 우선순위로 다룹니다.

## 테스트 기준

작업 종류별 최소 검증 기준입니다.

| 작업                  | 최소 검증                                                           |
| --------------------- | ------------------------------------------------------------------- |
| 타입/계약 변경        | `pnpm typecheck`                                                    |
| UI/라우트 변경        | `pnpm --filter @gns/web lint` + 관련 Playwright                     |
| 공용 패키지 변경      | `pnpm lint` + `pnpm typecheck`                                      |
| 디자인 정합성 변경    | 브라우저 확인 + `docs/design-alignment-audit.md` 갱신               |
| 주요 사용자 흐름 변경 | `pnpm exec playwright test -g "room creation\|horizontal overflow"` |

Playwright는 `mobile`, `tablet`, `desktop` 프로젝트를 사용합니다. 기본 `pnpm test:e2e`는 이미 개발 서버가 떠 있다고 가정합니다.

## 작업 흐름

1. 변경 전 `git status --short --branch`로 기존 변경을 확인합니다.
2. 사용자 변경과 내 변경을 섞지 않습니다.
3. 구현 후 포맷, 타입, 린트, 관련 e2e를 돌립니다.
4. 디자인 영향이 있으면 `docs/design-alignment-audit.md`에 점수와 남은 갭을 기록합니다.
5. 관련 파일만 stage 합니다.
6. Conventional Commit 스타일로 커밋합니다.

커밋 예시:

```bash
git commit -m "fix(web): tighten mobile lobby search filters"
```

## 데모 인증 정책

현재 데모는 API 서버 없이도 전체 페이지 탐색이 가능해야 합니다.

- 세션은 쿠키 기반 데모 상태로 처리합니다.
- OAuth provider 결과는 demo outcome contract로 분기합니다.
- 신규 사용자, 기존 사용자, 실패, 정지 상태를 모두 라우트에서 재현합니다.
- 실제 API 연동 시에도 화면 계약과 e2e 흐름은 유지합니다.

## 문서 업데이트 위치

- 구현 진행률: [`docs/design-alignment-audit.md`](docs/design-alignment-audit.md)
- M0/M1 체크리스트: [`docs/m0-checklist.md`](docs/m0-checklist.md), [`docs/m1-checklist.md`](docs/m1-checklist.md)
- QA 산출물: [`docs/qa`](docs/qa)
- 디자인 원본: [`../design-handoff`](../design-handoff)
