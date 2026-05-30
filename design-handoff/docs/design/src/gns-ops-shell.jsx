// GNS Ops Console — Shell, navigation, common ops-specific components.
// Different visual tone from the user-facing app: cool/slate, data-dense,
// persistent left sidebar, violet accent for sanctions/escalations.

// ─── OpsShell ────────────────────────────────────────────────────
function OpsShell({ active = 'dashboard', children, urgent = {} }) {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: '100%',
      background: 'var(--bg)', color: 'var(--ink)',
    }}>
      <OpsSideBar active={active} urgent={urgent} />
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, minHeight: 0 }}>
        <OpsTopBar />
        <main style={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  );
}

function OpsSideBar({ active, urgent = {} }) {
  const items = [
    { id: 'dashboard',     ix: 'D',  label: 'Dashboard',     hint: '오늘의 현황' },
    { id: 'reports',       ix: 'R',  label: 'Reports',       hint: '신고 큐', count: urgent.reports },
    { id: 'users',         ix: 'U',  label: 'Users',         hint: '회원 조회' },
    { id: 'sanctions',     ix: 'S',  label: 'Sanctions',     hint: '제재 이력' },
    { id: 'announcements', ix: 'A',  label: 'Announcements', hint: '공지 / 배너' },
    { id: 'maintenance',   ix: 'M',  label: 'Maintenance',   hint: '점검 예약', count: urgent.maint },
    { id: 'audit',         ix: 'L',  label: 'Audit Log',     hint: '운영자 활동' },
  ];
  return (
    <aside style={{
      borderRight: '1px solid var(--line-2)', background: 'var(--paper)',
      display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, alignSelf: 'start',
      height: '100%', minHeight: '100vh',
    }}>
      {/* Brand */}
      <div style={{ padding: '18px 18px 22px', borderBottom: '1px solid var(--line-2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 28, height: 28, background: 'var(--ink)', color: 'var(--paper)',
            display: 'grid', placeItems: 'center', fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700, fontSize: 13, letterSpacing: '-0.04em',
          }}>G</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="display" style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.1 }}>GNS Ops</span>
            <span className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.12em' }}>INTERNAL · v0.3</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '14px 8px', display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
        <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.16em', padding: '6px 12px 8px' }}>WORKBENCH</div>
        {items.map(it => {
          const on = it.id === active;
          return (
            <div key={it.id} style={{
              padding: '8px 12px',
              background: on ? 'var(--ink)' : 'transparent',
              color: on ? 'var(--paper)' : 'var(--ink)',
              borderLeft: on ? '2px solid var(--accent)' : '2px solid transparent',
              display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
            }}>
              <span className="mono" style={{
                fontSize: 10, letterSpacing: '0.1em',
                color: on ? 'rgba(250,250,250,0.5)' : 'var(--ink-3)',
                width: 14,
              }}>{it.ix}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{it.label}</div>
                <div className="mono" style={{ fontSize: 9, color: on ? 'rgba(250,250,250,0.5)' : 'var(--ink-3)', letterSpacing: '0.04em', marginTop: 1 }}>{it.hint}</div>
              </div>
              {it.count > 0 && (
                <span className="mono" style={{
                  fontSize: 10, fontWeight: 600,
                  padding: '2px 6px', minWidth: 22, textAlign: 'center',
                  background: on ? 'var(--accent)' : 'var(--accent)',
                  color: 'var(--paper)',
                  letterSpacing: '0.04em',
                }}>{it.count}</span>
              )}
            </div>
          );
        })}
      </nav>

      {/* Operator card */}
      <div style={{ padding: 14, borderTop: '1px solid var(--line-2)', background: 'var(--paper-2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, background: 'var(--accent)', color: 'var(--paper)',
            display: 'grid', placeItems: 'center', fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700, fontSize: 14 }}>K</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 600 }}>김운영 <span className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>· L2</span></div>
            <div className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.04em', marginTop: 1 }}>ops.kim · 2FA ✓</div>
          </div>
        </div>
        <div className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.06em', marginTop: 10, lineHeight: 1.5 }}>
          14:24 KST · 세션 02:47:12<br/>
          모든 행동은 감사 로그에 기록됩니다
        </div>
      </div>
    </aside>
  );
}

function OpsTopBar() {
  return (
    <header style={{
      height: 52, borderBottom: '1px solid var(--line-2)', background: 'var(--paper)',
      display: 'flex', alignItems: 'center', padding: '0 22px', gap: 16,
    }}>
      <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em' }}>
        <span className="pulse" style={{ marginRight: 6, color: 'var(--success)' }}>●</span>
        PROD · ap-northeast-2
      </div>

      {/* Global search */}
      <div style={{ flex: 1, maxWidth: 460, marginLeft: 16 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '6px 12px', border: '1px solid var(--line-2)', background: 'var(--paper-hi)',
        }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ color: 'var(--ink-3)' }}>
            <circle cx="5" cy="5" r="3.5"/><path d="M7.5 7.5L11 11"/>
          </svg>
          <span style={{ flex: 1, fontSize: 12, color: 'var(--ink-3)' }}>유저 · 방 · 신고 ID · 이메일 검색</span>
          <span className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.08em',
            padding: '1px 6px', border: '1px solid var(--line-2)' }}>⌘K</span>
        </div>
      </div>

      {/* Right items */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginLeft: 'auto' }}>
        <button className="btn ghost" style={{ fontSize: 11, padding: '4px 10px' }}>
          <span className="mono" style={{ marginRight: 4, color: 'var(--danger)' }}>●</span>
          긴급 1
        </button>
        <span style={{ height: 18, width: 1, background: 'var(--line-2)' }}/>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>BUILD 2026-05-26-14:08</div>
      </div>
    </header>
  );
}

// ─── shared ops components ───────────────────────────────────────

function OpsPageHeader({ ix, title, sub, actions }) {
  return (
    <div style={{
      padding: '24px 28px 18px', borderBottom: '1px solid var(--line-2)', background: 'var(--paper)',
      display: 'flex', alignItems: 'flex-end', gap: 16,
    }}>
      <div style={{ flex: 1 }}>
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.18em' }}>{ix}</div>
        <h1 className="display" style={{ margin: '4px 0 2px', fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>{title}</h1>
        {sub && <div style={{ fontSize: 12, color: 'var(--ink-2)' }}>{sub}</div>}
      </div>
      {actions && <div style={{ display: 'flex', gap: 8 }}>{actions}</div>}
    </div>
  );
}

// KPI tile for dashboard
function OpsKpi({ label, value, delta, kind = 'neutral', sparkline }) {
  const kindColor = { up: 'var(--success)', down: 'var(--danger)', warn: 'var(--warn)', neutral: 'var(--ink-3)' }[kind];
  return (
    <div style={{
      border: '1px solid var(--line-2)', background: 'var(--paper)',
      padding: 16, display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0,
    }}>
      <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.16em' }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span className="display tnum" style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1 }}>{value}</span>
        {delta && (
          <span className="mono" style={{ fontSize: 10, color: kindColor, letterSpacing: '0.04em' }}>{delta}</span>
        )}
      </div>
      {sparkline && (
        <svg viewBox="0 0 100 22" preserveAspectRatio="none" style={{ width: '100%', height: 22, marginTop: 4 }}>
          <polyline points={sparkline} fill="none" stroke={kindColor} strokeWidth="1.2" />
        </svg>
      )}
    </div>
  );
}

// Status pill for ops tables
function OpsPill({ kind, children }) {
  const styles = {
    pending:    { bg: 'color-mix(in srgb, var(--warn) 12%, transparent)',    fg: 'var(--warn)' },
    review:     { bg: 'color-mix(in srgb, var(--accent) 12%, transparent)',  fg: 'var(--accent)' },
    resolved:   { bg: 'color-mix(in srgb, var(--success) 12%, transparent)', fg: 'var(--success)' },
    rejected:   { bg: 'var(--paper-2)',                                       fg: 'var(--ink-3)' },
    suspended:  { bg: 'color-mix(in srgb, var(--danger) 12%, transparent)',  fg: 'var(--danger)' },
    banned:     { bg: 'var(--ink)',                                           fg: 'var(--paper)' },
    high:       { bg: 'var(--danger)',                                        fg: 'var(--paper)' },
    medium:     { bg: 'color-mix(in srgb, var(--warn) 18%, transparent)',    fg: 'var(--warn)' },
    low:        { bg: 'var(--paper-2)',                                       fg: 'var(--ink-3)' },
    overdue:    { bg: 'var(--danger)',                                        fg: 'var(--paper)' },
  };
  const s = styles[kind] || styles.low;
  return (
    <span className="mono" style={{
      fontSize: 9, padding: '2px 6px', background: s.bg, color: s.fg, letterSpacing: '0.1em',
      textTransform: 'uppercase', lineHeight: 1.4, whiteSpace: 'nowrap',
    }}>{children}</span>
  );
}

// Section divider for layouts
function OpsSection({ title, hint, actions, children, dense = false }) {
  return (
    <section style={{ marginBottom: dense ? 16 : 24 }}>
      <div style={{
        display: 'flex', alignItems: 'baseline', gap: 12, padding: '0 0 8px',
        borderBottom: '1px solid var(--line-2)', marginBottom: 12,
      }}>
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em' }}>{title}</div>
        {hint && <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>{hint}</span>}
        {actions && <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>{actions}</div>}
      </div>
      {children}
    </section>
  );
}

// Table primitives — data-dense
function OpsTable({ cols, rows, onRowClick }) {
  return (
    <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)', overflow: 'hidden' }}>
      <div style={{
        display: 'grid', gridTemplateColumns: cols.map(c => c.w || '1fr').join(' '),
        background: 'var(--paper-2)', borderBottom: '1px solid var(--line-2)',
      }}>
        {cols.map((c, i) => (
          <div key={i} className="caps mono" style={{
            padding: '8px 12px', fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.14em',
            borderRight: i < cols.length - 1 ? '1px solid var(--line-3)' : 'none',
          }}>{c.label}</div>
        ))}
      </div>
      {rows.map((row, ri) => (
        <div key={ri} style={{
          display: 'grid', gridTemplateColumns: cols.map(c => c.w || '1fr').join(' '),
          borderBottom: ri < rows.length - 1 ? '1px solid var(--line-3)' : 'none',
          background: row._highlight ? 'color-mix(in srgb, var(--danger) 5%, var(--paper))' : 'var(--paper)',
        }}>
          {cols.map((c, ci) => (
            <div key={ci} style={{
              padding: '10px 12px', fontSize: 12, color: 'var(--ink)',
              borderRight: ci < cols.length - 1 ? '1px solid var(--line-3)' : 'none',
              display: 'flex', alignItems: 'center', gap: 8, minWidth: 0,
              fontFamily: c.mono ? 'JetBrains Mono, monospace' : 'inherit',
              letterSpacing: c.mono ? '0.02em' : 0,
            }}>{row[c.key]}</div>
          ))}
        </div>
      ))}
    </div>
  );
}

// Avatar for ops list (initial-based, no user-shared module dep)
function OpsAvatar({ name, size = 24, danger }) {
  return (
    <div style={{
      width: size, height: size, fontSize: size * 0.45,
      background: danger ? 'var(--danger)' : 'var(--ink)', color: 'var(--paper)',
      display: 'grid', placeItems: 'center',
      fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600,
      flexShrink: 0,
    }}>{(name || '?').slice(0, 1)}</div>
  );
}

Object.assign(window, {
  OpsShell, OpsSideBar, OpsTopBar,
  OpsPageHeader, OpsKpi, OpsPill, OpsSection, OpsTable, OpsAvatar,
});
