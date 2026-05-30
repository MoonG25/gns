# 00 · 프로덕트 개요

## GNS 한 문장

**지금 1시간 안에 같이 게임 할 사람 찾기.** 가입 없이 즉시 매칭, 모집 끝나도 24시간까지 함께 교신하는 임시 게임방 서비스.

## 핵심 가치

- **무가입에 가까운 즉시성** — Discord/Google/Steam OAuth 한 번이면 끝.
- **임시성** — 모든 방은 24시간 후 자동 종료. 누적/평가/친구 시스템 없음.
- **데스크탑 전용** — 모바일 미지원 (게이밍 컨텍스트가 데스크탑이기 때문).

## 주요 사용자 흐름

1. **랜딩** → OAuth → 약관 동의 → 온보딩 → 로비
2. **로비** → 게임/필터로 방 탐색 → 방 입장 OR 방 만들기
3. **방** → 채팅 (24h max) → 자연 종료 OR 방장이 종료 OR 강퇴
4. **프로필** → 활동 내역 / 차단 / 신고 / 계정 연결

## 핵심 엔티티 (자세히 `design/GNS Handoff.html` §1)

- `User` — 닉네임, providers, 차단·신고 카운터
- `Room` — 게임, 호스트, 멤버, state machine (recruiting → full → closed)
- `Message` — 방 채팅, append-only
- `Report` & `Sanction` — 신고 → 검토 → 제재
- `Announcement` & `Maintenance` — 운영 공지
- `SupportTicket` — 1:1 문의 + 제재 이의신청

## 두 개의 surface

| | URL | 사용자 | 권한 |
|---|---|---|---|
| **User App** | `gns.gg` | 일반 사용자 | 본인 + 방장 권한만 |
| **Ops Console** | `ops.gns.gg` | 내부 운영자 | L1 (모더레이터) / L2 (슈퍼바이저) / L3 (관리자) |

## 외부 의존성 (자세히 `design/GNS Handoff.html` §9)

- OAuth: Discord (주), Google, Steam
- 이메일: Resend / Postmark / SES 중 택1
- 게임 카탈로그: IGDB (158K+ 게임)
- 스토리지/CDN: S3 + CloudFront
- 관측성: Sentry

## 법적 요건

국내 서비스 의무 — 만 14세 미만 가입 차단, 청소년 보호 정책 표기, DPO 정보 게시, 접속 로그 3개월 보존. 자세한 표는 `design/GNS Handoff.html` §9 하단.

## 현재 상태

- ✓ 디자인 완결 — 90+ 아트보드 (User app 75+, Ops Console 8)
- ✓ P0 (런칭 필수) 15/15 · P1 (운영 안정화) 16/16 · P2 (완성도) 7/7
- ✓ 인터랙티브 프로토타입 (`design/GNS Prototype.html`)
- ✓ 엔지니어 계약 문서 (`design/GNS Handoff.html`)
- 🚧 코드 구현 — **여기부터 너의 일.**
