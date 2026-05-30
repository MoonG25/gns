// GNS — P1 Modals / Dialogs
// Inline (no fixed overlay) variants for the canvas; rendered through the
// prototype's Overlay wrapper in gns-app.jsx.

// ═══════════════════════════════════════════════════════════════
// A. AUTH ACCOUNT-LINK MODALS
// ═══════════════════════════════════════════════════════════════

// ─── 소셜 계정 추가 연결 ────────────────────────────────────────
function ConnectAccountsDialog({ onClose, onConnect }) {
  const linked = [
    { id: 'discord', name: 'DISCORD',  ico: '💬', sub: 'leo#0042',           color: '#5865F2', primary: true,  connected: true },
    { id: 'steam',   name: 'STEAM',    ico: '🎮', sub: '76561198xxxxxxxxx',   color: '#1b2838', primary: false, connected: true },
    { id: 'google',  name: 'GOOGLE',   ico: 'G',  sub: '연결되지 않음',        color: '#ffffff', primary: false, connected: false },
    { id: 'riot',    name: 'RIOT',     ico: 'R',  sub: '연결되지 않음',        color: '#d13639', primary: false, connected: false },
  ];
  return (
    <div className="surface notch" style={{
      width: 560, background: 'var(--paper)', border: '1px solid var(--line)',
    }}>
      <ModalHeader ix="LINK" title="계정 연결 관리" sub="여러 소셜로 같은 GNS 계정에 로그인할 수 있어요. 게임 ID 연동은 별개로 진행해 주세요." onClose={onClose} />

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {linked.map(p => (
          <div key={p.id} style={{
            display: 'flex', alignItems: 'center', gap: 14, padding: 14,
            border: p.primary ? '1px solid var(--ink)' : '1px solid var(--line-2)',
            background: p.connected ? 'var(--paper-hi)' : 'var(--paper)',
          }}>
            <div style={{ width: 40, height: 40, background: p.color, color: p.color === '#ffffff' ? 'var(--ink)' : 'var(--paper)',
              display: 'grid', placeItems: 'center', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18 }}>{p.ico}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 700 }}>{p.name}</span>
                {p.primary && (
                  <span className="mono" style={{ fontSize: 9, color: 'var(--accent)', letterSpacing: '0.12em', fontWeight: 700,
                    padding: '1px 6px', border: '1px solid var(--accent)' }}>● PRIMARY</span>
                )}
                {p.connected && !p.primary && (
                  <span className="mono" style={{ fontSize: 9, color: 'var(--success)', letterSpacing: '0.1em', fontWeight: 600,
                    padding: '1px 5px', background: 'color-mix(in srgb, var(--success) 12%, transparent)' }}>✓ 연결됨</span>
                )}
              </div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 3, letterSpacing: '0.02em' }}>{p.sub}</div>
            </div>
            {p.connected ? (
              <button className="btn ghost sm" disabled={p.primary} style={{ fontSize: 11, opacity: p.primary ? 0.4 : 1 }}>
                {p.primary ? '주 계정' : '해제'}
              </button>
            ) : (
              <button className="btn sm" onClick={() => onConnect && onConnect(p.id)} style={{ fontSize: 11 }}>+ 연결</button>
            )}
          </div>
        ))}

        <div style={{ padding: 12, background: 'var(--paper-2)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ color: 'var(--ink-3)', fontSize: 14 }}>💡</span>
          <div style={{ fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.55 }}>
            <b style={{ color: 'var(--ink)' }}>주 계정(PRIMARY)</b>은 닉네임 · 이메일의 출처예요. 변경은 마이페이지 → 계정 → 주 계정 변경에서 할 수 있어요.
            추가 연결한 계정으로도 로그인 가능 · 같은 GNS 계정으로 접속됩니다.
          </div>
        </div>
      </div>

      <div style={{ padding: '14px 24px', borderTop: '1px solid var(--line-2)', display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn primary" onClick={onClose}>완료</button>
      </div>
    </div>
  );
}

// ─── 소셜 계정 연결 해제 확인 ───────────────────────────────────
function DisconnectProviderDialog({ provider = { name: 'GOOGLE', ico: 'G', color: '#ffffff', sub: 'leo.gns@example.com', alone: false }, onCancel, onConfirm }) {
  // alone=true means it's the only remaining provider; cannot be disconnected
  return (
    <div className="surface notch" style={{
      width: 460, background: 'var(--paper)', border: '1px solid var(--line)',
    }}>
      <div style={{ padding: '18px 24px 14px', borderBottom: '1px solid var(--line-2)' }}>
        <div className="caps mono" style={{ fontSize: 10, color: provider.alone ? 'var(--warn)' : 'var(--ink-3)', letterSpacing: '0.16em' }}>
          {provider.alone ? '⚠ CANNOT DISCONNECT' : '• DISCONNECT'}
        </div>
        <h2 className="display" style={{ margin: '4px 0 0', fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>
          {provider.alone ? '마지막 로그인 방법이에요' : `${provider.name} 연결을 해제할까요?`}
        </h2>
        <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4 }}>
          {provider.alone
            ? '이 계정을 해제하면 GNS에 다시 로그인할 방법이 없어집니다.'
            : '다음부터는 이 소셜로는 로그인할 수 없어요.'}
        </div>
      </div>

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Provider card */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14,
          border: '1px solid var(--line-2)', background: 'var(--paper-hi)' }}>
          <div style={{ width: 40, height: 40, background: provider.color, color: provider.color === '#ffffff' ? 'var(--ink)' : 'var(--paper)',
            display: 'grid', placeItems: 'center', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18 }}>{provider.ico}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{provider.name}</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>{provider.sub}</div>
          </div>
        </div>

        {provider.alone ? (
          // alone state - cannot proceed
          <div style={{ padding: 14, border: '1px solid var(--warn)',
            background: 'color-mix(in srgb, var(--warn) 6%, var(--paper-hi))', fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.55 }}>
            <b style={{ color: 'var(--ink)' }}>먼저 다른 소셜을 연결</b>하거나, 계정 자체를 탈퇴해 주세요.<br/>
            마이페이지 → 계정 → <b>+ 연결</b> 버튼으로 추가 소셜을 묶을 수 있어요.
          </div>
        ) : (
          // normal state - data retention info
          <div>
            <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.14em', marginBottom: 8 }}>해제 후 어떻게 되나요?</div>
            <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper-hi)' }}>
              {[
                { icon: '✓', t: 'GNS 닉네임 · 방 이력은 유지', kind: 'keep' },
                { icon: '✓', t: '다른 연결된 소셜로 계속 로그인 가능', kind: 'keep' },
                { icon: '✕', t: `${provider.name}으로의 로그인 불가`, kind: 'lose' },
                { icon: '✕', t: `${provider.name}의 이메일 정보 삭제`, kind: 'lose' },
              ].map((x, i) => (
                <div key={i} style={{ padding: '8px 12px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 8,
                  borderBottom: i < 3 ? '1px solid var(--line-3)' : 'none' }}>
                  <span style={{ color: x.kind === 'keep' ? 'var(--success)' : 'var(--danger)', fontFamily: 'JetBrains Mono, monospace' }}>{x.icon}</span>
                  <span style={{ color: x.kind === 'keep' ? 'var(--ink)' : 'var(--ink-2)' }}>{x.t}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={{ padding: '14px 24px', borderTop: '1px solid var(--line-2)', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <button className="btn ghost" onClick={onCancel}>{provider.alone ? '닫기' : '취소'}</button>
        {!provider.alone && <button className="btn danger" onClick={onConfirm}>해제하기</button>}
      </div>
    </div>
  );
}


Object.assign(window, {
  ConnectAccountsDialog, DisconnectProviderDialog,
});
