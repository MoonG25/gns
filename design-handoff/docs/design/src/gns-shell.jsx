// Top navigation shell for GNS prototype.

function Logo({ size = 28 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{
        width: size, height: size, display: 'grid', placeItems: 'center', position: 'relative',
        background: 'var(--ink)', color: 'var(--paper)',
        clipPath: 'polygon(0 4px, 4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%)',
      }}>
        <span className="mono" style={{ fontSize: size * 0.5, fontWeight: 700, lineHeight: 1 }}>G</span>
        <span style={{ position: 'absolute', right: 2, bottom: 1, width: 4, height: 4, background: 'var(--accent)' }}/>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span className="display" style={{ fontWeight: 700, fontSize: 14, letterSpacing: '0.04em' }}>GNS</span>
        <span className="mono" style={{ fontSize: 8, color: 'var(--ink-3)', letterSpacing: '0.16em', marginTop: 2 }}>NET.SVC v1.0</span>
      </div>
    </div>
  );
}

function NavLink({ ix, label, on, onClick }) {
  return (
    <button onClick={onClick} style={{
      appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer',
      padding: '0 14px', height: 60, display: 'flex', alignItems: 'center', gap: 8,
      color: on ? 'var(--ink)' : 'var(--ink-3)',
      borderBottom: on ? '2px solid var(--accent)' : '2px solid transparent',
      fontFamily: 'inherit',
      transition: 'color .15s',
    }}
    onMouseEnter={e => { if (!on) e.currentTarget.style.color = 'var(--ink-2)'; }}
    onMouseLeave={e => { if (!on) e.currentTarget.style.color = 'var(--ink-3)'; }}
    >
      <span className="mono caps" style={{ fontSize: 9, opacity: 0.6 }}>{ix}</span>
      <span className="caps" style={{ fontSize: 12 }}>{label}</span>
    </button>
  );
}

function TopBar({ screen, setScreen, onCodeSubmit, onOpenNotif, notifCount = 2, onOpenProfile, inRoom = null }) {
  const [code, setCode] = React.useState('');
  const submit = () => {
    if (code.trim().length >= 4) {
      onCodeSubmit && onCodeSubmit(code.trim().toUpperCase());
      setCode('');
    }
  };
  return (
    <div style={{
      height: 60, display: 'flex', alignItems: 'center', gap: 0,
      padding: '0 20px',
      borderBottom: '1px solid var(--line-2)',
      background: 'color-mix(in srgb, var(--bg) 80%, transparent)',
      backdropFilter: 'blur(12px) saturate(140%)',
      position: 'sticky', top: 0, zIndex: 50,
    }}>
      <div style={{ cursor: 'pointer' }} onClick={() => setScreen('lobby')}>
        <Logo />
      </div>
      <div style={{ width: 1, height: 28, background: 'var(--line-2)', marginLeft: 20, marginRight: 4 }}/>
      <NavLink ix="01" label="로비" on={screen === 'lobby'} onClick={() => setScreen('lobby')} />
      <NavLink ix="02" label={inRoom ? '내 방 ● LIVE' : '내 방'} on={screen === 'room'} onClick={() => inRoom && setScreen('room')} />
      <NavLink ix="03" label="친구" on={false} onClick={() => {}} />

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Code input */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 0,
          border: '1px solid var(--line-2)', background: 'var(--paper-hi)',
          height: 34, paddingLeft: 10,
        }}>
          <span className="mono caps" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.16em' }}>CODE</span>
          <input
            value={code}
            onChange={e => setCode(e.target.value.toUpperCase())}
            onKeyDown={e => { if (e.key === 'Enter') submit(); }}
            placeholder="A3K7QM"
            maxLength={6}
            style={{
              appearance: 'none', border: 'none', background: 'transparent', outline: 'none',
              width: 90, padding: '0 8px', color: 'var(--ink)',
              fontFamily: 'JetBrains Mono, monospace', fontSize: 13, letterSpacing: '0.18em', fontWeight: 600,
            }}
          />
          <button onClick={submit} style={{
            appearance: 'none', border: 'none', cursor: 'pointer',
            width: 32, height: 32, background: code.length >= 4 ? 'var(--accent)' : 'transparent',
            color: code.length >= 4 ? 'var(--accent-on)' : 'var(--ink-3)',
            display: 'grid', placeItems: 'center', borderLeft: '1px solid var(--line-2)',
            transition: 'background .15s',
          }}>→</button>
        </div>

        {/* Notifications */}
        <button className="btn icon ghost" style={{ position: 'relative', borderRadius: 0 }} onClick={onOpenNotif}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M3 5a4 4 0 0 1 8 0v3l1.5 2H1.5L3 8V5z"/>
            <path d="M6 11.5c.3.5.7.5 1 .5s.7 0 1-.5"/>
          </svg>
          {notifCount > 0 && (
            <span style={{ position: 'absolute', top: 4, right: 4, width: 6, height: 6, background: 'var(--accent)', borderRadius: '50%' }}/>
          )}
        </button>

        {/* Profile */}
        <button onClick={onOpenProfile} style={{
          appearance: 'none', border: '1px solid var(--line-2)', background: 'var(--paper-hi)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 8, height: 34, padding: '0 6px 0 10px',
        }}>
          <span className="caps" style={{ fontSize: 11, fontWeight: 600 }}>나</span>
          <Avatar name="나" size={24} />
        </button>
      </div>
    </div>
  );
}

// Right rail: live ticker showing recent room activity
function ActivityTicker() {
  const events = [
    { t: '방금', text: '히든 → 발로 듀오 입장', kind: 'join' },
    { t: '0:34', text: 'CS2 5스택 // 풀방', kind: 'full' },
    { t: '0:42', text: '롤 칼바람 // 8분 남음', kind: 'soon' },
    { t: '1:02', text: '오버워치 경쟁 신규', kind: 'new' },
    { t: '1:18', text: '데바데 한판 // 마감', kind: 'close' },
    { t: '2:04', text: 'TFT 더블업 신규', kind: 'new' },
    { t: '3:12', text: '발로 5스택 // 닫힘', kind: 'close' },
  ];
  const cols = {
    join: 'var(--success)', full: 'var(--ink-3)', soon: 'var(--danger)', new: 'var(--accent)', close: 'var(--ink-4)',
  };
  return (
    <div className="surface" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span className="pulse"/>
        <span className="caps mono" style={{ fontSize: 10, letterSpacing: '0.16em' }}>LIVE FEED</span>
        <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)' }}>지난 5분</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontFamily: 'JetBrains Mono, monospace', fontSize: 11 }}>
        {events.map((e, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, color: 'var(--ink-2)' }}>
            <span style={{ color: 'var(--ink-3)', width: 36, flexShrink: 0 }}>{e.t}</span>
            <span style={{ width: 6, height: 6, marginTop: 4, borderRadius: 0, background: cols[e.kind], flexShrink: 0 }}/>
            <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { Logo, NavLink, TopBar, ActivityTicker });
