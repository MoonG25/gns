# GNS

**GNS는 "지금 바로 같이 게임할 사람"을 찾기 위한 임시 게임방 서비스입니다.**

친구 목록을 오래 쌓고, 길드에 가입하고, 커뮤니티에 글을 올리는 대신 사용자는 OAuth로 빠르게 들어와 지금 열려 있는 방을 찾거나 직접 만들 수 있습니다. 방은 모집 시간과 생명주기가 명확한 임시 공간이며, 게임이 끝나면 가볍게 흩어집니다.

## 왜 만드는가

멀티플레이 게임에서 가장 귀찮은 순간은 게임 자체가 아니라 **같이 할 사람을 찾는 시간**입니다. GNS는 그 시간을 줄이는 데 집중합니다.

- **즉시성**: Discord, Google, Steam 같은 익숙한 계정으로 빠르게 진입합니다.
- **임시성**: 방은 오래 남지 않습니다. 모집, 대화, 종료가 명확합니다.
- **가벼운 신뢰**: 신고, 차단, 제재, 운영정책을 사용자 플로우 안에 포함합니다.
- **반응형 경험**: 데스크톱 게임 맥락을 중심에 두되, 모바일에서도 로비 탐색과 방 대화가 자연스럽게 이어집니다.

## 제품 경험

현재 구현은 사용자 앱 데모 완성도를 우선으로 진행 중입니다.

| 영역            | 구현 방향                                                     |
| --------------- | ------------------------------------------------------------- |
| Landing         | 서비스 가치, OAuth 데모 진입, 정책/지원 연결                  |
| Auth            | 신규/기존/실패/정지 계정 플로우를 API 없이 데모 가능하게 구성 |
| Onboarding      | 닉네임, 관심 게임, 알림 선호 설정                             |
| Lobby           | 실시간 방 카드, 검색, 필터, 모바일 Sheet 패턴                 |
| Create Room     | 데스크톱 단일 모달, 모바일 3-step Sheet                       |
| Room            | 데스크톱 3-column, 모바일 chat-first fullscreen               |
| Invite/Recap    | 초대 수락, 방 종료 후 요약 플로우                             |
| Profile/Friends | 계정, 알림, 차단, 신고, 활동, 도움말 표면                     |
| Policy/Support  | 이용약관, 개인정보, 운영정책, 청소년 보호, 공지/지원 페이지   |

## 디자인 방향

GNS의 디자인은 일반적인 SaaS 대시보드보다 **게임 로비, 매치메이킹 콘솔, 임시 작전실**에 가깝습니다.

- 고대비 종이/잉크 계열 표면과 선명한 accent를 사용합니다.
- 카드, Sheet, Drawer, ActionSheet가 같은 토큰 언어를 공유합니다.
- 모바일은 데스크톱을 단순히 세로로 쌓지 않고, 검색/필터/멤버/방 정보 같은 보조 정보를 Sheet로 분리합니다.
- 버튼과 칩은 44px 터치 타깃을 기준으로 설계합니다.
- 디자인 핸드오프는 구현의 참고자료가 아니라 정합성 기준입니다.

## 저장소 구조

```text
.
├─ README.md                 # 프로젝트 소개 문서
├─ design-handoff/           # 디자인 핸드오프 원본 번들
└─ gns-app/                  # 실제 애플리케이션 모노레포
```

## 디자인 핸드오프

디자인 정본은 [`design-handoff`](./design-handoff)에 있습니다.

특히 아래 파일을 우선 확인합니다.

- [`design-handoff/docs/design/GNS Handoff.html`](./design-handoff/docs/design/GNS%20Handoff.html): 엔지니어 계약 문서
- [`design-handoff/docs/design/GNS Responsive Gap.html`](./design-handoff/docs/design/GNS%20Responsive%20Gap.html): 모바일/태블릿 갭 분석
- [`design-handoff/docs/design/GNS Prototype.html`](./design-handoff/docs/design/GNS%20Prototype.html): 클릭 가능한 프로토타입
- [`design-handoff/docs/02-build-order.md`](./design-handoff/docs/02-build-order.md): 구현 마일스톤과 acceptance criteria

## 애플리케이션

실제 구현은 [`gns-app`](./gns-app)에 있습니다.

```bash
cd gns-app
pnpm install
pnpm dev
```

기본 개발 서버:

- User App: `http://127.0.0.1:3000`
- Ops Console: `http://127.0.0.1:3001`

개발자 협업 규칙, 테스트 명령어, 패키지 구조는 [`gns-app/README.md`](./gns-app/README.md)를 확인하세요.

## 현재 상태

사용자 앱 데모는 디자인 정합성 100%를 목표로 단계적으로 고도화 중입니다. 현재 핵심 사용자 여정은 모바일, 태블릿, 데스크톱에서 자동화 테스트로 검증됩니다.

최근 기준:

- 전체 사용자 앱 디자인 정합성 추정치: `94 / 100`
- 주요 여정: Landing → Auth → Onboarding → Lobby → Room → Invite → Recap
- 검증: TypeScript, ESLint, Playwright responsive e2e

상세 진행률은 [`gns-app/docs/design-alignment-audit.md`](./gns-app/docs/design-alignment-audit.md)에 기록합니다.
