# 01 · 스택 결정

이 표는 **확정**이다. 바꾸지 마라. 다른 도구 도입 전에 사람한테 물어라.

## 코어

| | 선택 | 왜 |
|---|---|---|
| 언어 | **TypeScript 5.x** (strict: true) | 데이터 모델이 §1 에 박혀있음. 타입 안전 필수. |
| 프레임워크 | **Next.js 15** App Router | 정책 페이지 SEO + 인증 SSR + 빠른 lobby. |
| 패키지 매니저 | **pnpm 9+** | monorepo 표준. npm/yarn 금지. |
| Monorepo | **Turborepo** | 빌드 캐시 · 병렬 실행. Vercel 친화. |
| Node | **22 LTS** | Next.js 15 권장. |

## 모노레포 구조

```
gns-app/
├─ apps/
│  ├─ web/                    ← 사용자 앱 (gns.gg)
│  └─ ops/                    ← 운영자 콘솔 (ops.gns.gg)
└─ packages/
   ├─ ui/                     ← 공유 컴포넌트 (Button, Modal, Toast, ...)
   ├─ tokens/                 ← 디자인 토큰 (tokens.json + tokens.css + tailwind preset)
   ├─ api-client/             ← REST 클라이언트 + WS 클라이언트 + Zod 스키마
   ├─ types/                  ← 공유 타입 (User, Room, ...) + 에러 코드 enum
   └─ msw/                    ← MSW 핸들러 + WS mock (apps 둘 다 사용)
```

**원칙**:
- 두 앱은 `packages/ui`, `packages/tokens`, `packages/types`, `packages/api-client` 를 공유.
- `apps/web` 의 cookie 와 `apps/ops` 의 cookie 는 **subdomain 분리로 자동 격리**. 같은 origin 으로 합치지 마라.
- 운영자가 사용자 앱을 쓸 때는 일반 user 토큰만. ops 액션은 반드시 `apps/ops` 에서.

## 스타일링

| | 선택 |
|---|---|
| CSS 방법 | **Tailwind CSS v4** (`@theme` 디렉티브 활용) |
| 토큰 소스 | `packages/tokens/tokens.json` (single source of truth) |
| Tailwind 설정 | `packages/tokens/tailwind.preset.ts` 를 두 앱에서 import |
| 폰트 | Pretendard (Korean primary) + Space Grotesk (display) + JetBrains Mono — `next/font` 로 로딩 |
| 테마 | light · dark — `data-theme` 속성 + CSS Variables. 사용자 선호 토글은 M5 이후. |

토큰을 임의 hex 로 박지 마라. 항상 `bg-paper text-ink-2 border-line-2` 처럼 토큰 클래스만.

## 데이터 · 상태

| 용도 | 도구 |
|---|---|
| 서버 상태 (REST) | **TanStack Query v5** |
| 서버 상태 (WS) | 자체 hook (`useRoomWebSocket`) — TanStack 의 캐시에 직접 write |
| 클라 상태 (필요할 때만) | **Zustand** — store 는 작게 분리. Redux/Context 남용 금지. |
| 폼 | **React Hook Form + Zod** |
| 검증 스키마 | **Zod** — API 응답 검증 + 폼 검증 동일 스키마 |
| 토큰 저장 | **httpOnly cookie** (서버에서 set). localStorage 금지. |

## Mock · 테스트

| | 도구 |
|---|---|
| Mock | **MSW v2** (REST + WebSocket) — `packages/msw` |
| Unit · Component | **Vitest + React Testing Library** |
| E2E | **Playwright** |
| Storybook | **Storybook 8** — `packages/ui` 의 모든 컴포넌트 |
| 자세한 정책 | `docs/04-testing.md` |

## 관측성 · 배포

| | 선택 |
|---|---|
| 에러 트래킹 | **Sentry** — `apps/web` 과 `apps/ops` DSN 분리 |
| 로깅 | `pino` (서버) + 콘솔 (브라우저, Sentry breadcrumb) |
| 분석 | M5 이후. PostHog 가 기본 후보. |
| 배포 | **Vercel** — 각 앱이 별도 프로젝트, 같은 리포 |
| CI | **GitHub Actions** — turbo cache + affected tasks |

## 개발 도구

- ESLint 9 (`@next/eslint-config-next` + 자체 룰) — 한 PR 안 lint 오류 0건.
- Prettier 3 — 자동 포맷 (CI 게이트).
- **husky + lint-staged + commitlint** (Conventional Commits) — pre-commit 에서 typecheck + lint + affected tests.
- VSCode 추천 확장 목록은 `.vscode/extensions.json` 으로 박을 것.

## 의존성 추가 정책

- 새 dependency 추가 전 **사람한테 물어라**. 이유 + 대안 비교 + bundle size 영향 보고.
- "내가 알기로 X가 더 좋다" 는 이유로 라이브러리 갈아치우지 마라.
- 동일 기능 라이브러리 2개 동시 사용 금지 (예: zustand + redux 같이 쓰면 안 됨).

## 환경 변수

서버: `apps/{web,ops}/.env.local` (로컬), Vercel 환경 변수 (prod).
클라이언트: `NEXT_PUBLIC_*` 접두사만. 시크릿은 클라이언트에 노출 금지.
전체 키 목록은 `design/GNS Handoff.html` §9.

## Node 버전 고정

`.nvmrc` 에 `22` 고정. `package.json` 의 `engines.node`: `">=22 <23"`. 다른 버전으로 빌드 막아라.
