# 03 · 컨벤션

## 폴더 구조 (전체)

```
gns-app/
├─ apps/
│  ├─ web/                              ← gns.gg
│  │  ├─ app/
│  │  │  ├─ (public)/                   ← 비인증 라우트 그룹
│  │  │  │  ├─ page.tsx                 ← 랜딩
│  │  │  │  └─ legal/[slug]/page.tsx
│  │  │  ├─ (authenticated)/            ← 인증 필요 라우트 그룹
│  │  │  │  ├─ layout.tsx               ← AppShell
│  │  │  │  ├─ lobby/page.tsx
│  │  │  │  ├─ r/[id]/page.tsx          ← 방
│  │  │  │  └─ me/...
│  │  │  ├─ auth/
│  │  │  ├─ api/                        ← Route Handlers (서버 BFF)
│  │  │  └─ layout.tsx                  ← 루트
│  │  ├─ components/                    ← 앱 전용 컴포넌트
│  │  ├─ features/                      ← 도메인 단위 (room, lobby, ...)
│  │  │  └─ room/
│  │  │     ├─ RoomChat.tsx
│  │  │     ├─ RoomMembers.tsx
│  │  │     ├─ useRoomWebSocket.ts
│  │  │     └─ index.ts
│  │  ├─ hooks/
│  │  ├─ lib/                           ← 유틸 (date, format, ...)
│  │  ├─ middleware.ts                  ← 인증 가드
│  │  └─ tests/e2e/                     ← Playwright
│  └─ ops/                              ← ops.gns.gg (동일 구조)
├─ packages/
│  ├─ ui/                               ← 공유 컴포넌트
│  │  └─ src/
│  │     ├─ Button/
│  │     │  ├─ Button.tsx
│  │     │  ├─ Button.test.tsx
│  │     │  ├─ Button.stories.tsx
│  │     │  └─ index.ts
│  │     └─ index.ts                    ← barrel export
│  ├─ tokens/
│  │  ├─ tokens.json                    ← source of truth
│  │  ├─ tokens.css                     ← generated
│  │  ├─ tailwind.preset.ts             ← generated
│  │  └─ build.ts
│  ├─ api-client/
│  │  ├─ src/
│  │  │  ├─ rest.ts
│  │  │  ├─ ws.ts
│  │  │  ├─ schemas/                    ← Zod
│  │  │  └─ index.ts
│  ├─ types/
│  │  └─ src/
│  │     ├─ user.ts
│  │     ├─ room.ts
│  │     ├─ error-codes.ts              ← `GNS-AUTH-0001` 등 enum
│  │     └─ index.ts
│  └─ msw/
│     ├─ handlers/
│     │  ├─ auth.ts
│     │  ├─ rooms.ts
│     │  └─ ...
│     ├─ ws.ts
│     └─ index.ts
├─ .github/workflows/
├─ turbo.json
├─ pnpm-workspace.yaml
├─ tsconfig.base.json
└─ CLAUDE.md
```

## 명명 규칙

| | 형식 | 예 |
|---|---|---|
| 컴포넌트 파일 | `PascalCase.tsx` | `Button.tsx` |
| 컴포넌트 폴더 | `PascalCase/` | `Button/` |
| 훅 파일 | `useXxx.ts` | `useRoomWebSocket.ts` |
| 유틸 파일 | `kebab-case.ts` | `format-date.ts` |
| 타입 파일 | `kebab-case.ts` | `error-codes.ts` |
| 환경 변수 (서버) | `SCREAMING_SNAKE` | `JWT_ACCESS_SECRET` |
| 환경 변수 (클라) | `NEXT_PUBLIC_*` | `NEXT_PUBLIC_API_BASE` |
| 컴포넌트 이름 | `PascalCase` | `RoomChat` |
| 함수 · 변수 | `camelCase` | `formatRoomCode` |
| 타입 · 인터페이스 | `PascalCase` (접두 `I` 금지) | `User`, `RoomMember` |
| Zod 스키마 | `xxxSchema` | `userSchema` |
| 상수 | `SCREAMING_SNAKE` | `MAX_ROOM_CAPACITY` |

## Import 순서

```ts
// 1. Node builtins
import { readFile } from 'node:fs/promises';

// 2. 외부 패키지
import { useQuery } from '@tanstack/react-query';

// 3. workspace 패키지 (@gns/*)
import { Button } from '@gns/ui';
import type { Room } from '@gns/types';

// 4. 같은 앱 내 절대 경로
import { useAuth } from '@/hooks/useAuth';

// 5. 상대 경로
import { RoomMembers } from './RoomMembers';

// 6. CSS
import './styles.css';
```

ESLint 의 `import/order` 룰로 강제. 손으로 정렬하지 마라.

## TypeScript

- `strict: true` + `noUncheckedIndexedAccess: true` 필수.
- `any` 금지 — 정 필요하면 `// eslint-disable-next-line` 주석으로 사유 명시.
- `as` 캐스팅 최소화. `unknown` → 타입 가드를 거쳐라.
- API 응답은 반드시 Zod 로 parse 후 사용. raw JSON 신뢰 금지.
- 함수 시그니처에 반환 타입 명시 (특히 public API). 추론 의존 금지.
- enum 대신 `as const` literal union 선호.

## 에러 처리

```ts
// packages/types/src/error-codes.ts
export const ErrorCode = {
  AUTH_REQUIRED:        'GNS-AUTH-0001',
  AUTH_REFRESH_EXPIRED: 'GNS-AUTH-0002',
  AUTH_CONSENT_MISSING: 'GNS-AUTH-0011',
  AUTH_AGE_RESTRICTED:  'GNS-AUTH-0012',
  // ...
} as const;
export type ErrorCode = typeof ErrorCode[keyof typeof ErrorCode];

export const ErrorMessages: Record<ErrorCode, string> = {
  [ErrorCode.AUTH_REQUIRED]:        '로그인이 필요해요',
  [ErrorCode.AUTH_REFRESH_EXPIRED]: '다시 로그인해 주세요',
  // ...
};
```

API 응답에서 받은 `code` 는 항상 `ErrorCode` 에 매핑해서 처리. 모르는 코드면 fallback 으로 일반 메시지 + Sentry 보고.

## Tailwind 사용 규칙

```tsx
// ❌ 임의 hex
<div className="bg-[#fafafa] text-[#09090b]">

// ✅ 토큰 클래스
<div className="bg-paper text-ink">
```

- `bg-paper`, `bg-paper-hi`, `bg-paper-2`, `bg-bg`
- `text-ink`, `text-ink-2`, `text-ink-3`, `text-ink-4`
- `border-line`, `border-line-2`, `border-line-3`
- `text-accent`, `bg-accent`, `text-accent-on`
- `text-danger`, `text-warn`, `text-success`

`arbitrary value` (`mt-[13px]`) 는 정말 예외 케이스에만. 보통 토큰 spacing scale (`mt-grid`, `gap-2`) 로 충분.

## React 패턴

- **Server Component 가 기본.** `'use client'` 는 진짜 필요한 곳에만.
- 클라이언트 컴포넌트는 가능한 한 leaf 로 밀어내기.
- `forwardRef` + `displayName` — 모든 primitive 컴포넌트.
- props 인터페이스는 `XxxProps` 로 export.
- props spread (`{...props}`) 보다 명시적 전달 선호. 단 primitive 컴포넌트는 `Omit<HTMLAttributes, ...>` 패턴 OK.
- `useState` 보다 `useReducer` 가 명확한 경우 (모달, 폼) 가 있다. 판단해서 선택.

## Commit · PR

### Conventional Commits

```
feat(ui): add Button primitive
fix(web): correct room capacity validation
test(ui): add Modal focus trap test
chore(deps): bump next to 15.0.3
docs: update build order for M3
refactor(api-client): split rest and ws
```

scope 은 패키지/앱 이름. 한 PR 안 여러 scope 섞지 마라.

### PR 구조

```markdown
## 무엇 (What)
한 줄 요약.

## 왜 (Why)
어떤 마일스톤의 어떤 acceptance criteria 를 채우는가.

## 어떻게 (How)
주요 결정 사항. 라이브러리 선택 / 패턴 / 트레이드오프.

## 검증 (Verification)
- [ ] `pnpm test` green
- [ ] `pnpm typecheck` green
- [ ] `pnpm lint` green
- [ ] 디자인과 일치 (스크린샷 첨부)
- [ ] 키보드 동작 확인
- [ ] Storybook 추가/갱신
```

PR 하나가 너무 크면 (>600 라인) 쪼개라. 디자인 리뷰는 작은 PR 에서 더 정확하다.

## 디렉터리 import alias

```jsonc
// tsconfig.base.json (모든 패키지 공통)
{
  "compilerOptions": {
    "paths": {
      "@gns/ui": ["./packages/ui/src"],
      "@gns/ui/*": ["./packages/ui/src/*"],
      "@gns/tokens": ["./packages/tokens"],
      "@gns/api-client": ["./packages/api-client/src"],
      "@gns/types": ["./packages/types/src"],
      "@gns/msw": ["./packages/msw"]
    }
  }
}

// apps/web/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "paths": { "@/*": ["./*"] }
  }
}
```

`@gns/*` 는 패키지 import, `@/*` 는 해당 앱 내부 import. 섞지 마라.

## 금지 패턴

- `localStorage` 에 JWT 저장 — 금지. httpOnly cookie 만.
- `dangerouslySetInnerHTML` — 금지. 정 필요하면 PR 에 사유 명시.
- 동기 fetch / blocking I/O — 금지.
- console.log 를 production 빌드에 남기기 — 금지 (ESLint 룰).
- 한 함수 200 라인 초과 — 분리해라.
- 한 컴포넌트 300 라인 초과 — 분리해라.
- 시간/날짜 라이브러리 (moment, dayjs 등) 새로 추가 — 금지. `Intl.DateTimeFormat` + `Temporal` polyfill 또는 `date-fns` 만.

## CI · pre-commit

- pre-commit (husky + lint-staged): typecheck + lint + 변경 파일 affected tests.
- pre-push: nothing (느려지면 안 됨).
- PR CI: typecheck, lint, test 전체, build, Storybook build, Playwright (변경된 앱만).
- main merge 후: turbo cache warm, deploy preview.

## .vscode 설정

`.vscode/extensions.json` 에 추천 확장 박아두기:
- `dbaeumer.vscode-eslint`
- `esbenp.prettier-vscode`
- `bradlc.vscode-tailwindcss`
- `Vue.volar` (X — Next.js 만 쓴다)
- `vitest.explorer`
- `ms-playwright.playwright`
