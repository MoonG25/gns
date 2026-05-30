# 04 · 테스트 정책

테스트 없는 PR 은 머지 금지. 다만 도그매틱 100% 커버리지 추구하지 마라. 아래 가이드를 지켜라.

## 도구 스택

| 레이어 | 도구 | 비고 |
|---|---|---|
| Unit · Component | **Vitest 2 + React Testing Library** | Jest 금지 (ESM 마찰). |
| 시각 회귀 | (도입 보류) | M5 이후 필요 시 Chromatic / Playwright snapshot 검토. |
| E2E | **Playwright** | Cypress 금지 (비용 + 멀티탭 제약). |
| API/WS Mock | **MSW v2** | unit 과 e2e 동일 핸들러 재사용. |
| A11y | **jest-axe** (Vitest 어댑터) | unit 레이어에서 자동 실행. |
| Storybook | **Storybook 8** + `@storybook/test` | `play` 함수로 인터랙션 테스트 가능. |

## 무엇을 테스트하는가

### `packages/ui` (primitive 컴포넌트)
**최우선 테스트 대상.** 한 번 잘못되면 모든 화면에 영향.

각 컴포넌트마다:
- [ ] **렌더링** — 기본 props, variant 별 시각 차이
- [ ] **상호작용** — 클릭 / Enter / Space / Esc / Tab
- [ ] **상태 변화** — controlled props 변경 시 반영
- [ ] **접근성** — `jest-axe` 0 violation, ARIA 속성 검증
- [ ] **에지** — `disabled`, `loading`, 빈 children, 매우 긴 텍스트

목표: `packages/ui` coverage ≥ 70%, 핵심 (Button/Modal/Toast/Input) ≥ 85%.

### `packages/api-client` (REST + WS)
- [ ] 응답 Zod 스키마 통과 / 실패
- [ ] 401 발생 시 refresh 1회 시도 후 실패하면 에러 throw
- [ ] WS 백오프 시퀀스 (1 → 2 → 4 → 8 → 15s)
- [ ] `resumeFrom` 으로 누락 메시지 백필

### `packages/types` (에러 코드 enum)
- [ ] `ErrorCode` 와 `ErrorMessages` 의 키가 일치 (런타임 assertion 으로)

### `apps/web` · `apps/ops` (페이지 · features)
**페이지 단위 unit 은 최소화.** 페이지 통합 동작은 e2e 가 더 의미 있음.

작성할 가치 있는 unit:
- 폼 검증 (`react-hook-form` + `zod` resolver) — submit 시 에러 → 토스트
- 도메인 로직 (`features/room/useRoomTimer.ts` 같은 hook) — 시간 경과 시 카운트다운
- 조건부 렌더링 분기 (권한, 상태)

**무가치한 unit (작성 금지)**:
- "버튼을 렌더한다" 같은 명백한 것
- Storybook story 가 이미 보여주는 것
- 외부 라이브러리(Next router 등) 자체의 동작

### E2E (Playwright) — 핵심 플로우만

런칭 후 회귀가 무서운 플로우만 e2e 로. 모든 화면 e2e 금지.

**`apps/web` 필수 e2e**:
1. **신규 가입** — 랜딩 → mock OAuth → 동의 → 온보딩 → 로비
2. **방 만들기 + 입장** — 로비에서 방 만들기 → code 발급 → 두 번째 컨텍스트가 코드로 입장 → 채팅 양방향
3. **강퇴** — 호스트가 강퇴 → 대상이 "강퇴당함" 화면, 같은 방 재입장 차단
4. **세션 만료** — 401 mock → 모달 → 재로그인
5. **점검 진입** — 503 mock → 점검 화면

**`apps/ops` 필수 e2e**:
6. **L1 신고 처리** — 큐 → 상세 → 경고 발급 → 사용자 알림 도달
7. **L1 이 ban 시도** — UI 자체에서 차단됨 확인

## 테스트 디렉터리 구조

```
packages/ui/src/Button/
├─ Button.tsx
├─ Button.test.tsx          ← Vitest + RTL
├─ Button.stories.tsx       ← Storybook
└─ index.ts

apps/web/tests/
├─ e2e/                     ← Playwright spec
│  ├─ auth-signup.spec.ts
│  ├─ room-create-join.spec.ts
│  └─ helpers/
└─ msw/                     ← 앱 전용 mock override (있다면)
```

## Test naming

```ts
// ❌ "test 1"
test('renders', () => {});

// ✅ behavior + 결과
test('Enter 키로 클릭 핸들러를 호출한다', () => {});
test('disabled 일 때 onClick 을 호출하지 않는다', () => {});
test('aria-label 이 없는 icon-only 버튼은 TypeScript 에러', () => {});
```

`describe` 블록에 컴포넌트 이름. 시나리오는 한국어 OK.

## Vitest 설정 (각 패키지)

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],   // jest-axe, RTL cleanup
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      thresholds: {
        lines: 70,
        branches: 65,
        functions: 70,
        statements: 70,
      },
    },
  },
});
```

threshold 미달 PR 은 머지 차단.

## MSW 사용 — 단일 핸들러를 unit + e2e + dev 모두 재사용

```ts
// packages/msw/handlers/rooms.ts
export const roomsHandlers = [
  http.post('*/v1/rooms', async ({ request }) => {
    const body = await request.json();
    if (createRoomCount >= 5) {
      return HttpResponse.json(
        { error: { code: 'GNS-ROOM-0020', message: '24시간 내 방 생성 한도를 초과했어요', retryAfter: 3420 } },
        { status: 429 }
      );
    }
    return HttpResponse.json({ room: makeRoom(body), wsToken: 'ws_...' }, { status: 201 });
  }),
  // ...
];
```

- unit test: 각 테스트에서 `server.use(...)` 로 override.
- e2e: `apps/web/playwright.config.ts` 에서 dev server 와 함께 MSW 활성화.
- dev: `apps/web/app/providers.tsx` 에서 `process.env.NEXT_PUBLIC_USE_MOCKS === 'true'` 일 때만 worker 시작.

## WebSocket Mock

MSW v2 는 WS mock 지원. `packages/msw/ws.ts` 에서 단일 정의:

```ts
import { ws } from 'msw';

const room = ws.link('wss://*/v1/ws');

export const wsHandlers = [
  room.addEventListener('connection', ({ client }) => {
    client.send(JSON.stringify({ event: 'connected', data: { ... } }));

    client.addEventListener('message', (e) => {
      const msg = JSON.parse(e.data);
      if (msg.event === 'chat.send') {
        client.send(JSON.stringify({ event: 'chat.ack', data: { ... } }));
        // broadcast to others...
      }
    });
  }),
];
```

E2E 에서는 두 페이지 컨텍스트를 띄워서 mock 서버가 둘 다에게 push 하는 시나리오 검증.

## Playwright 설정 포인트

- `testIsolation: true` (기본). 각 spec 이 새 세션.
- `storageState` 로 로그인 상태 재사용 (auth spec 제외).
- `trace: 'on-first-retry'` — 실패한 케이스 트레이스만 보관.
- 병렬 실행 — CI 에서 worker 4.
- 모바일 viewport 테스트 X (데스크탑 전용 서비스).

## 접근성 자동 체크

```ts
// vitest.setup.ts
import { expect } from 'vitest';
import { toHaveNoViolations } from 'jest-axe';
expect.extend({ toHaveNoViolations });

// Button.test.tsx
import { axe } from 'jest-axe';

test('a11y 위반 없음', async () => {
  const { container } = render(<Button>OK</Button>);
  expect(await axe(container)).toHaveNoViolations();
});
```

Storybook 에는 `@storybook/addon-a11y` 추가 — 시각적으로 위반 확인 가능.

## flaky test 처리

- 1회 retry 까지 허용 (`flaky` 태그 부여).
- 2회 연속 실패면 PR 머지 차단.
- timing 의존성은 `waitFor` / `findBy*` 로 풀어라. `setTimeout` 으로 강제 대기 금지.

## 실행 명령

```bash
# 전체
pnpm test                       # vitest run
pnpm test:watch                 # vitest watch
pnpm test:coverage
pnpm test:e2e                   # playwright
pnpm test:e2e --ui              # playwright UI mode (디버깅)
pnpm storybook                  # 6006

# 단일 패키지
pnpm --filter @gns/ui test
pnpm --filter web test:e2e
```

## 한 줄 요약

- **컴포넌트 = unit + Storybook**
- **도메인 hook · 유틸 = unit**
- **풀 플로우 = e2e (7개로 충분)**
- **MSW 핸들러는 단 한 곳에서만 정의**
- **a11y 는 자동화로 강제**
