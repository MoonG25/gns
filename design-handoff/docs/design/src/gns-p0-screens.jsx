// GNS — P0 Screens (Account flows / System / Policy / Room edge)
// Companion to gns-extra-screens.jsx. Adds the screens identified as
// launch-critical in "GNS Missing Screens.html".

// ─── shared helpers ─────────────────────────────────────────────

function CheckBox({ on, danger }) {
  return (
    <div style={{
      width: 18, height: 18, border: `1.5px solid ${on ? (danger ? 'var(--danger)' : 'var(--ink)') : 'var(--ink-3)'}`,
      background: on ? (danger ? 'var(--danger)' : 'var(--ink)') : 'transparent',
      display: 'grid', placeItems: 'center', color: 'var(--paper)', fontSize: 11, lineHeight: 1, flexShrink: 0,
      transition: 'all .12s',
    }}>{on ? '✓' : ''}</div>
  );
}

function MiniLogo({ size = 28 }) {
  return (
    <div style={{
      width: size, height: size, background: 'var(--ink)', color: 'var(--paper)',
      display: 'grid', placeItems: 'center', fontFamily: "'Space Grotesk', sans-serif",
      fontWeight: 700, fontSize: size * 0.42, letterSpacing: '-0.04em', flexShrink: 0,
    }}>G</div>
  );
}


// ═══════════════════════════════════════════════════════════════
// A. ACCOUNT FLOWS
// ═══════════════════════════════════════════════════════════════

// ─── 약관 동의 단계 ──────────────────────────────────────────────
function ConsentScreen({ onContinue, onCancel, onViewPolicy, identity }) {
  const [agreed, setAgreed] = React.useState({ tos: true, privacy: true, age: false, marketing: false });
  const toggle = (k) => setAgreed(a => ({ ...a, [k]: !a[k] }));
  const allToggle = () => {
    const all = agreed.tos && agreed.privacy && agreed.age && agreed.marketing;
    setAgreed({ tos: !all, privacy: !all, age: !all, marketing: !all });
  };
  const id = identity || { provider: 'DISCORD', name: 'leo_gns#4421', email: 'leo.gns@example.com', initial: 'D', color: '#5865F2' };
  const required = [
    { id: 'tos',     title: '이용약관 동의',          desc: 'GNS 서비스 이용에 관한 기본 규칙', v: 'v1.0',  link: '전문 보기 →', doc: 'tos' },
    { id: 'privacy', title: '개인정보 수집·이용 동의', desc: '닉네임, 이메일, 게임 ID, 접속 로그를 1년 보관', v: 'v1.0', link: '전문 보기 →', doc: 'privacy' },
    { id: 'age',     title: '만 14세 이상입니다',     desc: '국내법상 14세 미만은 GNS를 이용할 수 없어요', v: '', link: '', doc: null },
  ];
  const optional = [
    { id: 'marketing', title: '마케팅 정보 수신', desc: '신규 게임 매칭 · 이벤트 · 운영 공지를 이메일로' },
  ];
  const allRequiredOn = required.every(r => agreed[r.id]);
  const allOn = agreed.tos && agreed.privacy && agreed.age && agreed.marketing;

  return (
    <div style={{ minHeight: '100vh', padding: '56px 24px', display: 'flex', justifyContent: 'center',
      background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div style={{ width: '100%', maxWidth: 560 }}>
        {/* Header strip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
          <MiniLogo size={32} />
          <div style={{ flex: 1 }}>
            <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.18em' }}>08 // CONSENT</div>
            <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 2 }}>마지막 단계예요</div>
          </div>
          <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>3 / 3</div>
        </div>

        <h1 className="display" style={{ margin: '0 0 8px', fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
          시작 전에<br/>몇 가지만 확인할게요
        </h1>
        <p style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6, margin: '0 0 28px' }}>
          소셜 로그인은 끝났어요. 아래 항목에 동의하면 즉시 GNS를 사용할 수 있어요. 동의 내역은 언제든 프로필 → 계정에서 다시 확인할 수 있어요.
        </p>

        {/* Identity card */}
        <div className="surface-hi" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, border: '1px solid var(--line-2)' }}>
          <div style={{ width: 40, height: 40, background: id.color, color: 'var(--paper)', display: 'grid', placeItems: 'center', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18 }}>{id.initial}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{id.name}</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2, letterSpacing: '0.04em' }}>{id.provider} · {id.email}</div>
          </div>
          <button onClick={onCancel} style={{ appearance: 'none', background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }} className="mono">
            <span style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.1em' }}>다른 계정으로 →</span>
          </button>
        </div>

        {/* Master toggle */}
        <div onClick={allToggle} style={{ border: '1px solid var(--ink)', background: 'var(--paper-hi)', padding: '14px 16px',
          display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6, cursor: 'pointer' }}>
          <CheckBox on={allOn} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>전체 동의</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>아래 모든 항목 (선택 포함)</div>
          </div>
        </div>

        {/* Required items */}
        <div style={{ border: '1px solid var(--line-2)', borderTop: 'none', background: 'var(--paper)' }}>
          {required.map((r, i) => {
            const on = agreed[r.id];
            return (
              <div key={r.id} onClick={() => toggle(r.id)} style={{
                padding: '14px 16px', display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer',
                borderBottom: i < required.length - 1 ? '1px solid var(--line-3)' : 'none',
                background: on ? 'var(--paper-hi)' : 'transparent',
              }}>
                <CheckBox on={on} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{r.title}</span>
                    <span className="mono" style={{ fontSize: 9, color: 'var(--danger)', border: '1px solid var(--danger)', padding: '1px 4px', letterSpacing: '0.06em' }}>필수</span>
                    {r.v && <span className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>{r.v}</span>}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.5 }}>{r.desc}</div>
                </div>
                {r.link && (
                  <button onClick={(e) => { e.stopPropagation(); onViewPolicy && onViewPolicy(r.doc); }}
                    style={{ appearance: 'none', background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0, marginTop: 2 }}>
                    <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>{r.link}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Optional items */}
        <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.16em', margin: '20px 0 6px' }}>선택 항목</div>
        <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)' }}>
          {optional.map(o => (
            <div key={o.id} onClick={() => toggle(o.id)} style={{ padding: '14px 16px', display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer' }}>
              <CheckBox on={agreed[o.id]} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{o.title}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.5 }}>{o.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 28, display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em', flex: 1, lineHeight: 1.5 }}>
            나가면 가입이 취소돼요<br/>이미 가입했다면 → 로그인
          </span>
          <button className="btn ghost" onClick={onCancel}>취소</button>
          <button className="btn primary lg" disabled={!allRequiredOn} onClick={() => allRequiredOn && onContinue && onContinue(agreed)}>동의하고 시작 →</button>
        </div>
      </div>
    </div>
  );
}

// ─── OAuth 콜백 / 처리 중 ────────────────────────────────────────
function OAuthCallbackScreen({ provider = 'discord', onContinue, onCancel, auto = false }) {
  const providers = {
    discord: { name: 'Discord', color: '#5865F2', initial: 'D' },
    google:  { name: 'Google',  color: '#fafafa', initial: 'G' },
    steam:   { name: 'Steam',   color: '#1b2838', initial: 'S' },
  };
  const p = providers[provider] || providers.discord;
  const [step, setStep] = React.useState(2);
  React.useEffect(() => {
    if (!auto) return;
    const t1 = setTimeout(() => setStep(3), 1000);
    const t2 = setTimeout(() => onContinue && onContinue(provider), 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [auto, provider, onContinue]);
  const steps = [
    { i: 1, t: '인증 토큰 받기',      s: 'done' },
    { i: 2, t: '프로필 정보 가져오기', s: step >= 3 ? 'done' : 'active' },
    { i: 3, t: 'GNS 세션 만들기',    s: step >= 3 ? 'active' : 'pending' },
  ];
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 40,
      background: 'color-mix(in srgb, var(--ink) 95%, var(--accent))', color: 'var(--paper)',
      position: 'relative', overflow: 'hidden' }}>
      {/* Subtle grid bg */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.08, pointerEvents: 'none',
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, rgba(255,255,255,0.6) 0 1px, transparent 1px 32px)' }}/>

      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 380, textAlign: 'center' }}>
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--accent)', letterSpacing: '0.2em', marginBottom: 24 }}>
          08-A // OAUTH CALLBACK
        </div>

        {/* Provider tile */}
        <div style={{ width: 84, height: 84, background: p.color, color: p.initial === 'G' ? '#1a1a1a' : 'var(--paper)',
          display: 'grid', placeItems: 'center', margin: '0 auto 24px',
          fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 40, position: 'relative',
          boxShadow: '0 12px 40px rgba(0,0,0,0.4)' }}>
          {p.initial}
          {/* Pulse ring */}
          <div style={{ position: 'absolute', inset: -6, border: '1px solid rgba(255,255,255,0.3)',
            animation: 'pulse 2s ease-out infinite' }}/>
        </div>

        <h1 className="display" style={{ margin: '0 0 6px', fontSize: 28, fontWeight: 700, letterSpacing: '-0.01em' }}>
          {p.name}로 들어가는 중...
        </h1>
        <div style={{ fontSize: 12, color: 'rgba(250,250,250,0.55)', marginBottom: 32 }}>
          잠시만 기다려주세요 · 보통 2~3초 걸려요
        </div>

        {/* Step indicator */}
        <div style={{ border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(0,0,0,0.25)', padding: 14, textAlign: 'left' }}>
          {steps.map((s, i) => (
            <div key={s.i} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0',
              borderBottom: i < steps.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
              opacity: s.s === 'pending' ? 0.4 : 1,
            }}>
              <div style={{
                width: 18, height: 18, fontSize: 9, display: 'grid', placeItems: 'center',
                background: s.s === 'done' ? 'var(--paper)' : s.s === 'active' ? 'var(--accent)' : 'transparent',
                color: s.s === 'done' ? 'var(--ink)' : 'var(--paper)',
                border: s.s === 'pending' ? '1px solid rgba(255,255,255,0.3)' : 'none',
                fontFamily: 'JetBrains Mono, monospace', fontWeight: 600,
              }}>{s.s === 'done' ? '✓' : s.i}</div>
              <span style={{ flex: 1, fontSize: 12 }}>{s.t}</span>
              {s.s === 'active' && <span className="mono" style={{ fontSize: 9, color: 'var(--accent)', letterSpacing: '0.08em' }}>● 진행 중</span>}
              {s.s === 'done' && <span className="mono" style={{ fontSize: 9, color: 'rgba(250,250,250,0.5)', letterSpacing: '0.08em' }}>0.4s</span>}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
          <span className="mono" style={{ fontSize: 10, color: 'rgba(250,250,250,0.4)', letterSpacing: '0.06em' }}>10초 이상 걸리면 자동으로 취소합니다</span>
          <button onClick={onCancel} className="btn ghost" style={{ color: 'rgba(250,250,250,0.7)', borderColor: 'rgba(250,250,250,0.2)' }}>취소</button>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.4); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// LoginFailedScreen / KickedScreen — defined after ErrorPageWithChildren below
// (they need the children-enabled wrapper)


// ═══════════════════════════════════════════════════════════════
// F. SYSTEM / OPERATIONS
// ═══════════════════════════════════════════════════════════════

// ─── 서비스 점검 안내 ──────────────────────────────────────────
function MaintenanceScreen({ onStatus, onCommunity, onRefresh }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
      alignItems: 'center', padding: 60, gap: 18, textAlign: 'center', background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>

      <div className="caps mono" style={{ fontSize: 11, color: 'var(--warn)', letterSpacing: '0.22em' }}>
        SERVICE // SCHEDULED MAINTENANCE · 503
      </div>

      {/* progress bar visual */}
      <div style={{ width: 360, marginTop: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
          fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>
          <span>03:00 시작</span>
          <span>06:00 종료 예정</span>
        </div>
        <div style={{ height: 8, background: 'var(--paper-2)', border: '1px solid var(--line-2)', position: 'relative' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '58%', background: 'var(--warn)' }}/>
          <div style={{ position: 'absolute', left: '58%', top: -4, bottom: -4, width: 2, background: 'var(--ink)' }}/>
        </div>
        <div className="mono" style={{ marginTop: 6, fontSize: 11, color: 'var(--ink-2)', letterSpacing: '0.04em' }}>
          1시간 44분 남음 · 약 58% 진행
        </div>
      </div>

      <h1 className="display" style={{ margin: '12px 0 0', fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', maxWidth: 600 }}>
        GNS는 잠시 쉬는 중이에요
      </h1>
      <div style={{ fontSize: 14, color: 'var(--ink-2)', maxWidth: 460, lineHeight: 1.6 }}>
        매칭 서버 점검을 위해 잠깐 멈췄어요. 끝나면 자동으로 다시 들어올 수 있고,<br/>
        진행 상황은 아래 공식 채널에서 실시간으로 알려드려요.
      </div>

      <div className="surface" style={{ padding: 16, maxWidth: 520, width: '100%', textAlign: 'left', marginTop: 8 }}>
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.14em', marginBottom: 10 }}>점검 내역</div>
        <ul style={{ margin: 0, padding: '0 0 0 18px', fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.7 }}>
          <li>방 매칭 알고리즘 v2 적용</li>
          <li>채팅 메시지 신고 기능 추가</li>
          <li>14세 미만 보호 시스템 강화</li>
        </ul>
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button className="btn ghost" onClick={onStatus}>상태 페이지</button>
        <button className="btn ghost" onClick={onCommunity}>💬 Discord 공지</button>
        <button className="btn primary" onClick={onRefresh}>자동 새로고침 ON</button>
      </div>

      <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em', marginTop: 12 }}>
        시간이 더 길어질 경우 등록된 이메일로 안내드릴게요
      </div>
    </div>
  );
}

// ─── 이용 정지 / 제재 안내 ─────────────────────────────────────
function SuspendedScreen({ onAppeal, onLogout, onPolicy }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
      alignItems: 'center', padding: 60, gap: 16, textAlign: 'center',
      background: 'var(--ink)', color: 'var(--paper)',
      backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 32px)' }}>

      <div className="caps mono" style={{ fontSize: 11, color: 'var(--danger)', letterSpacing: '0.22em' }}>
        ACCOUNT // SUSPENDED
      </div>

      <div style={{ width: 84, height: 84, border: '2px solid var(--danger)', color: 'var(--danger)',
        display: 'grid', placeItems: 'center', fontSize: 44, fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 700, margin: '8px 0' }}>!</div>

      <h1 className="display" style={{ margin: 0, fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', maxWidth: 620 }}>
        이 계정은 일시 정지됐어요
      </h1>

      <div style={{ fontSize: 13, color: 'rgba(250,250,250,0.6)', maxWidth: 460, lineHeight: 1.6 }}>
        운영정책 위반이 확인되어 GNS 사용이 잠시 제한됐어요.<br/>
        정지 사유와 기간은 아래와 같으며, 이의가 있다면 이의신청을 통해 검토받을 수 있어요.
      </div>

      <div style={{ width: '100%', maxWidth: 480, marginTop: 12, border: '1px solid rgba(250,250,250,0.15)', textAlign: 'left' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', borderBottom: '1px solid rgba(250,250,250,0.08)' }}>
          <div className="caps mono" style={{ padding: '12px 14px', fontSize: 10, color: 'rgba(250,250,250,0.5)', letterSpacing: '0.14em', background: 'rgba(255,255,255,0.03)' }}>사유</div>
          <div style={{ padding: '12px 14px', fontSize: 12, fontWeight: 600 }}>도배 · 외부 거래 권유 (운영정책 §4.2)</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', borderBottom: '1px solid rgba(250,250,250,0.08)' }}>
          <div className="caps mono" style={{ padding: '12px 14px', fontSize: 10, color: 'rgba(250,250,250,0.5)', letterSpacing: '0.14em', background: 'rgba(255,255,255,0.03)' }}>기간</div>
          <div style={{ padding: '12px 14px', fontSize: 12, fontWeight: 600, color: 'var(--danger)' }}>7일 · 2026-06-02 09:00 해제 예정</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', borderBottom: '1px solid rgba(250,250,250,0.08)' }}>
          <div className="caps mono" style={{ padding: '12px 14px', fontSize: 10, color: 'rgba(250,250,250,0.5)', letterSpacing: '0.14em', background: 'rgba(255,255,255,0.03)' }}>접수 신고</div>
          <div style={{ padding: '12px 14px', fontSize: 12 }}>3건 · 신고자 익명 처리</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr' }}>
          <div className="caps mono" style={{ padding: '12px 14px', fontSize: 10, color: 'rgba(250,250,250,0.5)', letterSpacing: '0.14em', background: 'rgba(255,255,255,0.03)' }}>검토일</div>
          <div style={{ padding: '12px 14px', fontSize: 12 }}>2026-05-26 14:22 KST</div>
        </div>
      </div>

      <div style={{ width: '100%', maxWidth: 480, padding: 14, border: '1px solid var(--danger)',
        background: 'color-mix(in srgb, var(--danger) 12%, var(--ink))', marginTop: 8, textAlign: 'left' }}>
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--danger)', letterSpacing: '0.14em', marginBottom: 6 }}>중복 위반 안내</div>
        <div style={{ fontSize: 12, color: 'rgba(250,250,250,0.85)', lineHeight: 1.5 }}>
          정지 기간 중 같은 위반이 다시 확인되면 <b>영구 정지</b>로 전환될 수 있어요. 자세한 기준은 운영정책 §4를 확인해주세요.
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button className="btn ghost" onClick={onPolicy} style={{ color: 'rgba(250,250,250,0.7)', borderColor: 'rgba(250,250,250,0.2)' }}>운영정책 읽기</button>
        <button className="btn ghost" onClick={onLogout} style={{ color: 'rgba(250,250,250,0.7)', borderColor: 'rgba(250,250,250,0.2)' }}>로그아웃</button>
        <button className="btn primary" onClick={onAppeal}>이의신청 →</button>
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// F. POLICY DOCUMENTS (long-form pages)
// ═══════════════════════════════════════════════════════════════

// Single reusable doc shell. Each policy passes its own articles.
function PolicyDocPage({ ix, code, title, version, effective, summary, articles, kind = 'tos', onClose }) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)' }}>
      <div style={{ maxWidth: 920, margin: '0 auto', padding: '48px 40px 80px' }}>
        {/* Doc header */}
        <div style={{ borderTop: '2px solid var(--ink)', paddingTop: 14, display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 32 }}>
          <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.18em' }}>
            <b style={{ color: 'var(--ink)' }}>{ix}</b> · {code}
          </div>
          <div className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>
            {version} · 시행 {effective}
          </div>
        </div>

        <h1 className="display" style={{ margin: '0 0 12px', fontSize: 44, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.05 }}>
          {title}
        </h1>
        <p style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6, margin: '0 0 32px', maxWidth: 640 }}>
          {summary}
        </p>

        {/* Two-col layout: TOC + body */}
        <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 40 }}>
          {/* TOC */}
          <aside style={{ position: 'sticky', top: 32, height: 'fit-content',
            borderTop: '1px solid var(--ink)', paddingTop: 14 }}>
            <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.16em', marginBottom: 12 }}>목차</div>
            <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6,
              fontFamily: 'JetBrains Mono, monospace', fontSize: 11, lineHeight: 1.4 }}>
              {articles.map((a, i) => (
                <li key={i} style={{ display: 'flex', gap: 8 }}>
                  <span style={{ color: 'var(--ink-3)', minWidth: 28 }}>§{String(i + 1).padStart(2, '0')}</span>
                  <span style={{ color: i === 0 ? 'var(--ink)' : 'var(--ink-2)', fontWeight: i === 0 ? 600 : 400 }}>{a.t}</span>
                </li>
              ))}
            </ol>
          </aside>

          {/* Body */}
          <article style={{ minWidth: 0 }}>
            {articles.map((a, i) => (
              <section key={i} style={{ marginBottom: 32, borderTop: '1px solid var(--line-2)', paddingTop: 16 }}>
                <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.14em', marginBottom: 4 }}>
                  §{String(i + 1).padStart(2, '0')} · ARTICLE
                </div>
                <h2 className="display" style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>{a.t}</h2>
                <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.7 }}>
                  {a.body}
                </div>
              </section>
            ))}

            {/* Doc footer */}
            <div style={{ borderTop: '2px solid var(--ink)', paddingTop: 14, marginTop: 32,
              display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em', flex: 1, lineHeight: 1.5 }}>
                개정 이력은 운영정책 §부칙 참조<br/>본 문서는 한국어를 정본으로 합니다
              </div>
              <button className="btn ghost" onClick={onClose}>← 닫기</button>
              <button className="btn primary" onClick={onClose}>동의하고 닫기 →</button>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}

// ─── 이용약관 전문 ─────────────────────────────────────────────
function ToSDocScreen({ onClose }) {
  const arts = [
    { t: '목적', body: <p style={{ margin: 0 }}>본 약관은 GNS(Game Network Service, 이하 "회사")가 제공하는 임시 게임방 매칭 서비스(이하 "서비스")를 이용함에 있어 회사와 회원 간의 권리·의무 및 책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.</p> },
    { t: '정의', body: <ul style={{ margin: 0, paddingLeft: 18 }}>
      <li>"회원"이란 본 약관에 동의하고 회사가 정한 절차에 따라 가입한 자를 말합니다.</li>
      <li>"방"이란 회원이 생성한 임시 매칭 공간으로, 모집 1시간 · 유지 24시간을 기본으로 합니다.</li>
      <li>"방장"이란 방을 생성한 회원, "멤버"란 방장이 아닌 참여 회원을 말합니다.</li>
    </ul> },
    { t: '약관의 게시와 개정', body: <p style={{ margin: 0 }}>회사는 본 약관을 회원이 쉽게 확인할 수 있도록 서비스 초기 화면 및 마이페이지 → 약관·도움말에 게시합니다. 회사는 관련 법령을 위배하지 않는 범위에서 본 약관을 개정할 수 있으며, 개정시 시행일과 개정 사유를 명시하여 시행일로부터 최소 7일 전 (회원에게 불리하거나 중대한 변경의 경우 30일 전)에 공지합니다.</p> },
    { t: '서비스의 제공 및 변경', body: <p style={{ margin: 0 }}>회사는 다음과 같은 서비스를 제공합니다: ① 임시 게임방 생성·참여 ② 모집 기간 동안의 채팅 ③ 방 종료 후 24시간 교신 ④ 외부 게임 ID 연동. 회사는 운영상 또는 기술상 필요한 경우 제공하고 있는 서비스의 전부 또는 일부를 변경할 수 있으며, 사전 고지 후 변경된 내용을 적용합니다.</p> },
    { t: '회원의 의무', body: <p style={{ margin: 0 }}>회원은 ① 타인의 정보 도용 ② 욕설·비방·차별 표현 ③ 외부 거래·금전 요구 ④ 미성년자 대상 부적절 행위 ⑤ 회사 운영 방해 등의 행위를 해서는 안 됩니다. 위반시 운영정책에 따라 경고·이용 제한·영구 정지 등의 조치를 받을 수 있습니다.</p> },
    { t: '회원 탈퇴 및 자격 상실', body: <p style={{ margin: 0 }}>회원은 언제든지 프로필 → 계정에서 탈퇴를 요청할 수 있으며, 회사는 즉시 처리합니다. 단, 통신비밀보호법 등 관계 법령에 의해 보존이 요구되는 정보는 해당 기간 동안 별도 보관됩니다.</p> },
  ];
  return <PolicyDocPage
    ix="POLICY · 01" code="TERMS OF SERVICE"
    title="이용약관"
    version="v1.0" effective="2026-06-01"
    summary="GNS 서비스를 사용하기 위해 알아야 할 기본 규칙입니다. 회원이 되기 전에 한 번, 그리고 큰 변경이 있을 때 다시 확인해 주세요."
    articles={arts}
    onClose={onClose}
  />;
}

// ─── 개인정보 처리방침 ─────────────────────────────────────────
function PrivacyDocScreen({ onClose }) {
  const arts = [
    { t: '수집하는 개인정보 항목', body: <ul style={{ margin: 0, paddingLeft: 18 }}>
      <li><b style={{ color: 'var(--ink)' }}>회원가입시</b>: 닉네임, 이메일, 소셜 로그인 ID</li>
      <li><b style={{ color: 'var(--ink)' }}>서비스 이용 중</b>: 접속 로그, 접속 IP, 기기 정보, 방 생성·참여 이력</li>
      <li><b style={{ color: 'var(--ink)' }}>선택 입력</b>: 자기소개, 연동 게임 ID (Steam, Riot 등)</li>
    </ul> },
    { t: '개인정보의 수집 및 이용목적', body: <p style={{ margin: 0 }}>회사는 회원 식별 및 본인 확인, 매칭 서비스 제공, 부정 이용 방지 및 신고 처리, 서비스 개선을 위한 통계 분석, 법령상 의무 이행을 위해 개인정보를 처리합니다.</p> },
    { t: '개인정보의 보유 및 이용기간', body: <p style={{ margin: 0 }}>회원 정보는 탈퇴시까지 보유하며, 탈퇴 후에는 부정 이용 방지를 위해 닉네임과 가입 이메일을 30일간 별도 보관 후 파기합니다. 다만 통신비밀보호법(접속로그 3개월), 전자상거래법(분쟁 기록 3년) 등 관계 법령이 정한 경우에는 해당 기간 동안 보관합니다.</p> },
    { t: '개인정보의 제3자 제공', body: <p style={{ margin: 0 }}>회사는 회원의 개인정보를 외부에 제공하지 않습니다. 다만 ① 회원의 사전 동의가 있는 경우 ② 법령에 의한 적법한 절차에 따라 수사기관이 요구하는 경우에 한해 제공할 수 있습니다.</p> },
    { t: '이용자의 권리', body: <p style={{ margin: 0 }}>회원은 언제든지 본인의 개인정보를 조회·수정·삭제 요청할 수 있으며, 처리 정지를 요구할 수 있습니다. 마이페이지 → 계정 또는 개인정보 보호 책임자에게 이메일로 요청해 주세요.</p> },
    { t: '개인정보 보호 책임자', body: <div className="surface-hi" style={{ padding: 14 }}>
      <div className="mono" style={{ fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.7, letterSpacing: '0.02em' }}>
        성명 · 김GNS<br/>
        직책 · 개인정보 보호 책임자 (DPO)<br/>
        이메일 · privacy@gns.app<br/>
        문의 시간 · 평일 10:00 – 18:00 KST
      </div>
    </div> },
  ];
  return <PolicyDocPage
    ix="POLICY · 02" code="PRIVACY POLICY"
    title="개인정보 처리방침"
    version="v1.0" effective="2026-06-01"
    summary="GNS가 수집하는 정보, 사용 목적, 보관 기간, 그리고 회원이 가진 권리를 정리한 문서입니다. 법적으로 모든 항목을 명시할 의무가 있어 길어 보일 수 있지만, 핵심은 '필요한 만큼만 받고, 약속한 만큼만 쓴다'입니다."
    articles={arts}
    onClose={onClose}
  />;
}

// ─── 운영정책 / 커뮤니티 가이드라인 ──────────────────────────────
function CommunityGuidelinesScreen({ onClose }) {
  const arts = [
    { t: '우리가 만들고 싶은 공간', body: <p style={{ margin: 0 }}>GNS는 게임을 좋아하는 사람들이 부담 없이 만나, 한 게임만 즐겁게 함께하고, 좋으면 다시 만나는 가벼운 만남의 장입니다. 누구나 안심하고 들어올 수 있도록 아래의 기준을 함께 지켜주세요.</p> },
    { t: '금지 행위', body: <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8 }}>
      <li><b style={{ color: 'var(--ink)' }}>욕설·차별·혐오 표현</b> — 성별, 인종, 종교, 장애, 성적 지향 등을 이유로 하는 모든 표현</li>
      <li><b style={{ color: 'var(--ink)' }}>도배·스팸·광고</b> — 같은 메시지 반복, 외부 서비스 광고, URL 도배</li>
      <li><b style={{ color: 'var(--ink)' }}>사기·금전 요구</b> — 계정 거래, 대리, 환전, 후원 요구</li>
      <li><b style={{ color: 'var(--ink)' }}>사칭</b> — 다른 사람·운영진·유명인을 사칭하는 닉네임 또는 행위</li>
      <li><b style={{ color: 'var(--ink)' }}>미성년자 대상 부적절 행위</b> — 모든 형태의 그루밍 · 성적 접근</li>
      <li><b style={{ color: 'var(--ink)' }}>개인정보 노출 요구</b> — 실명, 연락처, 주소, 사진 등을 강요하는 행위</li>
    </ul> },
    { t: '제재 단계', body: <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
      {[
        { i: 1, t: '경고', d: '알림 1회', c: 'var(--ink-3)' },
        { i: 2, t: '7일 정지', d: '로그인 차단', c: 'var(--warn)' },
        { i: 3, t: '30일 정지', d: '계정 격리', c: 'var(--danger)' },
        { i: 4, t: '영구 정지', d: '재가입 차단', c: 'var(--danger)' },
      ].map(s => (
        <div key={s.i} style={{ border: `1px solid ${s.c}`, padding: 12 }}>
          <div className="mono" style={{ fontSize: 9, color: s.c, letterSpacing: '0.12em' }}>STEP {s.i}</div>
          <div style={{ fontSize: 14, fontWeight: 700, margin: '4px 0 2px', color: 'var(--ink)' }}>{s.t}</div>
          <div style={{ fontSize: 10, color: 'var(--ink-3)' }}>{s.d}</div>
        </div>
      ))}
    </div> },
    { t: '신고와 검토', body: <p style={{ margin: 0 }}>모든 신고는 익명으로 처리됩니다. 운영팀은 평균 6시간 이내(평일 기준)에 검토하며, 결과는 신고자와 신고 대상에게 알림으로 안내합니다. 허위 신고가 반복되면 신고자도 제재 대상이 될 수 있습니다.</p> },
    { t: '이의신청', body: <p style={{ margin: 0 }}>제재 결정에 동의하지 않는다면 마이페이지 → 신고 내역에서 7일 이내에 이의신청할 수 있습니다. 재검토 결과는 영업일 기준 3일 이내에 안내됩니다.</p> },
  ];
  return <PolicyDocPage
    ix="POLICY · 03" code="COMMUNITY GUIDELINES"
    title="운영정책"
    version="v1.0" effective="2026-06-01"
    summary="신고와 제재의 근거가 되는 문서입니다. 무엇이 안 되는지, 어떤 절차로 처리되는지, 그리고 부당하다고 느낄 때 어떻게 대응할 수 있는지를 정리했습니다."
    articles={arts}
    onClose={onClose}
  />;
}

// ─── 청소년 보호 정책 ─────────────────────────────────────────
function YouthPolicyScreen({ onClose }) {
  const arts = [
    { t: '14세 미만 가입 차단', body: <p style={{ margin: 0 }}>GNS는 정보통신망법 및 개인정보보호법에 따라 만 14세 미만의 가입을 받지 않습니다. 가입시 연령 확인을 받으며, 허위로 확인된 경우 즉시 계정을 정지하고 관련 데이터를 파기합니다.</p> },
    { t: '청소년 유해 정보로부터의 보호', body: <p style={{ margin: 0 }}>회사는 청소년이 유해한 정보에 노출되지 않도록 욕설·음란·도박·외부 거래 표현을 자동 필터링하며, 신고가 접수된 콘텐츠는 우선 검토합니다. 또한 미성년자 대상 그루밍 의심 행위는 사법 당국에 신고합니다.</p> },
    { t: '청소년 보호 책임자', body: <div className="surface-hi" style={{ padding: 14 }}>
      <div className="mono" style={{ fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.7, letterSpacing: '0.02em' }}>
        성명 · 박GNS<br/>
        직책 · 청소년 보호 책임자<br/>
        이메일 · youth@gns.app<br/>
        전화 · 02-XXXX-XXXX (평일 10:00 – 18:00 KST)
      </div>
    </div> },
    { t: '관련 기관', body: <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8 }}>
      <li>방송통신심의위원회 · 1377</li>
      <li>경찰청 사이버수사국 · 182</li>
      <li>한국지능정보사회진흥원 인터넷윤리팀 · 02-XXXX-XXXX</li>
    </ul> },
  ];
  return <PolicyDocPage
    ix="POLICY · 04" code="YOUTH PROTECTION"
    title="청소년 보호 정책"
    version="v1.0" effective="2026-06-01"
    summary="국내 서비스로서 만 14세 미만 가입 차단과 청소년 보호 책임자 정보를 명시할 의무가 있습니다. 또한 가능한 모든 수단을 동원해 청소년이 안전하게 이용할 수 있도록 노력합니다."
    articles={arts}
    onClose={onClose}
  />;
}


// Allow ErrorPage to render extra children below the actions row
// (we override ErrorPage's children render by wrapping it).
// Actually ErrorPage doesn't accept children — so we re-render layout here:
function ErrorPageWithChildren(props) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
      padding: 60, gap: 18, textAlign: 'center', minHeight: '100%',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)',
    }}>
      <div className="caps mono" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.2em' }}>{props.code}</div>
      <div style={{ position: 'relative', width: 200, height: 200, display: 'grid', placeItems: 'center' }}>
        {typeof GlyphScene !== 'undefined'
          ? <GlyphScene shape={props.shape || 'icosa'} color="var(--accent)" size={200} />
          : <div className="display mono tnum" style={{ fontSize: 80, fontWeight: 700, lineHeight: 1, color: 'var(--ink)' }}>{props.glyph}</div>}
        <div className="display mono tnum" style={{
          position: 'absolute', inset: 0, display: 'grid', placeItems: 'center',
          fontSize: 56, fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.04em', pointerEvents: 'none',
          mixBlendMode: 'difference', opacity: 0.85,
        }}>{props.glyph}</div>
      </div>
      <h1 className="display" style={{ margin: 0, fontSize: 30, fontWeight: 700, letterSpacing: '-0.02em' }}>{props.title}</h1>
      <div style={{ fontSize: 13, color: 'var(--ink-2)', maxWidth: 460, lineHeight: 1.6 }}>{props.sub}</div>
      {props.children}
      <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>{props.actions}</div>
    </div>
  );
}
// ─── 로그인 실패 ────────────────────────────────────────────────
function LoginFailedScreen({ onRetry, onBack }) {
  const reasons = [
    { i: '01', t: '인증 제공자(Discord)에서 권한 거부', d: '소셜 로그인 창에서 "거부"를 눌렀거나, 권한 범위가 부족해요' },
    { i: '02', t: '인증 토큰이 만료됐어요',              d: '다시 시도하면 새로 발급돼요' },
    { i: '03', t: '계정이 차단됐어요',                   d: '운영정책 위반 이력이 있다면 사유와 함께 안내해드릴게요' },
  ];
  return (
    <ErrorPageWithChildren
      shape="octa"
      code="SIGN-IN // FAILED"
      glyph="!"
      title="로그인할 수 없어요"
      sub="인증을 마쳤지만 GNS 세션을 만들지 못했어요. 다음 중 하나일 수 있어요."
      actions={<>
        <button className="btn ghost" onClick={onBack}>다른 방법으로 →</button>
        <button className="btn primary" onClick={onRetry}>다시 시도</button>
      </>}
    >
      <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)', maxWidth: 480, width: '100%', marginTop: 4 }}>
        {reasons.map((r, i) => (
          <div key={r.i} style={{
            padding: '12px 14px', display: 'flex', gap: 12,
            borderBottom: i < reasons.length - 1 ? '1px solid var(--line-3)' : 'none',
            textAlign: 'left',
          }}>
            <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.1em', minWidth: 22, paddingTop: 2 }}>{r.i}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>{r.t}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2, lineHeight: 1.5 }}>{r.d}</div>
            </div>
          </div>
        ))}
        <div style={{ padding: 10, background: 'var(--paper-2)', textAlign: 'center' }}>
          <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>오류 코드 GNS-AUTH-0420 · 문의 시 함께 알려주세요</span>
        </div>
      </div>
    </ErrorPageWithChildren>
  );
}

// ─── 강퇴당한 사용자 화면 ────────────────────────────────────────
function KickedScreen({ onLobby, onReport }) {
  return (
    <ErrorPageWithChildren
      shape="octa"
      code="ROOM // YOU WERE KICKED"
      glyph="✕"
      title="방장이 당신을 내보냈어요"
      sub="이 방에는 더 이상 들어갈 수 없어요. 채팅 로그는 사라졌습니다."
      actions={<>
        <button className="btn ghost" onClick={onReport}>🚩 신고하기</button>
        <button className="btn primary" onClick={onLobby}>로비로 돌아가기</button>
      </>}
    >
      <div className="surface" style={{ padding: 16, maxWidth: 460, width: '100%', textAlign: 'left' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <GameCover game="VAL" w={40} h={40} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>발로 듀오 구해요 플5 이상</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>방장 leo · 입장 13:02 → 퇴장 13:18</div>
          </div>
        </div>
        <div style={{ padding: 10, background: 'var(--paper-2)', borderLeft: '2px solid var(--danger)', fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>
          전달된 사유:&nbsp;<b style={{ color: 'var(--ink)' }}>응답 없음</b>
        </div>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em', marginTop: 12, lineHeight: 1.6 }}>
          · 같은 방 재입장 불가<br/>
          · 같은 방장이 만든 다른 방은 입장 가능<br/>
          · 부당하다고 생각되면 우측 하단 [신고] 또는 운영 문의로 알려주세요
        </div>
      </div>
    </ErrorPageWithChildren>
  );
}


// Export
Object.assign(window, {
  ConsentScreen, OAuthCallbackScreen, LoginFailedScreen,
  KickedScreen,
  MaintenanceScreen, SuspendedScreen,
  ToSDocScreen, PrivacyDocScreen, CommunityGuidelinesScreen, YouthPolicyScreen,
  CheckBox, MiniLogo, ErrorPageWithChildren,
});
