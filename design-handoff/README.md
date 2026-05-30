# GNS 엔지니어 핸드오프 번들 v1.1

이 폴더는 **Claude Code 가 GNS 를 처음부터 구현하기 위해 필요한 모든 것**을 담고 있어요.

**v1.1 변경 사항 (2026-05-26)**

- 반응형 웹 전환 (mobile / tablet / desktop 3-tier)
- `GNS Handoff.html` §10 반응형 시스템 섹션 추가
- `GNS Responsive Gap.html` 신규 추가 — 27개 모바일 갭 항목
- `CLAUDE.md` 절대 규칙 11·12 추가 (반응형 + 44px hit target)
- `docs/02-build-order.md` M0/M1/M2/M3 보강 — 모바일 viewport / Sheet/Drawer/ActionSheet/SegmentedControl 4 신규 컴포넌트 / 키보드 처리 / 모바일 e2e

## 사용법

1. 이 폴더 전체를 새 Git 리포(빈 리포)의 루트에 풀어 넣으세요. `CLAUDE.md` 가 리포 루트에 있어야 Claude Code 가 자동으로 인식합니다.
2. 새 터미널에서 `claude` 명령으로 Claude Code 를 띄우세요.
3. 첫 메시지로 다음을 보내세요:

   > `CLAUDE.md 읽고 M0 시작. docs/02-build-order.md 의 M0 acceptance criteria 를 작업 메모에 옮기고, 어떤 순서로 만들지 먼저 보고해라. 승인 받기 전에 코드 짜지 마라.`

4. 보고를 받으면 검토하고 GO 사인을 주세요.
5. M0 끝나면 **세션을 새로** 열어 M1 으로 넘어가세요. 컨텍스트를 섞지 않는 게 품질에 더 좋아요.

## 폴더 구조

```
design-handoff/
├─ CLAUDE.md                   ← Claude Code 의 지침서 (엄격, 명령조)
├─ README.md                   ← 이 파일 (사람이 처음 보는 것)
├─ docs/
│  ├─ 00-overview.md           ← 프로덕트 한 페이지
│  ├─ 01-stack.md              ← 기술 결정 (Next.js 15 + Turborepo …)
│  ├─ 02-build-order.md        ← 마일스톤 M0~M5 + acceptance criteria
│  ├─ 03-conventions.md        ← 폴더 · 네이밍 · 커밋 · PR
│  ├─ 04-testing.md            ← Vitest + RTL + Playwright + MSW 정책
│  └─ design/                  ← 디자인 정본 (참고용, production 으로 옮기지 X)
│     ├─ GNS Handoff.html      ← 엔지니어 계약 문서 (정본, v1.1 + §10 반응형)
│     ├─ GNS Responsive Gap.html ← 반응형 갭 분석 v0.1 (27 항목)
│     ├─ GNS Prototype.html    ← 인터랙티브 클릭 가능 시연
│     ├─ GNS All Screens.html  ← 화면 카탈로그 70+
│     ├─ GNS Ops Console.html  ← 운영자 도구 8화면
│     ├─ GNS Design System.html
│     ├─ GNS Index.html        ← 전체 산출물 인덱스
│     └─ src/                  ← 디자인 산출물의 React 원본 (참고용)
│        ├─ gns-tokens.jsx     ← 토큰 정본 (M0 에서 packages/tokens 로 이식)
│        └─ gns-*.jsx
```

## 디자인 문서 미리 보기

각 HTML 은 그냥 더블클릭으로 브라우저에서 열립니다.

- 모든 문서는 데스크탑 전용 (1240–1920px).
- `GNS Handoff.html` 부터 읽으세요 — 엔지니어가 가장 자주 참조할 문서입니다.

## 결정 사항 요약

|               | 결정                                                                                                                    |
| ------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 프레임워크    | **Next.js 15** App Router · TypeScript strict                                                                           |
| Monorepo      | **Turborepo** + pnpm workspace                                                                                          |
| 앱 분리       | `apps/web` (gns.gg) + `apps/ops` (ops.gns.gg) — subdomain 분리로 cookie scope 격리                                      |
| 스타일링      | **Tailwind CSS v4** + CSS Variables (디자인 토큰)                                                                       |
| 상태 / 데이터 | TanStack Query (server) · Zustand (client, 최소)                                                                        |
| 폼            | React Hook Form + Zod                                                                                                   |
| Mock          | **MSW** (REST + WebSocket) — M1~M4 모두 mock 우선                                                                       |
| 테스트        | **Vitest + RTL** (unit/component) · **Playwright** (e2e, 모바일/태블릿/데스크탑 3-device) — 자세히 `docs/04-testing.md` |
| 반응형        | mobile 320–767 / tablet 768–1279 / desktop 1280+ — `apps/web` 만 적용. `apps/ops` 는 데스크탑 전용                      |
| 관측성        | Sentry (web + ops 분리 DSN)                                                                                             |
| 배포          | Vercel (apps 각각)                                                                                                      |

## 변경 사항

이 번들은 디자인 단계의 산출물에서 자동 생성됐어요. 디자인이 변경되면 새 번들이 새로 만들어집니다. **이 폴더 안 파일을 직접 수정해서 디자인을 바꾸려 하지 마세요** — 디자인 정본은 별도 프로젝트에 있습니다.

문제 / 질문 → `#proj-gns-eng`
