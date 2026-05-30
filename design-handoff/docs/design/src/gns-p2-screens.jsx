// GNS — P2 Screens (Completion-tier polish)
// All 7 P2 items from GNS Missing Screens — last batch.

// ═══════════════════════════════════════════════════════════════
// B. ONBOARDING POLISH
// ═══════════════════════════════════════════════════════════════

// ─── 닉네임 검증 상태 쇼케이스 ───────────────────────────────────
function NicknameValidationStates() {
  const states = [
    { val: '레오',          label: 'available',  ok: true,  msg: '사용 가능한 닉네임이에요',         sub: '2자 이상 12자 이하 / 한글 · 영문 · 숫자' },
    { val: 'GG',            label: 'too-short', ok: false, msg: '너무 짧아요',                       sub: '최소 2자 이상 입력해 주세요', kind: 'warn' },
    { val: '정말로엄청나게긴닉네임이네요', label: 'too-long', ok: false, msg: '너무 길어요',          sub: '12자 이하로 줄여 주세요', kind: 'warn' },
    { val: '레오○○○',       label: 'banned',    ok: false, msg: '사용할 수 없는 단어가 포함돼 있어요', sub: '운영정책 §3에 따라 금지된 표현', kind: 'danger' },
    { val: 'leo777',        label: 'duplicate', ok: false, msg: '다른 사용자가 이미 쓰고 있어요',     sub: '추천 · leo777_kr · leo777_2 · leo_777', kind: 'danger' },
    { val: 'leo!@#',        label: 'invalid',   ok: false, msg: '특수문자는 _ . - 만 허용돼요',      sub: '한글 · 영문 · 숫자 + 일부 기호', kind: 'warn' },
  ];
  return (
    <div style={{ padding: 40, background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div className="caps mono" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', marginBottom: 8 }}>ONBOARDING // NICKNAME VALIDATION</div>
      <h2 className="display" style={{ margin: '0 0 28px', fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>
        닉네임 입력 상태 6종
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, maxWidth: 980 }}>
        {states.map((s, i) => {
          const tone = s.ok ? 'var(--success)' : s.kind === 'danger' ? 'var(--danger)' : 'var(--warn)';
          return (
            <div key={i} className="surface" style={{ padding: 18 }}>
              <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.16em', marginBottom: 8 }}>
                {String(i+1).padStart(2,'0')} · {s.label}
              </div>
              <div className="input" style={{
                display: 'flex', alignItems: 'center', gap: 10,
                border: `1px solid ${tone}`,
                background: s.ok ? 'color-mix(in srgb, var(--success) 5%, var(--paper-hi))' : 'var(--paper-hi)',
              }}>
                <span style={{ flex: 1, fontSize: 14, fontWeight: 500, color: 'var(--ink)' }}>{s.val}</span>
                <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em' }}>{s.val.length}/12</span>
                <span style={{ width: 18, height: 18, display: 'grid', placeItems: 'center',
                  background: tone, color: 'var(--paper)', fontSize: 11, fontWeight: 700 }}>
                  {s.ok ? '✓' : '!'}
                </span>
              </div>
              <div style={{ marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span className="mono" style={{ fontSize: 11, color: tone, fontWeight: 600, letterSpacing: '0.04em' }}>{s.msg}</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{s.sub}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// B. COACHMARKS (First-time tour)
// ═══════════════════════════════════════════════════════════════

// Single coachmark — points at a target with a numbered tooltip
function Coachmark({ targetRect, step, total, title, body, side = 'bottom', onSkip, onNext, onDone }) {
  const { x, y, w, h } = targetRect;
  const isLast = step === total;
  // Compute tooltip position based on side
  let tipStyle = {};
  if (side === 'bottom') tipStyle = { left: x + w/2 - 160, top: y + h + 12 };
  if (side === 'right')  tipStyle = { left: x + w + 12, top: y };
  if (side === 'left')   tipStyle = { left: x - 332, top: y };

  return (
    <>
      {/* Spotlight cutout — using box-shadow trick */}
      <div style={{
        position: 'absolute', left: x - 6, top: y - 6, width: w + 12, height: h + 12,
        border: '2px solid var(--accent)', background: 'transparent',
        boxShadow: '0 0 0 99999px rgba(9,9,11,0.72)',
        pointerEvents: 'none',
        animation: 'coachpulse 1.6s ease-in-out infinite',
      }}/>
      {/* Tooltip */}
      <div style={{
        position: 'absolute', width: 320, ...tipStyle,
        background: 'var(--paper-hi)', border: '1px solid var(--ink)',
        padding: 16, zIndex: 100,
        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
          <span className="mono" style={{
            fontSize: 10, padding: '2px 8px', background: 'var(--accent)', color: 'var(--paper)',
            fontWeight: 700, letterSpacing: '0.1em',
          }}>{step} / {total}</span>
          <span className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.14em' }}>FIRST-TIME TOUR</span>
        </div>
        <div className="display" style={{ fontSize: 16, fontWeight: 700, marginBottom: 6, letterSpacing: '-0.01em' }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.55, marginBottom: 12 }}>{body}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button className="btn ghost sm" style={{ fontSize: 11 }} onClick={onSkip}>건너뛰기</button>
          <span style={{ flex: 1 }}/>
          <button className="btn primary sm" style={{ fontSize: 11 }} onClick={isLast ? onDone : onNext}>
            {isLast ? '시작하기 →' : '다음 →'}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes coachpulse {
          0%, 100% { border-color: var(--accent); }
          50% { border-color: color-mix(in srgb, var(--accent) 50%, var(--paper)); }
        }
      `}</style>
    </>
  );
}

// Full coachmark overlay — used in canvas to show one step at a time
function CoachmarksOverlay({ step = 1, onSkip, onNext, onDone }) {
  // Faux lobby behind, with 3 target hot spots:
  // Step 1: TopBar "방 만들기" button (right side of header)
  // Step 2: TopBar "코드 입력" field (middle of header)
  // Step 3: Lobby filter chips
  const targets = {
    1: { rect: { x: 1080, y: 14, w: 110, h: 32 }, side: 'left',
         title: '여기서 방 만들기',
         body: '5자리 코드만 알려주면 친구가 바로 들어와요. 가입 없이 1시간 안에 매칭.' },
    2: { rect: { x: 480, y: 14, w: 220, h: 32 }, side: 'bottom',
         title: '코드 받으면 여기에',
         body: '비공개방에 들어가려면 6자리 코드를 입력하세요. ⌘V로 클립보드에서 자동 추출돼요.' },
    3: { rect: { x: 40, y: 96, w: 380, h: 36 }, side: 'bottom',
         title: '게임으로 필터',
         body: '하고 싶은 게임만 골라서 모집 중인 방을 빠르게 찾아보세요. 빈 자리만 보기 옵션도 있어요.' },
  };
  const cur = targets[step] || targets[1];

  return (
    <div style={{ position: 'relative', minHeight: '100%', overflow: 'hidden',
      background: 'var(--bg)' }}>

      {/* Faux lobby behind */}
      <div style={{ position: 'absolute', inset: 0, padding: 0 }}>
        <div style={{ height: 60, background: 'var(--paper-hi)', borderBottom: '1px solid var(--line-2)',
          display: 'flex', alignItems: 'center', padding: '0 20px', gap: 14 }}>
          <span className="display" style={{ fontWeight: 700, fontSize: 18, letterSpacing: '-0.02em' }}>GNS</span>
          <span className="mono caps" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.14em' }}>LOBBY</span>
          <div style={{ width: 220, marginLeft: 40, height: 32, background: 'var(--paper-2)',
            border: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', padding: '0 10px' }}>
            <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em' }}>방 코드 6자리 입력</span>
          </div>
          <span style={{ flex: 1 }}/>
          <div style={{ width: 32, height: 32, background: 'var(--paper-2)' }}/>
          <div style={{ width: 32, height: 32, background: 'var(--paper-2)' }}/>
          <button className="btn primary" style={{ background: 'var(--ink)', color: 'var(--paper)' }}>＋ 방 만들기</button>
        </div>
        {/* Filter chips */}
        <div style={{ padding: '14px 40px', display: 'flex', gap: 8 }}>
          {['전체', 'VAL', 'LOL', 'OW2', 'CS2', 'POE', '빈자리만'].map((c, i) => (
            <div key={i} className="chip" style={{
              padding: '6px 12px',
              background: i === 1 ? 'var(--ink)' : 'var(--paper-hi)',
              color: i === 1 ? 'var(--paper)' : 'var(--ink)',
              borderColor: i === 1 ? 'var(--ink)' : 'var(--line-2)',
              fontSize: 12,
            }}>{c}</div>
          ))}
        </div>
        {/* Room cards grid */}
        <div style={{ padding: '0 40px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {[1,2,3,4,5,6,7,8].map(i => (
            <div key={i} className="surface" style={{ padding: 14, height: 140 }}>
              <div style={{ width: '100%', height: 60, background: `linear-gradient(135deg, hsl(${i*40},45%,35%), hsl(${i*40},25%,18%))`, marginBottom: 10 }}/>
              <div style={{ fontSize: 12, fontWeight: 600 }}>방 제목 {i}</div>
              <div className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', marginTop: 4 }}>3/5 · 47:23</div>
            </div>
          ))}
        </div>
      </div>

      {/* Coachmark layer */}
      <Coachmark
        targetRect={cur.rect}
        step={step}
        total={3}
        title={cur.title}
        body={cur.body}
        side={cur.side}
        onSkip={onSkip}
        onNext={onNext}
        onDone={onDone}
      />

      {/* Step dots */}
      <div style={{ position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: 8, zIndex: 99 }}>
        {[1,2,3].map(i => (
          <div key={i} style={{ width: 32, height: 4,
            background: i === step ? 'var(--accent)' : i < step ? 'var(--paper-hi)' : 'rgba(250,250,250,0.3)' }}/>
        ))}
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// C. SEARCH RESULTS
// ═══════════════════════════════════════════════════════════════

function SearchResultsLobby({ query = '플5', empty = false }) {
  const titleMatches = empty ? [] : [
    { title: '발로 듀오 구해요 / 플5 이상', g: 'VAL', host: '레오',   m: '2/2', soon: 47, hl: '플5' },
    { title: '플5 + 발로 풀파티 모집',      g: 'VAL', host: '미아',   m: '3/5', soon: 12, hl: '플5' },
    { title: '플5 미만은 조용히 가세요',    g: 'VAL', host: '주니',   m: '4/5', soon: 32, hl: '플5' },
  ];
  const hostMatches = empty ? [] : [
    { title: '롤 칼바람 같이 할 사람', g: 'LOL', host: '플5_고수', m: '5/5', soon: 0, hl: '플5' },
  ];
  return (
    <div style={{ minHeight: '100%', background: 'var(--bg)', display: 'flex', flexDirection: 'column',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      {/* Top bar mock */}
      <div style={{ height: 60, background: 'var(--paper-hi)', borderBottom: '1px solid var(--line-2)',
        display: 'flex', alignItems: 'center', padding: '0 20px', gap: 14 }}>
        <span className="display" style={{ fontWeight: 700, fontSize: 18, letterSpacing: '-0.02em' }}>GNS</span>
        <span className="mono caps" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.14em' }}>LOBBY</span>
        <div style={{ flex: 1, maxWidth: 460, marginLeft: 20, height: 32,
          background: 'var(--paper-hi)', border: '1px solid var(--ink)', display: 'flex',
          alignItems: 'center', gap: 8, padding: '0 12px' }}>
          <span style={{ color: 'var(--ink-3)' }}>⌕</span>
          <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{query}</span>
          <span style={{ color: 'var(--ink-3)', cursor: 'pointer' }}>×</span>
        </div>
      </div>

      <div style={{ padding: '24px 40px 60px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 22 }}>
          <h2 className="display" style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>
            검색 결과 <span style={{ color: 'var(--ink-3)' }}>"{query}"</span>
          </h2>
          <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>
            {empty ? '0건' : `${titleMatches.length + hostMatches.length}건 매치`}
          </span>
        </div>

        {empty ? (
          <div style={{ padding: '60px 24px', textAlign: 'center', border: '2px dashed var(--ink-4)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 64, height: 64, border: '2px dashed var(--ink-4)',
              display: 'grid', placeItems: 'center', fontSize: 28, color: 'var(--ink-4)' }}>⌕</div>
            <h3 className="display" style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>"{query}"에 대한 결과가 없어요</h3>
            <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.55, maxWidth: 380 }}>
              철자를 확인하거나, 더 짧은 키워드로 검색해 보세요.<br/>
              아니면 직접 방을 만들어 같은 조건의 사람을 찾아보세요.
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <button className="btn ghost">검색 지우기</button>
              <button className="btn primary">＋ 방 만들기</button>
            </div>
          </div>
        ) : (
          <>
            {/* Title matches */}
            <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em',
              marginBottom: 10, paddingBottom: 8, borderBottom: '1px solid var(--ink)',
              display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span>방 제목 매치</span>
              <span className="mono" style={{ marginLeft: 'auto', color: 'var(--ink-3)' }}>{titleMatches.length}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 32 }}>
              {titleMatches.map((r, i) => (
                <ResultCard key={i} r={r} />
              ))}
            </div>

            {/* Host matches */}
            <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em',
              marginBottom: 10, paddingBottom: 8, borderBottom: '1px solid var(--ink)',
              display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span>호스트 매치</span>
              <span className="mono" style={{ marginLeft: 'auto', color: 'var(--ink-3)' }}>{hostMatches.length}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
              {hostMatches.map((r, i) => (
                <ResultCard key={i} r={r} matchField="host" />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ResultCard({ r, matchField }) {
  // Highlight matched text
  const hl = r.hl;
  const renderHl = (text) => {
    if (!hl) return text;
    const parts = text.split(new RegExp(`(${hl})`, 'g'));
    return parts.map((p, i) => p === hl
      ? <span key={i} style={{ background: 'color-mix(in srgb, var(--warn) 30%, transparent)', padding: '0 1px', fontWeight: 700 }}>{p}</span>
      : <span key={i}>{p}</span>);
  };
  return (
    <div className="surface" style={{ padding: 14 }}>
      <div style={{ width: '100%', height: 70,
        background: `linear-gradient(135deg, hsl(${r.g === 'VAL' ? 350 : 220},45%,35%), hsl(${r.g === 'VAL' ? 350 : 220},25%,18%))`,
        marginBottom: 12, display: 'flex', alignItems: 'flex-end', padding: 8 }}>
        <span className="mono caps" style={{ fontSize: 10, color: 'var(--paper)', opacity: 0.8, letterSpacing: '0.14em' }}>{r.g}</span>
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>
        {matchField === 'host' ? r.title : renderHl(r.title)}
      </div>
      <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', display: 'flex', gap: 8 }}>
        <span>방장 {matchField === 'host' ? renderHl(r.host) : r.host}</span>
        <span>·</span>
        <span>{r.m}</span>
        <span>·</span>
        <span>{r.soon === 0 ? '마감' : `${r.soon}m`}</span>
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// D. ROOM RECAP (Room ended)
// ═══════════════════════════════════════════════════════════════

function RoomRecapScreen({ onAgain, onLobby }) {
  const members = [
    { name: '미아',   gameId: 'mia#KR1',     dur: '1h 32m',   added: false },
    { name: '레오',   gameId: 'leo#KR1',     dur: '1h 32m',   added: true },
    { name: '주니',   gameId: 'juni#KR1',    dur: '47m',      added: false },
    { name: '호두',   gameId: 'hodu#KR1',    dur: '1h 12m',   added: false },
  ];
  return (
    <div style={{ minHeight: '100vh', padding: '48px 24px', display: 'flex', justifyContent: 'center',
      background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div style={{ width: '100%', maxWidth: 680 }}>
        {/* Header strip */}
        <div className="caps mono" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.22em', marginBottom: 18, textAlign: 'center' }}>
          ROOM // 종료됨
        </div>

        <h1 className="display" style={{ margin: '0 0 10px', fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', textAlign: 'center', lineHeight: 1.1 }}>
          잘 만났어요
        </h1>
        <p style={{ fontSize: 13, color: 'var(--ink-2)', textAlign: 'center', lineHeight: 1.6, margin: '0 0 28px' }}>
          이 방은 종료됐어요. 함께한 사람들과 다시 만나고 싶다면 친구로 추가해 보세요.
        </p>

        {/* Room context */}
        <div className="surface-hi" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, border: '1px solid var(--line-2)' }}>
          {typeof GameCover !== 'undefined' && <GameCover game="VAL" w={48} h={48} />}
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>발로 듀오 구해요 / 플5 이상</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>VALORANT · 5/5 모집 완료 · 1시간 32분 머무름</div>
          </div>
          <span className="mono" style={{ fontSize: 10, color: 'var(--success)', letterSpacing: '0.1em',
            fontWeight: 600, padding: '3px 8px', background: 'color-mix(in srgb, var(--success) 12%, transparent)' }}>✓ 정상 종료</span>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 24 }}>
          {[
            { l: '함께한 멤버', v: '5' },
            { l: '머문 시간',   v: '1h 32m' },
            { l: '주고받은 메시지', v: '247' },
            { l: '새 친구',      v: '+1' },
          ].map((s, i) => (
            <div key={i} className="surface" style={{ padding: 12 }}>
              <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.14em' }}>{s.l}</div>
              <div className="display tnum" style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', marginTop: 4 }}>{s.v}</div>
            </div>
          ))}
        </div>

        {/* Members */}
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em', marginBottom: 10 }}>
          함께한 사람들
        </div>
        <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)', marginBottom: 28 }}>
          {members.map((m, i) => (
            <div key={i} style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12,
              borderBottom: i < members.length - 1 ? '1px solid var(--line-3)' : 'none' }}>
              {typeof Avatar !== 'undefined' && <Avatar name={m.name} size={36} />}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{m.name}</div>
                <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2, letterSpacing: '0.02em' }}>{m.gameId} · {m.dur}</div>
              </div>
              {m.added
                ? <span className="mono" style={{ fontSize: 10, color: 'var(--success)', letterSpacing: '0.08em', fontWeight: 600,
                    padding: '4px 10px', background: 'color-mix(in srgb, var(--success) 12%, transparent)' }}>✓ 친구</span>
                : <button className="btn ghost sm" style={{ fontSize: 11 }}>+ 친구 추가</button>}
              <button className="btn ghost sm" style={{ fontSize: 11 }}>프로필 →</button>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn ghost lg" style={{ flex: 1, justifyContent: 'center' }} onClick={onLobby}>로비로</button>
          <button className="btn primary lg" style={{ flex: 1.5, justifyContent: 'center' }} onClick={onAgain}>같은 멤버로 다시 만들기 ↻</button>
        </div>
        <div className="mono" style={{ marginTop: 12, fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em', textAlign: 'center', lineHeight: 1.6 }}>
          다시 만들기는 모든 멤버에게 알림을 보내요 · 거부할 수 있어요
        </div>
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// E. EMPTY STATES COLLECTION
// ═══════════════════════════════════════════════════════════════

function EmptyStatesCollection() {
  const states = [
    { ix: '04', tab: '차단 관리',  icon: '◯', t: '차단한 사람이 없어요',     sub: '안전한 게임 환경을 위해 부적절한 사용자가 있다면 차단할 수 있어요.', cta: '운영정책 보기' },
    { ix: '05', tab: '신고 내역',  icon: '◇', t: '신고한 적이 없어요',       sub: '문제가 있는 사용자나 메시지를 신고하면 운영팀이 검토합니다.', cta: '운영정책 보기' },
    { ix: '06', tab: '활동 내역',  icon: '◈', t: '아직 활동이 없어요',       sub: '첫 방에 들어가거나 직접 방을 만들어 보세요. 1시간 안에 매칭돼요.', cta: '＋ 방 만들기' },
  ];
  return (
    <div style={{ padding: 40, background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div className="caps mono" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', marginBottom: 8 }}>PROFILE // EMPTY STATES</div>
      <h2 className="display" style={{ margin: '0 0 24px', fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>
        프로필 탭 빈 상태 3종 (일러스트 없이 미니멀)
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {states.map((s, i) => (
          <div key={i} className="surface" style={{ padding: '40px 24px', textAlign: 'center',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, minHeight: 280 }}>
            <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.16em' }}>
              TAB {s.ix} · {s.tab}
            </div>
            <div style={{ width: 64, height: 64, border: '2px dashed var(--ink-4)',
              display: 'grid', placeItems: 'center', fontSize: 28, color: 'var(--ink-4)', margin: '8px 0' }}>{s.icon}</div>
            <div className="display" style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em' }}>{s.t}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.55, maxWidth: 240 }}>{s.sub}</div>
            <button className="btn ghost sm" style={{ fontSize: 11, marginTop: 4 }}>{s.cta}</button>
          </div>
        ))}
      </div>

      <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em', lineHeight: 1.6, marginTop: 24,
        padding: 12, background: 'var(--paper-2)' }}>
        · 일러스트 없는 의도적 미니멀리즘 — 게이머 톤과 일관성 유지<br/>
        · 빈 알림 패널 (P1 완료)과 EmptyLobbyScreen (P0 완료)도 같은 톤<br/>
        · 모든 빈 상태에는 적어도 하나의 다음 행동 (CTA) 제공
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// G. TOAST CATALOG
// ═══════════════════════════════════════════════════════════════

function ToastCatalog() {
  const groups = [
    {
      title: 'INFO · 정보',
      desc: '액션 결과를 짧게 알림 · 자동 닫힘 3s',
      toasts: [
        { t: '메시지가 복사됐어요',        kind: 'info' },
        { t: '7월 5스택 챌린지 시작됐어요', kind: 'info' },
      ],
    },
    {
      title: 'SUCCESS · 성공',
      desc: '확인이 필요한 긍정적 액션 · 자동 닫힘 3s',
      toasts: [
        { t: '방이 만들어졌어요',           kind: 'success', sub: '모집 60:00 / 방 24h 시작' },
        { t: '미아 님을 친구로 추가했어요', kind: 'success' },
      ],
    },
    {
      title: 'WARN · 주의',
      desc: '경고나 임박한 변화 · 사용자가 닫아야 함',
      toasts: [
        { t: '모집 마감 10분 전이에요',   kind: 'warn', sub: '곧 자동으로 마감돼요' },
        { t: '연결이 잠시 불안정해요',     kind: 'warn' },
      ],
    },
    {
      title: 'ERROR · 오류',
      desc: '실패한 액션 · 사용자 행동 요구 · 자동 닫힘 5s',
      toasts: [
        { t: '방을 만들 수 없어요',       kind: 'error', sub: '한도 초과 · 내 방 관리 →' },
        { t: '코드가 유효하지 않아요',    kind: 'error' },
      ],
    },
    {
      title: 'ACTION · 액션 토스트',
      desc: '버튼이 포함된 토스트 · 자동 닫힘 8s',
      toasts: [
        { t: '미아 님이 방을 만들었어요', kind: 'action', sub: '발로 듀오 구해요', action: '들어가기 →' },
        { t: '레오 님이 차단됐어요',      kind: 'action', sub: '실수였다면 되돌릴 수 있어요', action: '되돌리기' },
      ],
    },
  ];
  return (
    <div style={{ padding: 40, background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div className="caps mono" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', marginBottom: 8 }}>SYSTEM // TOAST CATALOG</div>
      <h2 className="display" style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>
        토스트 5종 · 톤과 문구 가이드
      </h2>
      <p style={{ fontSize: 12, color: 'var(--ink-2)', margin: '0 0 28px', lineHeight: 1.55, maxWidth: 600 }}>
        모든 토스트는 화면 우상단에 쌓이며, 같은 종류는 최대 3개까지 동시 표시. 4개 이상은 가장 오래된 것부터 자동으로 사라짐.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {groups.map((g, gi) => (
          <div key={gi}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 10,
              borderBottom: '1px solid var(--ink)', paddingBottom: 8 }}>
              <span className="caps mono" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.16em', fontWeight: 600 }}>{g.title}</span>
              <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em' }}>{g.desc}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
              {g.toasts.map((to, ti) => <ToastSample key={ti} t={to} />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ToastSample({ t }) {
  const tones = {
    info:    { bg: 'var(--ink)',                                                  fg: 'var(--paper)', accent: 'var(--ink-3)' },
    success: { bg: 'color-mix(in srgb, var(--success) 90%, var(--ink))',          fg: 'var(--paper)', accent: 'var(--success)' },
    warn:    { bg: 'var(--warn)',                                                  fg: 'var(--ink)',   accent: 'var(--ink)' },
    error:   { bg: 'var(--danger)',                                                fg: 'var(--paper)', accent: 'var(--paper)' },
    action:  { bg: 'var(--paper-hi)',                                              fg: 'var(--ink)',   accent: 'var(--accent)' },
  };
  const tone = tones[t.kind] || tones.info;
  const icon = t.kind === 'success' ? '✓' : t.kind === 'warn' ? '⚠' : t.kind === 'error' ? '✕' : t.kind === 'action' ? '●' : 'i';

  return (
    <div style={{
      padding: '12px 16px',
      background: tone.bg, color: tone.fg,
      border: t.kind === 'action' ? '1px solid var(--ink)' : 'none',
      display: 'flex', alignItems: 'center', gap: 12,
      boxShadow: '0 4px 16px rgba(9,9,11,0.18)',
    }}>
      <span style={{
        width: 22, height: 22, display: 'grid', placeItems: 'center',
        background: t.kind === 'action' ? tone.accent : 'rgba(255,255,255,0.18)',
        color: t.kind === 'action' ? 'var(--paper)' : tone.fg,
        fontSize: 11, fontWeight: 700, flexShrink: 0,
      }}>{icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3 }}>{t.t}</div>
        {t.sub && <div className="mono" style={{ fontSize: 10, opacity: 0.7, marginTop: 2, letterSpacing: '0.02em' }}>{t.sub}</div>}
      </div>
      {t.action && (
        <button style={{
          appearance: 'none', cursor: 'pointer', fontFamily: 'inherit',
          padding: '4px 10px', background: tone.accent, color: 'var(--paper)',
          border: 'none', fontSize: 11, fontWeight: 600, letterSpacing: '0.04em',
        }}>{t.action}</button>
      )}
      <span style={{ color: tone.fg, opacity: 0.5, fontSize: 14, cursor: 'pointer', flexShrink: 0 }}>×</span>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// A. EMAIL VERIFY (Skipped per spec — but included for completeness)
// ═══════════════════════════════════════════════════════════════

function EmailVerifySentScreen({ onResend, onChangeEmail }) {
  return (
    <div style={{ minHeight: '100vh', padding: '56px 24px', display: 'flex', justifyContent: 'center', alignItems: 'center',
      background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div style={{ width: '100%', maxWidth: 480, textAlign: 'center' }}>
        <div className="caps mono" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.22em', marginBottom: 18 }}>
          AUTH // VERIFY EMAIL
        </div>

        <div style={{ width: 84, height: 84, border: '2px solid var(--ink)',
          display: 'grid', placeItems: 'center', fontSize: 36, color: 'var(--ink)',
          margin: '0 auto 24px', position: 'relative' }}>✉
          <span className="pulse" style={{ position: 'absolute', top: -4, right: -4, width: 12, height: 12,
            background: 'var(--accent)', borderRadius: '50%' }}/>
        </div>

        <h1 className="display" style={{ margin: '0 0 10px', fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em' }}>
          이메일을 확인해 주세요
        </h1>
        <p style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6, margin: '0 0 24px' }}>
          <b style={{ color: 'var(--ink)' }}>leo.gns@example.com</b>으로 인증 링크를 보냈어요.<br/>
          링크를 클릭하면 자동으로 다음 단계로 넘어가요.
        </p>

        <div style={{ padding: 14, background: 'var(--paper-2)', display: 'flex', flexDirection: 'column', gap: 8,
          fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.04em', textAlign: 'left' }}>
          <div>· 메일이 안 보이면 <b style={{ color: 'var(--ink)' }}>스팸 / 프로모션</b> 폴더 확인</div>
          <div>· 링크는 발송 후 <b style={{ color: 'var(--ink)' }}>10분간 유효</b></div>
          <div>· 다른 기기에서도 같은 링크로 인증 가능</div>
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 24 }}>
          <button className="btn ghost" onClick={onChangeEmail}>이메일 변경</button>
          <button className="btn primary" onClick={onResend}>다시 보내기 (60s)</button>
        </div>
        <div className="mono" style={{ marginTop: 14, fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em' }}>
          잘 안되면 <span style={{ color: 'var(--accent)' }}>support@gns.app</span>으로 문의해 주세요
        </div>
      </div>
    </div>
  );
}

function EmailVerifySuccessScreen({ onContinue }) {
  return (
    <div style={{ minHeight: '100vh', padding: '56px 24px', display: 'flex', justifyContent: 'center', alignItems: 'center',
      background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div style={{ width: '100%', maxWidth: 480, textAlign: 'center' }}>
        <div className="caps mono" style={{ fontSize: 11, color: 'var(--success)', letterSpacing: '0.22em', marginBottom: 18 }}>
          ✓ AUTH // VERIFIED
        </div>

        <div style={{ width: 84, height: 84, background: 'var(--success)', color: 'var(--paper)',
          display: 'grid', placeItems: 'center', fontSize: 44, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700,
          margin: '0 auto 24px' }}>✓</div>

        <h1 className="display" style={{ margin: '0 0 10px', fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em' }}>
          이메일이 확인됐어요
        </h1>
        <p style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6, margin: '0 0 28px' }}>
          이제 모든 GNS 기능을 사용할 수 있어요. 다음 단계로 진행할게요.
        </p>

        <button className="btn primary lg" style={{ minWidth: 200, justifyContent: 'center' }} onClick={onContinue}>
          GNS 시작 →
        </button>

        <div className="mono" style={{ marginTop: 16, fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em' }}>
          3초 후 자동으로 넘어갑니다
        </div>
      </div>
    </div>
  );
}


// Export
Object.assign(window, {
  Coachmark, CoachmarksOverlay,
  NicknameValidationStates,
  SearchResultsLobby, ResultCard,
  RoomRecapScreen,
  EmptyStatesCollection,
  ToastCatalog, ToastSample,
  EmailVerifySentScreen, EmailVerifySuccessScreen,
});
