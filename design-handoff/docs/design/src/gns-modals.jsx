// Modals + secondary screens for GNS prototype.

function Modal({ open, onClose, children, width = 560 }) {
  if (!open) return null;
  return (
    <div onClick={onClose} className="anim-in" style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'var(--overlay)', backdropFilter: 'blur(6px)',
      display: 'grid', placeItems: 'center', padding: 20,
    }}>
      <div onClick={e => e.stopPropagation()} className="surface notch anim-up" style={{
        width, maxWidth: '100%', maxHeight: '90vh', overflow: 'auto', background: 'var(--paper)',
        border: '1px solid var(--line)',
      }}>{children}</div>
    </div>
  );
}

function ModalHeader({ ix, title, sub, onClose }) {
  return (
    <div style={{ padding: '18px 24px 14px', borderBottom: '1px solid var(--line-2)', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
      <div style={{ flex: 1 }}>
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em' }}>{ix} //</div>
        <h2 className="display" style={{ margin: '4px 0 0', fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>{title}</h2>
        {sub && <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4 }}>{sub}</div>}
      </div>
      <button onClick={onClose} className="btn icon ghost" style={{ width: 28, height: 28 }}>×</button>
    </div>
  );
}

// ─── CREATE ROOM MODAL ───────────────────────────────────────────
function CreateRoomModal({ open, onClose, onCreate, pushToast }) {
  const [title, setTitle] = React.useState('');
  const [game, setGame] = React.useState('VAL');
  const [max, setMax] = React.useState(5);
  const [vis, setVis] = React.useState('public');
  const [desc, setDesc] = React.useState('');
  const [showGames, setShowGames] = React.useState(false);
  const [gameQ, setGameQ] = React.useState('');

  const submit = () => {
    if (!title.trim()) { pushToast && pushToast('방 제목을 입력해주세요', 'error'); return; }
    onCreate({ title: title.trim(), game, max, vis, desc: desc.trim() });
  };

  return (
    <Modal open={open} onClose={onClose} width={620}>
      <ModalHeader ix="01" title="새 방 만들기" sub="모집 1시간 · 방은 최대 24시간 유지 (방장이 나가면 즉시 폐쇄)" onClose={onClose} />
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Title */}
        <div>
          <Label>방 제목</Label>
          <input className="input" placeholder="발로 듀오 구해요 / 다이아 이상" maxLength={30}
            value={title} onChange={e => setTitle(e.target.value)} />
          <Hint right={`${title.length}/30`}>방 안에 들어오기 전 가장 먼저 보이는 정보예요.</Hint>
        </div>

        {/* Game */}
        <div>
          <Label required>게임 선택 <span style={{ color: 'var(--warn)', fontWeight: 400, fontSize: 10 }}>· 생성 후 변경 불가</span></Label>
          <div onClick={() => setShowGames(s => !s)} className="surface-hi" style={{
            border: '1px solid var(--line-2)', padding: 10, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
          }}>
            <GameCover game={game} w={40} h={40} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {(GAMES[game] || GAME_CATALOG.find(g => g.code === game) || { name: game }).name}
              </div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>
                STEAM · {(GAMES[game] || GAME_CATALOG.find(g => g.code === game) || { pub: '—' }).pub}
              </div>
            </div>
            <span style={{ color: 'var(--ink-3)' }}>{showGames ? '▲' : '⌕'}</span>
          </div>
          {showGames && (
            <div className="surface" style={{ marginTop: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px',
                borderBottom: '1px solid var(--line-2)' }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ color: 'var(--ink-3)' }}>
                  <circle cx="5" cy="5" r="3.5"/><path d="M7.5 7.5L11 11"/>
                </svg>
                <input value={gameQ} onChange={e => setGameQ(e.target.value)}
                  placeholder="Steam 게임 검색 · 158K+"
                  autoFocus
                  style={{ appearance: 'none', border: 'none', background: 'transparent', outline: 'none', flex: 1,
                    fontFamily: 'inherit', fontSize: 12, color: 'var(--ink)' }}/>
                {gameQ && <button onClick={() => setGameQ('')} style={{ appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--ink-3)', fontSize: 14, lineHeight: 1 }}>×</button>}
              </div>
              <div style={{ maxHeight: 220, overflow: 'auto' }}>
                {(searchGames(gameQ)).map(g => (
                  <button key={g.code} onClick={() => { setGame(g.code); setShowGames(false); setGameQ(''); }}
                    style={{ appearance: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
                      width: '100%', textAlign: 'left', padding: '8px 10px',
                      background: game === g.code ? 'var(--ink)' : 'transparent',
                      color: game === g.code ? 'var(--paper)' : 'var(--ink)',
                      border: 'none', borderBottom: '1px solid var(--line-3)', fontFamily: 'inherit' }}>
                    <GameCover game={g.code} w={28} h={28} />
                    <span style={{ flex: 1, minWidth: 0, fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{g.name}</span>
                    <span className="mono caps" style={{ fontSize: 9, opacity: 0.6, letterSpacing: '0.1em' }}>{g.code}</span>
                  </button>
                ))}
              </div>
              <div style={{ padding: '6px 10px', background: 'var(--paper-2)' }}>
                <span className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>
                  {gameQ ? `${searchGames(gameQ).length} 매칭` : '인기 게임 · 더 찾으려면 입력하세요'} · Steam 158,420개 게임 중
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Capacity */}
        <div>
          <Label required>인원 (2 ~ 16)</Label>
          <div style={{ display: 'flex', gap: 4 }}>
            {[2, 3, 4, 5, 6, 8, 10, 16].map(n => (
              <button key={n} onClick={() => setMax(n)} className="chip" style={{
                flex: 1, justifyContent: 'center', padding: '8px 0',
                background: max === n ? 'var(--ink)' : 'var(--paper-hi)',
                color: max === n ? 'var(--paper)' : 'var(--ink)',
                borderColor: max === n ? 'var(--ink)' : 'var(--line-2)',
              }}>{n}</button>
            ))}
          </div>
        </div>

        {/* Visibility */}
        <div>
          <Label required>공개 범위</Label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <VisCard on={vis === 'public'} onClick={() => setVis('public')}
              icon="🌐" title="공개방" desc="로비에서 누구나 검색해서 입장" />
            <VisCard on={vis === 'private'} onClick={() => setVis('private')}
              icon="🔒" title="비공개방" desc="6자리 코드 / 링크로만 입장" />
          </div>
        </div>

        {/* Description */}
        <div>
          <Label>설명 <span style={{ color: 'var(--ink-3)', fontSize: 10 }}>(선택)</span></Label>
          <textarea className="input" rows={3} maxLength={200}
            value={desc} onChange={e => setDesc(e.target.value)}
            placeholder="모집 조건 / 음성 채널 / 분위기 등"
            style={{ resize: 'none', fontFamily: 'inherit' }} />
          <Hint right={`${desc.length}/200`}>방 안에 들어와야 볼 수 있는 안내문이에요.</Hint>
        </div>
      </div>

      <div style={{ padding: '14px 24px', borderTop: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em', lineHeight: 1.5 }}>
          모집 60:00 → 마감 → 방 24h 교신<br/>
          방장 퇴장 → 즉시 폐쇄
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button className="btn ghost" onClick={onClose}>취소</button>
          <button className="btn primary" onClick={submit}>방 만들기 →</button>
        </div>
      </div>
    </Modal>
  );
}

function Label({ children, required }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
    <span className="caps mono" style={{ fontSize: 10, letterSpacing: '0.12em', color: 'var(--ink-2)' }}>{children}</span>
    {required && <span style={{ color: 'var(--danger)', fontSize: 10 }}>*</span>}
  </div>;
}
function Hint({ children, right }) {
  return <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10, color: 'var(--ink-3)' }}>
    <span>{children}</span>{right && <span className="mono">{right}</span>}
  </div>;
}
function VisCard({ on, onClick, icon, title, desc }) {
  return (
    <div onClick={onClick} className="surface" style={{
      padding: 14, cursor: 'pointer',
      borderColor: on ? 'var(--ink)' : 'var(--line-2)',
      background: on ? 'var(--paper-hi)' : 'var(--paper)',
      transition: 'border-color .15s',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <span style={{ fontSize: 16 }}>{icon}</span>
        <span style={{ fontSize: 13, fontWeight: 600 }}>{title}</span>
        {on && <span className="mono" style={{ marginLeft: 'auto', fontSize: 9, color: 'var(--accent)' }}>● 선택됨</span>}
      </div>
      <div style={{ fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.4 }}>{desc}</div>
    </div>
  );
}

// ─── OTHER PROFILE MODAL ─────────────────────────────────────────
function OtherProfileModal({ user, onClose, onReport, onBlock, pushToast }) {
  if (!user) return null;
  return (
    <Modal open={!!user} onClose={onClose} width={460}>
      <ModalHeader ix="USER" title={user.name} sub={user.bio || '소개가 비어있어요'} onClose={onClose} />
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <Avatar name={user.name} size={72} />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <StatusTag kind="live">● 같은 방</StatusTag>
              <StatusTag kind="priv">MEMBER</StatusTag>
            </div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span>가입 2026-04-08 · via Discord</span>
              <span>14 ROOMS JOINED · 2 HOSTED</span>
            </div>
          </div>
        </div>
        <div className="surface-hi" style={{ padding: 14 }}>
          <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.12em', marginBottom: 6 }}>STEAM ID</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>🔒 비공개</span>
            <span style={{ fontSize: 10 }}>유저가 프로필에서 가렸어요</span>
          </div>
        </div>
      </div>
      <div style={{ padding: 14, borderTop: '1px solid var(--line-2)', display: 'flex', gap: 8 }}>
        <button className="btn ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={() => pushToast('신고 양식 열림')}>🚩 신고</button>
        <button className="btn danger" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { pushToast(`${user.name} 차단됨`, 'error'); onClose(); }}>🚫 차단</button>
      </div>
    </Modal>
  );
}

// ─── NOTIFICATIONS POPOVER ───────────────────────────────────────
function NotifPopover({ open, onClose }) {
  if (!open) return null;
  const items = [
    { icon: '👋', t: '미아 님이 내 방에 들어왔어요', sub: '발로 듀오 구해요 · 방금', unread: true, kind: 'join' },
    { icon: '⏰', t: '방 종료 10분 전이에요', sub: '14:00에 자동으로 닫힙니다 · 2분 전', unread: true, kind: 'soon' },
    { icon: '👋', t: '주니 님이 방을 떠났어요', sub: '13분 전' },
    { icon: '🚫', t: '레오 님이 당신을 강제퇴장했어요', sub: '발로 5스택 · 1시간 전' },
    { icon: '🏠', t: '방이 종료되었습니다', sub: '시간 만료 · 2시간 전' },
  ];
  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 60 }}/>
      <div className="anim-up surface notch" style={{
        position: 'fixed', top: 64, right: 70, width: 360, zIndex: 70,
        boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
      }}>
        <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--line-2)', display: 'flex', alignItems: 'center' }}>
          <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.16em' }}>알림</div>
          <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)' }}>모두 읽음 →</span>
        </div>
        <div style={{ maxHeight: 360, overflow: 'auto' }}>
          {items.map((n, i) => (
            <div key={i} style={{
              padding: '12px 14px', display: 'flex', gap: 10, borderBottom: '1px solid var(--line-3)',
              background: n.unread ? (n.kind === 'soon' ? 'color-mix(in srgb, var(--danger) 6%, transparent)' : 'color-mix(in srgb, var(--accent) 4%, transparent)') : 'transparent',
            }}>
              <div style={{ width: 28, height: 28, background: 'var(--paper-hi)', border: '1px solid var(--line-2)', display: 'grid', placeItems: 'center', fontSize: 14, flexShrink: 0 }}>{n.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: n.unread ? 600 : 400, lineHeight: 1.3 }}>{n.t}</div>
                <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>{n.sub}</div>
              </div>
              {n.unread && <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', marginTop: 6, flexShrink: 0 }}/>}
            </div>
          ))}
        </div>
        <div style={{ padding: 8, textAlign: 'center' }}>
          <span className="mono caps" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.12em' }}>전체 보기 →</span>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { Modal, ModalHeader, CreateRoomModal, OtherProfileModal, NotifPopover, Label, Hint });
