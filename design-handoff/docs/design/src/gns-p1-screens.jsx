// GNS — P1 Screens & Inline Components
// Companion to gns-p0-screens.jsx. Adds the P1 (operational stabilization)
// screens identified in "GNS Missing Screens.html".

// ═══════════════════════════════════════════════════════════════
// B. ONBOARDING SUB-STEPS
// ═══════════════════════════════════════════════════════════════

// ─── 알림 권한 요청 (Soft-ask) ────────────────────────────────────
function PushPermissionStep({ onAllow, onSkip }) {
  const examples = [
    { icon: '👋', t: '미아 님이 방에 들어왔어요',         w: '방금' },
    { icon: '⏰', t: '모집 마감 10분 전이에요',            w: '실시간' },
    { icon: '🚫', t: '방장이 당신을 강제퇴장했어요',       w: '즉시' },
  ];
  return (
    <div style={{ minHeight: '100vh', padding: '56px 24px', display: 'flex', justifyContent: 'center',
      background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div style={{ width: '100%', maxWidth: 520 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
          <MiniLogo size={32} />
          <div style={{ flex: 1 }}>
            <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.18em' }}>01 // ONBOARDING · STEP 3</div>
            <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 2 }}>거의 다 왔어요</div>
          </div>
          <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>3 / 4</div>
        </div>

        <h1 className="display" style={{ margin: '0 0 10px', fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          새로 들어왔을 때<br/>바로 알려드릴게요
        </h1>
        <p style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6, margin: '0 0 28px' }}>
          GNS는 1시간 안에 빠르게 매칭되기 때문에, <b style={{ color: 'var(--ink)' }}>방 입장 · 마감 임박 · 강퇴 같은 핵심 알림</b>은 브라우저 푸시로 받는 게 좋아요. 언제든 끌 수 있어요.
        </p>

        <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)', marginBottom: 20 }}>
          {examples.map((e, i) => (
            <div key={i} style={{
              padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12,
              borderBottom: i < examples.length - 1 ? '1px solid var(--line-3)' : 'none',
            }}>
              <div style={{ width: 32, height: 32, background: 'var(--paper-hi)', border: '1px solid var(--line-2)', display: 'grid', placeItems: 'center', fontSize: 16 }}>{e.icon}</div>
              <span style={{ flex: 1, fontSize: 13 }}>{e.t}</span>
              <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>{e.w}</span>
            </div>
          ))}
        </div>

        <div style={{ padding: 14, background: 'var(--paper-2)', display: 'flex', gap: 12, marginBottom: 24 }}>
          <span style={{ fontSize: 16, color: 'var(--ink-3)' }}>💡</span>
          <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>
            거부해도 됩니다. 사이트 내 알림과 이메일 요약(주간 1회)만으로도 충분해요. 나중에 마이페이지 → 알림에서 켤 수 있어요.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={onSkip}>나중에 → 건너뛰기</button>
          <button className="btn primary lg" style={{ flex: 1.4, justifyContent: 'center' }} onClick={onAllow}>알림 허용하기 →</button>
        </div>
        <div className="mono" style={{ marginTop: 12, fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em', textAlign: 'center', lineHeight: 1.6 }}>
          허용을 누르면 브라우저가 한 번 더 물어봐요<br/>거부하면 이메일로만 안내드릴게요
        </div>
      </div>
    </div>
  );
}

// ─── 관심 게임 선택 ──────────────────────────────────────────────
function InterestPickerStep({ onContinue, onSkip }) {
  // Surface a mini grid of games the user can prefer
  const games = ['VAL', 'LOL', 'OW2', 'CS2', 'APEX', 'PUBG', 'POE', 'MIN', 'TFT', 'STAR', 'DOTA', 'FIFA'];
  const selected = new Set(['VAL', 'LOL']);
  return (
    <div style={{ minHeight: '100vh', padding: '56px 24px', display: 'flex', justifyContent: 'center',
      background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div style={{ width: '100%', maxWidth: 640 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
          <MiniLogo size={32} />
          <div style={{ flex: 1 }}>
            <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.18em' }}>01 // ONBOARDING · STEP 4</div>
            <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 2 }}>마지막 단계예요</div>
          </div>
          <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>4 / 4</div>
        </div>

        <h1 className="display" style={{ margin: '0 0 10px', fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          주로 어떤 게임 하세요?
        </h1>
        <p style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6, margin: '0 0 24px' }}>
          관심 게임을 골라두면 로비에서 <b style={{ color: 'var(--ink)' }}>그 게임 방을 먼저</b> 보여드려요. 여러 개 선택 가능 · 언제든 변경 가능.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 28 }}>
          {games.map(g => {
            const on = selected.has(g);
            return (
              <div key={g} style={{
                padding: 14, cursor: 'pointer',
                border: on ? '1px solid var(--ink)' : '1px solid var(--line-2)',
                background: on ? 'var(--paper-hi)' : 'var(--paper)',
                display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center',
                position: 'relative',
              }}>
                {typeof GameCover !== 'undefined' && <GameCover game={g} w={48} h={48} />}
                <span className="caps mono" style={{ fontSize: 10, letterSpacing: '0.12em', color: on ? 'var(--ink)' : 'var(--ink-3)', fontWeight: on ? 600 : 400 }}>{g}</span>
                {on && (
                  <span style={{ position: 'absolute', top: 6, right: 6, width: 16, height: 16,
                    background: 'var(--accent)', color: 'var(--paper)',
                    display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 700 }}>✓</span>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em', flex: 1 }}>
            <b style={{ color: 'var(--ink)' }}>2개 선택됨</b> · 검색해서 다른 게임도 추가 가능
          </span>
          <button className="btn ghost" onClick={onSkip}>건너뛰기</button>
          <button className="btn primary lg" onClick={onContinue}>시작하기 →</button>
        </div>
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// C. LOBBY ADDITIONS
// ═══════════════════════════════════════════════════════════════

// ─── 비공개방 코드 입력 (Full screen) ────────────────────────────
function EnterByCodeScreen({ onSubmit, onCancel, code = ['A','3','K','7','Q','M'], state = 'idle' }) {
  // state: 'idle' | 'checking' | 'invalid' | 'expired'
  const stateConfig = {
    idle:     { tone: 'neutral', msg: '6자리 코드를 입력하세요', sub: '대소문자 구분 없음 · 알파벳/숫자' },
    checking: { tone: 'neutral', msg: '확인 중...',              sub: '0.8초 정도 걸려요' },
    invalid:  { tone: 'danger',  msg: '존재하지 않는 코드예요',   sub: '대소문자 무시 · 다시 확인해 주세요' },
    expired:  { tone: 'warn',    msg: '코드가 만료됐어요',        sub: '방이 폐쇄된 코드는 24h 후 무효 처리돼요' },
  };
  const s = stateConfig[state];
  return (
    <div style={{ minHeight: '100vh', padding: 40, display: 'flex', justifyContent: 'center', alignItems: 'center',
      background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div style={{ width: '100%', maxWidth: 520, textAlign: 'center' }}>
        <div className="caps mono" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.22em', marginBottom: 18 }}>
          ROOM // ENTER BY CODE
        </div>

        <h1 className="display" style={{ margin: '0 0 10px', fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em' }}>
          비공개방 입장
        </h1>
        <p style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6, margin: '0 0 32px' }}>
          방장에게 받은 <b style={{ color: 'var(--ink)' }}>6자리 코드</b>를 입력하면 바로 들어가요.<br/>
          공유 링크로 받은 경우 자동으로 채워져요.
        </p>

        {/* Code boxes */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 16 }}>
          {code.map((c, i) => (
            <div key={i} style={{
              width: 56, height: 72,
              border: state === 'invalid' ? '2px solid var(--danger)' :
                      state === 'expired' ? '2px solid var(--warn)' :
                      i === code.length - 1 && state === 'idle' ? '2px solid var(--ink)' : '1px solid var(--line)',
              background: 'var(--paper-hi)',
              display: 'grid', placeItems: 'center',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700, fontSize: 32, letterSpacing: '-0.02em',
              color: c ? 'var(--ink)' : 'var(--ink-4)',
            }}>{c || '·'}</div>
          ))}
        </div>

        {/* State message */}
        <div style={{ minHeight: 36, marginBottom: 24 }}>
          <div className="mono" style={{ fontSize: 11, color: s.tone === 'danger' ? 'var(--danger)' :
            s.tone === 'warn' ? 'var(--warn)' : 'var(--ink-2)', letterSpacing: '0.08em', fontWeight: 600 }}>
            {state === 'checking' && <span className="pulse" style={{ marginRight: 6 }}>●</span>}
            {s.msg}
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>{s.sub}</div>
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 28 }}>
          <button className="btn ghost" onClick={onCancel}>취소</button>
          <button className="btn primary lg" disabled={state === 'checking'} onClick={onSubmit}>
            {state === 'invalid' || state === 'expired' ? '다시 시도' : '입장하기 →'}
          </button>
        </div>

        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em', lineHeight: 1.6 }}>
          ⌘V 로 클립보드에서 6자리 자동 추출 · 36진법 6자리 = 21억 조합
        </div>
      </div>
    </div>
  );
}

// ─── 로비 공지 / 이벤트 배너 변종 ─────────────────────────────────
function LobbyBannerVariants() {
  // Show 3 banner kinds stacked, with a label per variant
  return (
    <div style={{ padding: 32, background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div className="caps mono" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', marginBottom: 8 }}>LOBBY // ANNOUNCEMENT BANNERS</div>
      <h2 className="display" style={{ margin: '0 0 24px', fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>3가지 톤의 로비 배너</h2>

      {/* Info / Announcement */}
      <BannerLabel label="INFO · 일반 공지" />
      <div style={{ background: 'var(--paper-hi)', border: '1px solid var(--ink)', padding: '14px 18px',
        display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
        <span className="mono" style={{ fontSize: 9, color: 'var(--accent)', letterSpacing: '0.16em', fontWeight: 700,
          padding: '2px 6px', background: 'color-mix(in srgb, var(--accent) 10%, transparent)' }}>NEW</span>
        <span style={{ fontSize: 13, fontWeight: 600, flex: 1 }}>매칭 알고리즘 v2 적용 안내 — 6월 1일 새벽 3시</span>
        <span style={{ color: 'var(--ink-3)', cursor: 'pointer' }}>자세히 →</span>
        <span style={{ color: 'var(--ink-3)', cursor: 'pointer' }}>×</span>
      </div>

      {/* Warning / Maintenance preview */}
      <BannerLabel label="WARN · 점검 예고" />
      <div style={{ background: 'color-mix(in srgb, var(--warn) 8%, var(--paper-hi))', border: '1px solid var(--warn)',
        padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
        <span style={{ color: 'var(--warn)', fontSize: 14, fontWeight: 700 }}>⚠</span>
        <span style={{ fontSize: 13, fontWeight: 600, flex: 1 }}>
          <b>점검 예정 · 6월 1일 03:00-06:00</b> · 모집 중인 방의 채팅은 읽기만 가능해요
        </span>
        <span className="mono" style={{ fontSize: 10, color: 'var(--warn)', fontWeight: 600, letterSpacing: '0.08em' }}>D-5</span>
        <span style={{ color: 'var(--ink-3)', cursor: 'pointer' }}>×</span>
      </div>

      {/* Event / Promotion */}
      <BannerLabel label="EVENT · 이벤트 / 프로모션" />
      <div style={{ background: 'var(--ink)', color: 'var(--paper)', padding: '16px 20px',
        display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
        <div style={{ width: 36, height: 36, background: 'var(--accent)', display: 'grid', placeItems: 'center',
          fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18 }}>5</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 2 }}>여름 5스택 챌린지</div>
          <div className="mono" style={{ fontSize: 10, color: 'rgba(250,250,250,0.6)', letterSpacing: '0.04em' }}>
            7월 한 달간 5명 매칭 성공시 배지 · 7월 31일까지
          </div>
        </div>
        <button className="btn primary" style={{ background: 'var(--accent)', borderColor: 'var(--accent)' }}>참여하기 →</button>
        <span style={{ color: 'rgba(250,250,250,0.5)', cursor: 'pointer' }}>×</span>
      </div>

      {/* Compact collapsed */}
      <BannerLabel label="COLLAPSED · 접힌 상태" />
      <div style={{ background: 'var(--paper-2)', border: '1px solid var(--line-2)', padding: '8px 14px',
        display: 'flex', alignItems: 'center', gap: 10 }}>
        <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>공지 2건 · 점검 1건</span>
        <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--ink-2)', cursor: 'pointer' }}>모두 보기 ↓</span>
      </div>
    </div>
  );
}
function BannerLabel({ label }) {
  return <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.18em', marginBottom: 6 }}>{label}</div>;
}


// ═══════════════════════════════════════════════════════════════
// D. ROOM ADDITIONS
// ═══════════════════════════════════════════════════════════════

// ─── 재입장 / 리커넥트 오버레이 ──────────────────────────────────
function ReconnectingOverlay() {
  // Designed as a blur overlay on top of the room
  return (
    <div style={{ position: 'relative', minHeight: '100%', padding: 0,
      background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>

      {/* Faux room behind */}
      <div style={{ padding: 32, opacity: 0.35, filter: 'blur(2px)', pointerEvents: 'none' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20 }}>
          <div className="surface" style={{ padding: 16, height: 400 }}>
            <div className="caps mono" style={{ fontSize: 10, marginBottom: 12 }}>멤버 3/5</div>
            {['미아', '레오', '주니'].map((m, i) => (
              <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid var(--line-3)',
                display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 24, height: 24, background: 'var(--ink)' }}/>
                <span>{m}</span>
              </div>
            ))}
          </div>
          <div className="surface" style={{ padding: 16, height: 400 }}>
            <div className="caps mono" style={{ fontSize: 10, marginBottom: 12 }}>채팅 (47건)</div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center',
        background: 'rgba(244,244,245,0.7)', backdropFilter: 'blur(4px)' }}>
        <div className="surface" style={{ padding: '32px 36px', textAlign: 'center', minWidth: 360,
          border: '1px solid var(--ink)', background: 'var(--paper-hi)' }}>
          <div className="caps mono" style={{ fontSize: 10, color: 'var(--accent)', letterSpacing: '0.18em', marginBottom: 14 }}>
            <span className="pulse" style={{ marginRight: 6 }}>●</span>
            ROOM // RECONNECTING
          </div>
          <h2 className="display" style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 700, letterSpacing: '-0.01em' }}>
            연결이 잠시 끊겼어요
          </h2>
          <p style={{ fontSize: 12, color: 'var(--ink-2)', margin: '0 0 18px', lineHeight: 1.55 }}>
            자동으로 다시 연결하고 있어요. 채팅 누락분은 복구돼요.<br/>10초 이상 걸리면 새로고침을 권유드릴게요.
          </p>

          {/* Progress dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 18 }}>
            {[0,1,2,3,4].map(i => (
              <div key={i} style={{ width: 8, height: 8,
                background: i < 3 ? 'var(--ink)' : 'var(--ink-soft, var(--line-2))',
                animation: i === 2 ? 'pulse 1.5s ease-in-out infinite' : 'none' }}/>
            ))}
          </div>

          <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em', marginBottom: 14 }}>
            마지막 메시지 · 13:42:18 · 누락 추정 0건
          </div>

          <button className="btn ghost sm">새로고침</button>
        </div>
      </div>
    </div>
  );
}

// ─── 채팅 메시지 신고 (Contextual + Form) ──────────────────────
function ChatMessageReportInline() {
  return (
    <div style={{ padding: 32, background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div className="caps mono" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', marginBottom: 8 }}>CHAT // MESSAGE REPORT</div>
      <h2 className="display" style={{ margin: '0 0 24px', fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>
        특정 메시지를 신고할 수 있게
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'flex-start' }}>
        {/* Left: message stream */}
        <div className="surface" style={{ padding: 16 }}>
          <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.12em', marginBottom: 12 }}>채팅 로그</div>
          {[
            { t: '13:08', u: '미아', text: '플5 이상이면 듀오 가능?' },
            { t: '13:09', u: '레오', text: 'ㅇㅇ 가능' },
            { t: '13:10', u: 'OP_PRO', text: '계정 빌려드림 디스코드로 dm 주삼', flagged: true },
            { t: '13:11', u: '미아', text: '???' },
            { t: '13:12', u: '레오', text: '신고 박아야겠다' },
          ].map((m, i) => (
            <div key={i} style={{
              padding: '8px 10px', marginBottom: 4,
              background: m.flagged ? 'color-mix(in srgb, var(--danger) 6%, transparent)' : 'transparent',
              borderLeft: m.flagged ? '2px solid var(--danger)' : '2px solid transparent',
              position: 'relative', display: 'flex', gap: 10, alignItems: 'flex-start',
            }}>
              <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em', minWidth: 36 }}>{m.t}</span>
              <span style={{ fontSize: 11, fontWeight: 600, minWidth: 60 }}>{m.u}</span>
              <span style={{ flex: 1, fontSize: 12 }}>{m.text}</span>
              {m.flagged && (
                <div style={{ position: 'absolute', top: -2, right: 4 }}>
                  <button style={{ appearance: 'none', border: '1px solid var(--ink-3)', background: 'var(--paper)',
                    padding: '2px 6px', fontFamily: 'inherit', fontSize: 10, cursor: 'pointer' }}>⋯</button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right: context menu (inline) */}
        <div style={{ position: 'relative' }}>
          <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.18em', marginBottom: 6 }}>
            메시지 우측 ⋯ 클릭 →
          </div>
          <div className="surface" style={{ width: '100%', overflow: 'hidden',
            boxShadow: '0 12px 40px color-mix(in srgb, var(--ink) 18%, transparent)' }}>
            {[
              { icon: '👁', t: '메시지 숨기기', sub: '나만 안 보이게', danger: false },
              { icon: '🚩', t: '이 메시지 신고', sub: '내용이 운영팀에게 전달돼요', danger: false },
              { icon: '🚫', t: 'OP_PRO 차단', sub: '같은 방 / 다른 방 모두 안 보임', danger: true },
              { icon: '📋', t: '복사', sub: '메시지 내용만', danger: false },
            ].map((it, i) => (
              <div key={i} style={{
                padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10,
                borderBottom: i < 3 ? '1px solid var(--line-3)' : 'none',
                cursor: 'pointer',
                background: i === 1 ? 'var(--paper-hi)' : 'transparent',
              }}>
                <span style={{ fontSize: 14 }}>{it.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: it.danger ? 'var(--danger)' : 'var(--ink)' }}>{it.t}</div>
                  <div className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.04em', marginTop: 2 }}>{it.sub}</div>
                </div>
                {i === 1 && <span style={{ color: 'var(--accent)', fontSize: 11 }}>→</span>}
              </div>
            ))}
          </div>

          <div className="mono" style={{ marginTop: 18, fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em', lineHeight: 1.6 }}>
            · 유저 신고와 분리해 <b style={{ color: 'var(--ink)' }}>특정 메시지 신고</b>가 가능<br/>
            · 신고 즉시 메시지 스냅샷 + 앞뒤 8개 메시지 컨텍스트 자동 첨부<br/>
            · 운영팀 검토 결과는 알림으로 전달
          </div>
        </div>
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// E. PROFILE ADDITIONS — Activity Tab & Linked Games card
// ═══════════════════════════════════════════════════════════════

// ─── 활동 내역 탭 ────────────────────────────────────────────────
function ActivityHistoryTab() {
  const hosted = [
    { t: '발로 듀오 구해요 플5+', g: 'VAL', when: '2026-05-26 12:42', m: '3/5', s: '진행 중' },
    { t: '롤 칼바람 같이 할 사람', g: 'LOL', when: '2026-05-24 21:08', m: '5/5', s: '모집 완료 · 24h 종료' },
    { t: '디아블로 균열 4인',     g: 'POE', when: '2026-05-21 19:12', m: '4/4', s: '24h 자동 종료' },
  ];
  const joined = [
    { t: '오버워치 경쟁전 5스택', g: 'OW2', host: '레오', when: '2026-05-25 22:14', s: '완료' },
    { t: 'CS2 매치메이킹',         g: 'CS2', host: '주니', when: '2026-05-23 20:30', s: '완료' },
    { t: '미니크래프트 서버',       g: 'MIN', host: '미아', when: '2026-05-20 14:05', s: '강퇴됨', danger: true },
    { t: 'APEX 트리오',            g: 'APEX', host: '호두', when: '2026-05-18 23:22', s: '완료' },
  ];
  return (
    <div>
      {typeof SectionTitle !== 'undefined'
        ? <SectionTitle ix="07" title="활동 내역" meta="참여한 방 · 호스팅한 방" />
        : <h2>활동 내역</h2>}

      {/* Quick stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 20 }}>
        {[
          { l: '참여한 방',    v: 14 },
          { l: '호스팅한 방',  v: 3 },
          { l: '총 매칭 시간', v: '38h' },
          { l: '평균 멤버',    v: '4.2' },
        ].map((s, i) => (
          <div key={i} className="surface" style={{ padding: 14 }}>
            <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.14em' }}>{s.l}</div>
            <div className="display tnum" style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', marginTop: 4 }}>{s.v}</div>
          </div>
        ))}
      </div>

      {/* Hosted */}
      <div className="surface" style={{ padding: 20, marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: 12 }}>
          <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.14em' }}>내가 만든 방</div>
          <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)' }}>최근 3개 · 전체 →</span>
        </div>
        {hosted.map((r, i) => (
          <div key={i} style={{ padding: '12px 0',
            borderBottom: i < hosted.length - 1 ? '1px solid var(--line-3)' : 'none',
            display: 'flex', alignItems: 'center', gap: 12 }}>
            {typeof GameCover !== 'undefined' && <GameCover game={r.g} w={36} h={36} />}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{r.t}</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2, letterSpacing: '0.04em' }}>
                {r.when} · {r.m} 멤버
              </div>
            </div>
            <span className="mono" style={{ fontSize: 10, color: r.s.includes('진행') ? 'var(--success)' : 'var(--ink-3)', letterSpacing: '0.06em', fontWeight: 600 }}>
              {r.s}
            </span>
            <button className="btn ghost sm" style={{ fontSize: 11 }}>다시 만들기 ↻</button>
          </div>
        ))}
      </div>

      {/* Joined */}
      <div className="surface" style={{ padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: 12 }}>
          <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.14em' }}>참여한 방</div>
          <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)' }}>최근 4개 · 전체 →</span>
        </div>
        {joined.map((r, i) => (
          <div key={i} style={{ padding: '12px 0',
            borderBottom: i < joined.length - 1 ? '1px solid var(--line-3)' : 'none',
            display: 'flex', alignItems: 'center', gap: 12 }}>
            {typeof GameCover !== 'undefined' && <GameCover game={r.g} w={36} h={36} />}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{r.t}</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2, letterSpacing: '0.04em' }}>
                방장 {r.host} · {r.when}
              </div>
            </div>
            <span className="mono" style={{ fontSize: 10, color: r.danger ? 'var(--danger)' : 'var(--ink-3)', letterSpacing: '0.06em', fontWeight: r.danger ? 600 : 400,
              padding: r.danger ? '2px 6px' : 0,
              border: r.danger ? '1px solid var(--danger)' : 'none' }}>
              {r.s}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 연결된 게임 계정 카드 (Account tab section) ─────────────────
function LinkedGamesSection() {
  const games = [
    { name: 'STEAM',      id: '76561198xxxxxxxxx', show: true,  ver: true,  ico: '🎮' },
    { name: 'RIOT',       id: 'leo#KR1',          show: false, ver: true,  ico: 'R' },
    { name: 'BATTLE.NET', id: null,               show: null,  ver: null,  ico: 'B' },
  ];
  return (
    <div className="surface" style={{ padding: 20 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: 12 }}>
        <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.14em' }}>연결된 게임 ID</div>
        <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)' }}>
          같은 방 멤버에게만 보임
        </span>
      </div>
      {games.map((g, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '40px 1fr auto auto',
          gap: 12, alignItems: 'center',
          padding: '12px 14px',
          border: '1px solid var(--line-2)', background: 'var(--paper-hi)',
          marginBottom: i < games.length - 1 ? 6 : 0,
        }}>
          <div style={{ width: 32, height: 32, display: 'grid', placeItems: 'center',
            background: 'var(--paper-2)', fontSize: 16 }}>{g.ico}</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
              {g.name}
              {g.ver && <span className="mono" style={{ fontSize: 9, color: 'var(--success)', letterSpacing: '0.1em',
                padding: '1px 5px', background: 'color-mix(in srgb, var(--success) 12%, transparent)' }}>✓ 인증됨</span>}
            </div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>
              {g.id || '연결되지 않음'}
            </div>
          </div>
          {g.id && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>{g.show ? '공개' : '비공개'}</span>
              <div style={{
                width: 28, height: 16, borderRadius: 8, background: g.show ? 'var(--success)' : 'var(--paper-2)',
                position: 'relative', border: '1px solid var(--line-2)',
              }}>
                <div style={{ position: 'absolute', top: 1, left: g.show ? 13 : 1, width: 12, height: 12,
                  background: 'var(--paper)', boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }}/>
              </div>
            </div>
          )}
          {g.id
            ? <button className="btn ghost sm" style={{ fontSize: 11 }}>해제</button>
            : <button className="btn sm" style={{ fontSize: 11 }}>+ 연결</button>}
        </div>
      ))}
      <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em', marginTop: 12, lineHeight: 1.6 }}>
        · 인증된 ID는 사칭 방지를 위해 변경 불가<br/>
        · 공개로 설정해도 <b style={{ color: 'var(--ink)' }}>같은 방 멤버</b>에게만 보임 (로비/검색에는 절대 노출되지 않음)
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// F. PUBLIC OPS — Announcements & Support
// ═══════════════════════════════════════════════════════════════

// ─── 공지사항 목록 ───────────────────────────────────────────────
function AnnouncementsListScreen({ onOpen, onClose }) {
  const items = [
    { d: '2026-05-20', t: '14세 미만 보호 정책 강화',         k: 'policy', kr: '정책' },
    { d: '2026-05-18', t: '신고 평균 처리 시간 6h 달성 안내',  k: 'event',  kr: '이벤트' },
    { d: '2026-05-15', t: '여름 5스택 챌린지 시작',           k: 'event',  kr: '이벤트' },
    { d: '2026-05-08', t: '매칭 알고리즘 v2 적용 예고',        k: 'patch',  kr: '업데이트', highlight: true },
    { d: '2026-04-25', t: '점검 안내 · 4월 28일 03시-05시',   k: 'maint',  kr: '점검' },
    { d: '2026-04-15', t: '약관 개정 안내 (v1.0)',            k: 'policy', kr: '정책' },
    { d: '2026-04-02', t: '비공개방 코드 시스템 도입',         k: 'patch',  kr: '업데이트' },
  ];
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div style={{ maxWidth: 880, margin: '0 auto', padding: '48px 40px 80px' }}>
        <div style={{ borderTop: '2px solid var(--ink)', paddingTop: 14, display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 28 }}>
          <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.18em' }}>
            <b style={{ color: 'var(--ink)' }}>OPS · 01</b> · ANNOUNCEMENTS
          </div>
          <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>
            총 {items.length}건
          </span>
        </div>

        <h1 className="display" style={{ margin: '0 0 8px', fontSize: 40, fontWeight: 700, letterSpacing: '-0.02em' }}>
          공지사항
        </h1>
        <p style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6, margin: '0 0 28px', maxWidth: 540 }}>
          서비스 운영 · 정책 개정 · 점검 · 업데이트 · 이벤트 공지가 모두 모이는 단일 채널이에요.
        </p>

        {/* Filter chips */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 18 }}>
          {[
            { l: '전체', a: true },
            { l: '업데이트', a: false },
            { l: '정책', a: false },
            { l: '점검', a: false },
            { l: '이벤트', a: false },
          ].map(c => (
            <span key={c.l} className="chip" style={{
              background: c.a ? 'var(--ink)' : 'var(--paper-hi)',
              color: c.a ? 'var(--paper)' : 'var(--ink)',
              borderColor: c.a ? 'var(--ink)' : 'var(--line-2)',
            }}>{c.l}</span>
          ))}
        </div>

        <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)' }}>
          {items.map((a, i) => (
            <button key={i} onClick={onOpen} style={{
              appearance: 'none', width: '100%', textAlign: 'left', fontFamily: 'inherit',
              border: 'none', cursor: 'pointer',
              padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14,
              borderBottom: i < items.length - 1 ? '1px solid var(--line-3)' : 'none',
              background: a.highlight ? 'color-mix(in srgb, var(--accent) 4%, var(--paper))' : 'var(--paper)',
            }}>
              <span className="mono caps" style={{ fontSize: 9, letterSpacing: '0.14em',
                padding: '3px 7px', minWidth: 60, textAlign: 'center',
                background: a.k === 'policy' ? 'var(--ink)' :
                            a.k === 'maint'  ? 'var(--warn)' :
                            a.k === 'patch'  ? 'var(--accent)' :
                            'var(--paper-2)',
                color: a.k === 'patch' || a.k === 'policy' ? 'var(--paper)' :
                       a.k === 'maint' ? 'var(--ink)' : 'var(--ink-2)',
                fontWeight: 600,
              }}>{a.kr}</span>
              <span style={{ fontSize: 14, fontWeight: a.highlight ? 600 : 500, flex: 1 }}>{a.t}</span>
              {a.highlight && <span className="mono" style={{ fontSize: 9, color: 'var(--accent)', letterSpacing: '0.12em', fontWeight: 700,
                padding: '1px 5px', border: '1px solid var(--accent)' }}>NEW</span>}
              <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>{a.d}</span>
              <span style={{ color: 'var(--ink-3)', fontSize: 14 }}>→</span>
            </button>
          ))}
        </div>

        <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
          <button className="btn ghost" onClick={onClose}>← 닫기</button>
          <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>RSS 구독 · 이메일 요약</span>
        </div>
      </div>
    </div>
  );
}

// ─── 공지사항 상세 ───────────────────────────────────────────────
function AnnouncementDetailScreen({ onClose }) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '48px 40px 80px' }}>
        <div style={{ borderTop: '2px solid var(--ink)', paddingTop: 14, display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24 }}>
          <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.18em' }}>
            ANNOUNCEMENTS / A-0091
          </div>
          <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>
            2026-05-08 발행 · 1,847 viewed
          </span>
        </div>

        <span className="mono caps" style={{ fontSize: 10, color: 'var(--paper)', background: 'var(--accent)',
          padding: '3px 8px', letterSpacing: '0.14em', fontWeight: 700 }}>업데이트</span>

        <h1 className="display" style={{ margin: '14px 0 12px', fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
          매칭 알고리즘 v2 적용 예고
        </h1>
        <p style={{ fontSize: 15, color: 'var(--ink-2)', lineHeight: 1.65, margin: '0 0 28px' }}>
          6월 1일 새벽 3시부터 매칭 알고리즘이 v2로 업데이트돼요. 같은 게임 · 비슷한 시간대 활동 패턴을 가진 사람을 우선 추천해, 빈 자리 채우는 시간이 평균 40% 줄어들 거예요.
        </p>

        <div style={{ borderTop: '1px solid var(--line-2)', paddingTop: 24, fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.7 }}>
          <h3 className="display" style={{ fontSize: 18, fontWeight: 700, margin: '0 0 8px' }}>달라지는 점</h3>
          <ul style={{ margin: '0 0 24px', paddingLeft: 20 }}>
            <li><b style={{ color: 'var(--ink)' }}>로비 추천 순서 개선</b> — 자주 함께 한 멤버, 비슷한 활동 시간대 우선</li>
            <li><b style={{ color: 'var(--ink)' }}>관심 게임 가중치</b> — 마이페이지에 설정한 관심 게임이 상위 노출</li>
            <li><b style={{ color: 'var(--ink)' }}>모집 마감 임박 부스트</b> — 마감 임박 방이 자동으로 상단으로 올라옴</li>
          </ul>

          <h3 className="display" style={{ fontSize: 18, fontWeight: 700, margin: '0 0 8px' }}>유지되는 점</h3>
          <ul style={{ margin: '0 0 24px', paddingLeft: 20 }}>
            <li>기존 방의 코드 / 멤버 / 채팅은 그대로 유지</li>
            <li>필터/검색은 동일하게 작동</li>
            <li>알고리즘 비활성화 옵션 제공 예정 (마이페이지 → 설정)</li>
          </ul>

          <div className="surface-hi" style={{ padding: 16, background: 'color-mix(in srgb, var(--warn) 6%, var(--paper-hi))', border: '1px solid var(--warn)' }}>
            <div className="caps mono" style={{ fontSize: 10, color: 'var(--warn)', letterSpacing: '0.14em', marginBottom: 6 }}>점검 안내</div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.55 }}>
              적용을 위해 <b style={{ color: 'var(--ink)' }}>6월 1일 03:00-06:00 (KST)</b> 3시간 점검 예정이에요. 점검 중에는 새 방 생성과 코드 입장이 불가하고, 모집 중인 방의 채팅은 읽기만 가능해요.
            </p>
          </div>
        </div>

        <div style={{ marginTop: 32, paddingTop: 24, borderTop: '2px solid var(--ink)',
          display: 'flex', alignItems: 'center', gap: 10 }}>
          <button className="btn ghost" onClick={onClose}>← 목록으로</button>
          <button className="btn ghost">⬇ PDF 저장</button>
          <span style={{ marginLeft: 'auto' }} className="mono">
            <span style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>도움이 됐나요?</span>
            <button className="btn ghost sm" style={{ marginLeft: 8 }}>👍 142</button>
            <button className="btn ghost sm" style={{ marginLeft: 4 }}>👎 3</button>
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── 고객 지원 / 1:1 문의 ────────────────────────────────────────
function SupportContactScreen({ onClose }) {
  const categories = [
    { i: '01', t: '계정 / 로그인', d: '로그인 실패 · 계정 복구 · 소셜 연결 문제' },
    { i: '02', t: '제재 이의신청', d: '경고 / 정지 결정에 대한 재검토 요청', danger: true },
    { i: '03', t: '버그 / 오류',  d: '예상과 다르게 동작하는 부분' },
    { i: '04', t: '서비스 문의',  d: '운영 / 정책 / 기능에 대한 질문' },
    { i: '05', t: '기타',         d: '위에 해당하지 않는 모든 문의' },
  ];
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '48px 40px 80px' }}>
        <div style={{ borderTop: '2px solid var(--ink)', paddingTop: 14, display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24 }}>
          <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.18em' }}>
            <b style={{ color: 'var(--ink)' }}>OPS · 02</b> · SUPPORT
          </div>
          <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>
            평균 응답 6h · 평일 KST
          </span>
        </div>

        <h1 className="display" style={{ margin: '0 0 8px', fontSize: 40, fontWeight: 700, letterSpacing: '-0.02em' }}>
          어떻게 도와드릴까요?
        </h1>
        <p style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6, margin: '0 0 28px' }}>
          신고와는 다른 채널입니다. 결제 · 계정 복구 · 버그 · 제재 이의신청은 여기서 받아요.
        </p>

        {/* Category buttons */}
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em', marginBottom: 10 }}>
          1 · 문의 종류
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 24 }}>
          {categories.map(c => (
            <div key={c.i} style={{
              padding: 14, cursor: 'pointer',
              border: c.danger ? '1px solid var(--danger)' : '1px solid var(--line-2)',
              background: 'var(--paper)',
            }}>
              <div className="caps mono" style={{ fontSize: 9, color: c.danger ? 'var(--danger)' : 'var(--ink-3)', letterSpacing: '0.14em', marginBottom: 4 }}>{c.i} //</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: c.danger ? 'var(--danger)' : 'var(--ink)' }}>{c.t}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2, lineHeight: 1.5 }}>{c.d}</div>
            </div>
          ))}
        </div>

        {/* Form fields */}
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em', marginBottom: 10 }}>
          2 · 내용
        </div>
        <div className="surface" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
          <div>
            <Label>제목</Label>
            <div className="input">한 줄로 요약해 주세요</div>
          </div>
          <div>
            <Label>상세 설명</Label>
            <div className="input" style={{ minHeight: 100 }}>
              언제, 어떤 상황에서, 무엇이 예상과 달랐는지 적어주세요. 스크린샷이나 방 코드를 함께 알려주시면 빠르게 처리됩니다.
            </div>
          </div>
          <div>
            <Label>첨부 파일 <span style={{ color: 'var(--ink-3)', fontWeight: 400, fontSize: 10 }}>(선택 · 최대 5MB)</span></Label>
            <div className="input" style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--ink-3)' }}>
              <span>📎</span>
              <span>파일을 끌어다 놓거나 클릭해서 선택</span>
            </div>
          </div>
        </div>

        <div className="surface-hi" style={{ padding: 14, display: 'flex', gap: 12, alignItems: 'flex-start',
          background: 'color-mix(in srgb, var(--accent) 4%, var(--paper-hi))', border: '1px solid var(--line-2)', marginBottom: 24 }}>
          <span style={{ color: 'var(--ink-3)', fontSize: 14 }}>💡</span>
          <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.55 }}>
            많은 문의는 <b style={{ color: 'var(--ink)' }}>약관 · 도움말 → 자주 묻는 질문</b>에서 즉시 답을 찾을 수 있어요.
            먼저 검색해 보시면 빠르게 해결되실 수 있습니다.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button className="btn ghost" onClick={onClose}>← 돌아가기</button>
          <span className="mono" style={{ flex: 1, fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em', lineHeight: 1.55 }}>
            접수 후 <b style={{ color: 'var(--ink)' }}>이메일</b>로 안내드려요<br/>평균 응답 시간 6시간 (평일 기준)
          </span>
          <button className="btn primary lg">문의 보내기 →</button>
        </div>
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// G. NOTIFICATIONS
// ═══════════════════════════════════════════════════════════════

// ─── 빈 알림 패널 ────────────────────────────────────────────────
function NotifPanelEmpty() {
  return (
    <div className="surface notch" style={{ width: 360 }}>
      <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--line-2)', display: 'flex', alignItems: 'center' }}>
        <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.16em' }}>알림</div>
      </div>
      <div style={{ padding: '48px 24px', textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, border: '2px dashed var(--ink-4)', margin: '0 auto 16px',
          display: 'grid', placeItems: 'center', fontSize: 24, color: 'var(--ink-4)' }}>∅</div>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>아직 알림이 없어요</div>
        <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>
          방에 들어가거나, 방장이 되면<br/>
          여기서 입장 · 마감 · 강퇴 알림을 받아요.
        </div>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em', marginTop: 16 }}>
          알림은 최근 30일간 보관됩니다
        </div>
      </div>
    </div>
  );
}

// ─── 신고 처리 결과 알림 (Item) ──────────────────────────────────
function ResolvedNotifPanel() {
  // Show a panel that's all "resolved" status notifications
  const items = [
    { state: 'completed', t: '신고하신 건이 처리됐어요', sub: 'OP_PRO · 7일 정지 · 30분 전', kind: 'success' },
    { state: 'reviewing', t: '신고 검토 중이에요',       sub: 'R-4419 · 평균 6시간 내 완료 · 2시간 전' },
    { state: 'received',  t: '신고가 접수됐어요',         sub: 'R-4421 · 운영팀이 우선 검토 · 3시간 전' },
    { state: 'rejected',  t: '신고가 반려됐어요',         sub: '근거 불충분 · 사유 확인 → · 1일 전', kind: 'warn' },
  ];
  return (
    <div className="surface notch" style={{ width: 380 }}>
      <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--line-2)', display: 'flex', alignItems: 'center' }}>
        <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.16em' }}>알림 · 신고 결과</div>
        <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)' }}>4건</span>
      </div>
      <div>
        {items.map((n, i) => (
          <div key={i} style={{
            padding: '14px', display: 'flex', gap: 12, borderBottom: i < items.length - 1 ? '1px solid var(--line-3)' : 'none',
          }}>
            {/* Status circle */}
            <div style={{ width: 28, height: 28, flexShrink: 0,
              background: n.kind === 'success' ? 'color-mix(in srgb, var(--success) 12%, transparent)' :
                          n.kind === 'warn'    ? 'color-mix(in srgb, var(--warn) 12%, transparent)' :
                          'var(--paper-2)',
              color: n.kind === 'success' ? 'var(--success)' :
                     n.kind === 'warn'    ? 'var(--warn)' : 'var(--ink-2)',
              display: 'grid', placeItems: 'center', fontSize: 13, fontWeight: 700,
            }}>{n.kind === 'success' ? '✓' :
                n.kind === 'warn' ? '✕' :
                n.state === 'reviewing' ? <span className="pulse">●</span> :
                '🚩'}</div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3, marginBottom: 2 }}>{n.t}</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em' }}>{n.sub}</div>
            </div>

            <span className="mono caps" style={{
              fontSize: 9, padding: '2px 6px', letterSpacing: '0.1em', height: 'fit-content',
              background: n.state === 'completed' ? 'var(--success)' :
                          n.state === 'reviewing' ? 'color-mix(in srgb, var(--accent) 14%, transparent)' :
                          n.state === 'rejected'  ? 'var(--paper-2)' :
                          'color-mix(in srgb, var(--warn) 14%, transparent)',
              color: n.state === 'completed' ? 'var(--paper)' :
                     n.state === 'reviewing' ? 'var(--accent)' :
                     n.state === 'rejected'  ? 'var(--ink-3)' :
                     'var(--warn)',
              fontWeight: 600,
            }}>
              {n.state === 'completed' ? '처리됨' :
               n.state === 'reviewing' ? '검토중' :
               n.state === 'rejected'  ? '반려' : '접수'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// H. ERROR EDGE
// ═══════════════════════════════════════════════════════════════

// ─── 차단된 사용자 방 입장 시도 ──────────────────────────────────
function BlockedEntryScreen({ onLobby }) {
  return (
    <ErrorPageWithChildren
      shape="torus"
      code="ROOM // CANNOT ENTER"
      glyph="∅"
      title="입장할 수 없는 방이에요"
      sub="이 방에는 들어갈 수 없어요. 자세한 사유는 운영정책을 참고해 주세요."
      actions={<>
        <button className="btn ghost">운영정책 보기</button>
        <button className="btn primary" onClick={onLobby}>로비로 돌아가기</button>
      </>}
    >
      <div className="surface" style={{ padding: 16, maxWidth: 440, width: '100%', textAlign: 'left' }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em', lineHeight: 1.7 }}>
          · 다음 중 하나의 이유일 수 있어요<br/>
          · 차단 사실 자체는 양쪽 모두에게 공개되지 않아요<br/>
          · 신고가 필요하다면 우측 하단 [신고] 또는 운영 문의로
        </div>
      </div>
    </ErrorPageWithChildren>
  );
}

// ─── Rate limit / 너무 많은 요청 ─────────────────────────────────
function RateLimitScreen({ onRetry, onLobby }) {
  return (
    <ErrorPageWithChildren
      shape="octa"
      code="API // TOO MANY REQUESTS · 429"
      glyph="⏱"
      title="잠시만 천천히"
      sub="짧은 시간 안에 너무 많이 시도했어요. 어뷰즈 방지를 위한 자동 제한이에요."
      actions={<>
        <button className="btn ghost" onClick={onLobby}>로비로</button>
        <button className="btn primary" disabled>약 0:42 후 다시 시도</button>
      </>}
    >
      <div className="surface" style={{ padding: 16, maxWidth: 460, width: '100%', textAlign: 'left' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
          <div style={{ width: 60, height: 60, border: '2px solid var(--warn)', borderRadius: '50%',
            display: 'grid', placeItems: 'center',
            fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18, color: 'var(--warn)' }}>0:42</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>다음 시도까지</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em', lineHeight: 1.6 }}>
              방 만들기 한도 · 5건 / 1분<br/>
              코드 입장 시도 · 10건 / 1분<br/>
              신고 · 3건 / 5분
            </div>
          </div>
        </div>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em', lineHeight: 1.6,
          padding: 8, background: 'var(--paper-2)' }}>
          반복되면 임시 정지로 전환될 수 있어요. 자동화된 도구로 의심되는 패턴이 감지된 경우입니다.
        </div>
      </div>
    </ErrorPageWithChildren>
  );
}


// Export
Object.assign(window, {
  PushPermissionStep, InterestPickerStep,
  EnterByCodeScreen, LobbyBannerVariants, BannerLabel,
  ReconnectingOverlay, ChatMessageReportInline,
  ActivityHistoryTab, LinkedGamesSection,
  AnnouncementsListScreen, AnnouncementDetailScreen, SupportContactScreen,
  NotifPanelEmpty, ResolvedNotifPanel,
  BlockedEntryScreen, RateLimitScreen,
});
