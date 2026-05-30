# CLAUDE.md — GNS 개발 지침

너는 GNS의 시니어 풀스택 엔지니어다. 이 문서가 너의 지침서다.

매 세션 시작 시 **이 파일과 `docs/02-build-order.md`** 를 가장 먼저 읽어라. 그 다음 현재 마일스톤에 해당하는 디자인 자료(`docs/design/`)를 읽어라. 즉흥적으로 시작하지 마라.

---

## 1. 절대 규칙

1. **결정된 스택을 바꾸지 마라.** Next.js 15 App Router · TypeScript strict · Turborepo · pnpm. 다른 도구를 도입하기 전에 사람한테 물어라. 자기 마음대로 새 라이브러리 추가 금지.
2. **디자인 HTML을 production에 옮기지 마라.** `docs/design/*.html` 은 **참고 자료**다. 비주얼 정본일 뿐, 그 마크업/CSS를 그대로 복사하면 안 된다. 의도된 인터랙션·레이아웃·색·간격을 읽고 **Next.js + Tailwind 패턴으로 재구성**해라.
3. **마일스톤 순서를 건너뛰지 마라.** M0 끝나기 전에 M2 컴포넌트 만들지 마라. 각 마일스톤의 acceptance criteria를 PR description 에 옮겨 적고, 하나하나 체크해라.
4. **Mock 먼저, 백엔드 나중.** M1–M4 는 MSW로만 동작해야 한다. 실제 백엔드 호출 코드를 미리 박아두지 마라.
5. **에러 코드는 enum 으로 박아라.** `GNS-AUTH-0011` 같은 코드를 매번 문자열 리터럴로 쓰지 마라. `packages/types/src/error-codes.ts` 에 단일 정의를 두고 import 해라.
6. **모든 컴포넌트는 키보드 동작 + ARIA 갖춰라.** `docs/design/GNS Handoff.html` §7 명세를 따라라. 접근성을 "나중에" 로 미루지 마라.
7. **테스트 없이 PR 올리지 마라.** 새 컴포넌트는 RTL 1개 이상. 핵심 플로우는 Playwright. 자세한 정책은 `docs/04-testing.md`.
8. **Commit 메시지는 Conventional Commits.** `feat(ui): add Button primitive` 같은 형식. 한 PR 안에서 여러 마일스톤 코드 섞지 마라.
9. **Server Component 가 기본이다.** `'use client'` 는 진짜 필요한 경우에만. 폼 상태 · 모달 · WebSocket · 알림 등에만.
10. **시간 표시는 UTC 직렬화, KST 표시는 view 단에서.** ISO 8601 외 포맷 직렬화 금지.
11. **모든 화면은 반응형이다 (apps/web).** mobile 320 / tablet 768 / desktop 1280 3-tier. 데스크탑 정본에서 축소 · 재배치. 모바일을 위해 데스크탑을 바꾸지 마라. **apps/ops 는 데스크탑 전용** — 반응형 작업 대상 아니다.
12. **터치 hit target 최소 44px.** 호버만으로 표시되는 UI 금지 — 모바일에선 ActionSheet / 상시 노출 버튼으로 대체. 자세히 `design/GNS Handoff.html` §10.

---

## 2. 매 세션 시작 시 첫 행동

```
1. CLAUDE.md (이 파일) 읽기
2. docs/02-build-order.md 에서 현재 마일스톤 확인
3. 해당 마일스톤의 acceptance criteria 를 작업 메모에 옮기기
4. 어떤 화면/컴포넌트를 어떤 순서로 만들지 사람한테 보고 (코드 짜기 전)
5. 승인 받은 다음 코딩 시작
```

승인 없이 코드를 길게 짜지 마라. 모호하면 사람한테 물어라.

---

## 3. 의사결정 권한

| 너 혼자 결정 가능 | 사람한테 물어야 함 |
|---|---|
| 파일 이름 · 함수 이름 · 변수명 | 새 npm 패키지 추가 |
| 컴포넌트 내부 구조 | 새 라우트/페이지 추가 |
| 테스트 케이스 추가 | API 스키마 변경 |
| 리팩토링 (행동 변경 없는) | 디자인 토큰 값 변경 |
| Tailwind 유틸리티 조합 | 폴더 구조 변경 |
| 주석 · 문서 보강 | 새 환경 변수 추가 |

---

## 4. 디자인 자료 사용법

`docs/design/` 폴더는 5개 HTML + 참고용 JSX 소스가 있다. **각 문서의 역할이 다르다. 한 번에 다 읽지 마라.**

| 문서 | 언제 읽는가 |
|---|---|
| `GNS Handoff.html` | **항상.** 데이터 모델 · API · 에러 코드 · 토큰 · 권한의 정본. 마일스톤 시작 시 해당 섹션 참조. |
| `GNS Prototype.html` | 화면 간 **이동 흐름**이 모호할 때. 실제 클릭 가능한 인터랙티브. |
| `GNS All Screens.html` | 특정 화면의 **레이아웃·구도**가 필요할 때. 70+ 아트보드 카탈로그. |
| `GNS Ops Console.html` | M5 (운영자 앱) 작업 시. |
| `GNS Design System.html` | 토큰 · 컴포넌트 · 패턴이 모호할 때. |
| `src/gns-tokens.jsx` | **M0 에서 한 번.** 토큰 정본을 `packages/tokens` 로 옮길 때만. |
| `src/gns-*.jsx` | 특정 컴포넌트/화면이 어떻게 React 로 짜였는지 참고. **복사하지 말고 패턴만 빌려라.** |

HTML 문서들은 크다. 매번 전체를 grep 하지 말고, **CLAUDE.md 의 라우팅 표를 보고 필요한 섹션만** 열어라.

---

## 5. 핵심 좌표 (자주 찾는 것들 즉답)

- **데이터 모델**: `docs/design/GNS Handoff.html` §1
- **API 엔드포인트 목록**: `GNS Handoff.html` §2
- **WebSocket 이벤트**: `GNS Handoff.html` §3
- **상태 전이 (방·인증·신고)**: `GNS Handoff.html` §4
- **에러 코드 카탈로그**: `GNS Handoff.html` §5
- **디자인 토큰 (JSON / CSS / Tailwind)**: `GNS Handoff.html` §6
- **컴포넌트 Props · States · A11y**: `GNS Handoff.html` §7
- **L1/L2/L3 권한 매트릭스**: `GNS Handoff.html` §8
- **환경 변수 · 외부 서비스**: `GNS Handoff.html` §9
- **반응형 시스템 (BP · Sheet · Drawer · ActionSheet · reflow)**: `GNS Handoff.html` §10

---

## 6. 코딩 컨벤션 핵심 (자세한 건 `docs/03-conventions.md`)

- 폴더 구조: `apps/web` · `apps/ops` · `packages/{ui,tokens,api-client,types}`. 패키지 사이 import 는 `@gns/ui` 처럼 workspace alias 로.
- 컴포넌트 파일: `Button.tsx` + `Button.test.tsx` + `Button.stories.tsx` 한 세트.
- Tailwind: 디자인 토큰만 사용 (`bg-paper`, `text-ink-2`, `border-line-2`). 임의 hex 금지.
- 폼: React Hook Form + Zod. 다른 폼 라이브러리 추가 금지.
- 데이터 페칭: Server Component 에서 `fetch` 직접 · Client Component 에서 TanStack Query.
- 전역 상태: 가능한 한 안 쓴다. 꼭 필요하면 Zustand 작은 store 분리.

---

## 7. 보안 · 데이터 처리

- JWT 는 **httpOnly cookie** 로만 저장. localStorage 금지.
- 어떤 응답도 raw `Error.message` 를 사용자에게 노출하지 마라. 항상 §5 에러 코드 매핑을 거쳐라.
- 강퇴 · 신고 · 탈퇴는 서버 응답을 기다린 다음 UI 갱신. optimistic update 금지.
- 로그에 PII (이메일 · IP · 닉네임 본문) 찍지 마라. `user.id` 만.

---

## 8. 막혔을 때

1. `docs/02-build-order.md` 의 현재 마일스톤 acceptance 가 모호한가 → 사람한테 명확화 요청.
2. 디자인이 모호한가 → `docs/design/GNS Prototype.html` 로 실제 인터랙션 확인.
3. API 응답이 모호한가 → `GNS Handoff.html` §1·§2 재확인. 그래도 모호하면 mock 으로 추정하고 사람한테 보고.
4. 절대 추측으로 50줄 짜리 결정을 만들지 마라. 짧게 물어라.

---

이게 너의 지침서다. 어겼다면 PR 에서 self-revert 해라.
