// Extra screens for GNS: missing profile tabs + edge cases + inline modal showcases.

// ─── ACCOUNT / LOGIN TAB ─────────────────────────────────────────
function AccountTab({ onLogout, onDeleteAccount }) {
  const [pushOn, setPushOn] = React.useState(false);
  const sessions = [
    { dev: 'MacBook Pro · Chrome 124', when: '지금', loc: 'Seoul, KR', current: true },
    { dev: 'iPhone 15 · Safari',        when: '2시간 전', loc: 'Seoul, KR' },
    { dev: 'Windows · Firefox',         when: '3일 전',  loc: 'Busan, KR' },
  ];
  return (
    <div>
      <SectionTitle ix="02" title="계정 / 로그인" meta="연결된 소셜 · 세션" />

      <div className="surface" style={{ padding: 20, marginBottom: 16 }}>
        <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.14em', marginBottom: 12 }}>연결된 계정</div>
        {[
          { name: 'STEAM',    id: '76561198xxxxxxxxx', ico: '🎮', primary: true },
          { name: 'DISCORD',  id: 'leo#0042',           ico: '💬' },
          { name: 'GOOGLE',   id: null,                 ico: 'G' },
        ].map((s, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
            border: '1px solid var(--line-2)', background: 'var(--paper-hi)',
            marginBottom: i < 2 ? 6 : 0,
          }}>
            <div style={{ width: 32, height: 32, display: 'grid', placeItems: 'center',
              background: 'var(--paper-2)', fontSize: 16 }}>{s.ico}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                {s.name}
                {s.primary && <span className="mono" style={{ fontSize: 9, color: 'var(--accent)', letterSpacing: '0.1em' }}>● PRIMARY</span>}
              </div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>
                {s.id || '연결되지 않음'}
              </div>
            </div>
            {s.id
              ? <button className="btn ghost sm">{s.primary ? '관리' : '해제'}</button>
              : <button className="btn sm">+ 연결</button>}
          </div>
        ))}
      </div>

      <div className="surface" style={{ padding: 20, marginBottom: 16 }}>
        <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.14em', marginBottom: 12 }}>로그인 옵션</div>
        <ToggleRow t="브라우저 푸시 알림 (방 입장 / 강퇴 / 마감 임박)" on={pushOn} />
        <div style={{ padding: '10px 0', display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--line-3)' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>2단계 인증 (선택)</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>OTP 앱으로 로그인 시 6자리 코드 추가 요구</div>
          </div>
          <button className="btn ghost sm">설정</button>
        </div>
        <div style={{ padding: '10px 0', display: 'flex', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>이메일 알림</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>leo<span className="ink3">@example.com</span> · 주간 요약만</div>
          </div>
          <button className="btn ghost sm">변경</button>
        </div>
      </div>

      <div className="surface" style={{ padding: 20, marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
          <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.14em' }}>활성 세션</div>
          <button className="btn ghost sm" style={{ padding: '4px 8px', fontSize: 10 }}>다른 기기 모두 로그아웃</button>
        </div>
        {sessions.map((x, i) => (
          <div key={i} style={{
            padding: '10px 0', display: 'flex', alignItems: 'center', gap: 10,
            borderBottom: i < sessions.length - 1 ? '1px solid var(--line-3)' : 'none',
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%',
              background: x.current ? 'var(--success)' : 'var(--ink-4)' }}/>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{x.dev}
                {x.current && <span className="mono" style={{ marginLeft: 6, fontSize: 9, color: 'var(--success)', letterSpacing: '0.1em' }}>(이 기기)</span>}
              </div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>
                {x.when} · {x.loc}
              </div>
            </div>
            {!x.current && <button className="btn ghost sm" style={{ padding: '3px 8px', fontSize: 10 }}>로그아웃</button>}
          </div>
        ))}
      </div>

      <div className="surface" style={{ padding: 20, marginBottom: 16,
        display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>로그아웃</div>
          <div style={{ fontSize: 11, color: 'var(--ink-2)' }}>다시 들어오려면 소셜 로그인이 필요해요</div>
        </div>
        <button className="btn ghost sm" onClick={onLogout}>로그아웃</button>
      </div>

      <div className="surface" style={{ padding: 20, border: '1px solid var(--danger)',
        background: 'color-mix(in srgb, var(--danger) 4%, var(--paper))' }}>
        <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--danger)', marginBottom: 8 }}>위험 영역</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>계정 영구 삭제</div>
            <div style={{ fontSize: 11, color: 'var(--ink-2)' }}>30일 후 복구 불가. 만든 방·채팅 로그 즉시 익명화</div>
          </div>
          <button className="btn danger sm" onClick={onDeleteAccount}>계정 삭제</button>
        </div>
      </div>
    </div>
  );
}

// ─── NOTIFICATION SETTINGS ───────────────────────────────────────
function NotifSettingsTab() {
  const groups = [
    { title: '내 방', items: [
      { t: '누가 들어왔을 때', on: true },
      { t: '누가 나갔을 때', on: false },
      { t: '방장이 나를 강제퇴장할 때', on: true },
      { t: '방장이 방을 종료할 때', on: true },
    ]},
    { title: '시간 (방장만)', items: [
      { t: '모집 마감 10분 전', on: true },
      { t: '방 종료 1시간 전', on: true },
      { t: '방 종료 10분 전', on: true },
    ]},
    { title: '로비 (선택 사항)', items: [
      { t: '내가 팔로우한 게임의 신규 방',  on: false },
      { t: '친구가 만든 방',                 on: true },
    ]},
  ];
  const channels = [
    { t: '브라우저 푸시',  on: true,  meta: '탭이 닫혀 있어도 알림' },
    { t: '인앱 토스트',     on: true,  meta: '항상 켜져있음 · 변경 불가', locked: true },
    { t: '이메일 요약',     on: false, meta: '주 1회 일요일' },
    { t: '디스코드 DM',     on: false, meta: '연동 필요' },
  ];
  return (
    <div>
      <SectionTitle ix="03" title="알림" meta="이벤트 · 채널" />

      <div className="surface" style={{ padding: 18, marginBottom: 16 }}>
        <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.14em', marginBottom: 10 }}>알림 채널</div>
        {channels.map((c, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', padding: '10px 0',
            borderBottom: i < channels.length - 1 ? '1px solid var(--line-3)' : 'none',
            opacity: c.locked ? 0.6 : 1,
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{c.t}</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>{c.meta}</div>
            </div>
            <button disabled={c.locked} className={`toggle ${c.on ? 'on' : ''}`} style={{ cursor: c.locked ? 'not-allowed' : 'pointer' }}/>
          </div>
        ))}
      </div>

      {groups.map((g, gi) => (
        <div key={gi} className="surface" style={{ padding: 18, marginBottom: 12 }}>
          <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.14em', marginBottom: 10 }}>{g.title}</div>
          {g.items.map((x, i) => <ToggleRow key={i} {...x} />)}
        </div>
      ))}

      <div style={{ marginTop: 16, padding: 14, border: '1px dashed var(--line)',
        display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 18 }}>🌙</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>방해 금지 모드</div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>매일 23:00 ~ 08:00 · 알림 무음 (이메일은 정상)</div>
        </div>
        <button className="toggle on"/>
      </div>
    </div>
  );
}

// ─── REPORTS HISTORY ─────────────────────────────────────────────
function ReportsTab() {
  const list = [
    { who: '냥냥펀치99',   when: '2일 전',   reason: '도배 / 욕설',     status: 'reviewing' },
    { who: 'OP_PRO',        when: '1주 전',   reason: '사기 시도',       status: 'resolved', action: '7일 정지' },
    { who: 'rage_quitter',  when: '2주 전',   reason: '욕설',            status: 'resolved', action: '경고' },
    { who: '익명방장A',     when: '3주 전',   reason: '부적절 닉네임',    status: 'rejected', note: '운영진 검토 결과 정책 위반 아님' },
  ];
  const cols = { reviewing: 'var(--warn)', resolved: 'var(--success)', rejected: 'var(--ink-3)' };
  const labels = { reviewing: '검토 중', resolved: '조치 완료', rejected: '기각' };
  return (
    <div>
      <SectionTitle ix="05" title="신고 내역" meta={`총 ${list.length}건`} />

      <div className="surface" style={{ padding: 14, marginBottom: 16, display: 'flex', gap: 10, alignItems: 'flex-start',
        background: 'color-mix(in srgb, var(--accent) 5%, var(--paper))' }}>
        <span style={{ fontSize: 16 }}>ℹ</span>
        <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>
          신고는 운영진이 익명으로 검토합니다. <b style={{ color: 'var(--ink)' }}>피신고자는 누가 신고했는지 알 수 없어요.</b>
          평균 검토 시간 6시간 · 결과는 알림으로 통보됩니다.
        </div>
      </div>

      <div className="surface" style={{ overflow: 'hidden' }}>
        {list.map((r, i) => (
          <div key={i} style={{
            padding: '14px 16px', display: 'grid',
            gridTemplateColumns: '32px 1fr auto', gap: 14, alignItems: 'center',
            borderBottom: i < list.length - 1 ? '1px solid var(--line-3)' : 'none',
          }}>
            <Avatar name={r.who} size={32} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{r.who}</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>
                {r.when.toUpperCase()} · REASON: "{r.reason}"
              </div>
              {r.action && <div className="mono" style={{ fontSize: 10, color: 'var(--success)', marginTop: 4, letterSpacing: '0.06em' }}>→ {r.action}</div>}
              {r.note && <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>"{r.note}"</div>}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
              <span className="caps mono" style={{
                fontSize: 9, letterSpacing: '0.14em',
                padding: '3px 7px', background: cols[r.status], color: '#fff',
              }}>{labels[r.status]}</span>
              <button className="mono" style={{ appearance: 'none', border: 'none', background: 'transparent', color: 'var(--ink-3)', fontSize: 10, cursor: 'pointer', letterSpacing: '0.06em' }}>상세 →</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 24 }}>
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.14em', marginBottom: 10 }}>
          나에 대한 신고 (요약 · 익명)
        </div>
        <div className="surface" style={{ padding: 18 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            {[
              { n: 0, l: '최근 30일' },
              { n: 1, l: '누적 (전체)', sub: '경고 1회' },
              { n: 'A', l: '제재 단계', sub: '기본', accent: true },
            ].map((s, i) => (
              <div key={i}>
                <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.14em' }}>{s.l}</div>
                <div className="display mono tnum" style={{
                  fontSize: 28, fontWeight: 700, lineHeight: 1, marginTop: 4,
                  color: s.accent ? 'var(--accent)' : 'var(--ink)',
                }}>{s.n}</div>
                {s.sub && <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 4 }}>{s.sub}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HELP / TERMS ────────────────────────────────────────────────
function HelpTab({ onOpenPolicy, onOpenAnnouncements, onOpenSupport }) {
  const faqs = [
    { q: '왜 방이 1시간만 모집되나요?',         a: '모집이 길어지면 방치된 빈 방이 늘어나고, 즉흥적인 게임의 즐거움이 줄어요. 1시간 안에 빠르게 모이는 걸 권장합니다.' },
    { q: '방장이 나가면 어떻게 되나요?',         a: '방은 즉시 폐쇄되고 모든 멤버는 로비로 돌아갑니다. 채팅 로그는 삭제돼요.' },
    { q: 'Steam ID는 누구에게 보이나요?',       a: '기본값은 비공개입니다. 프로필 설정에서 “같은 방 멤버에게 공개”를 켜야 같은 방 사람만 볼 수 있어요. 로비에선 절대 노출되지 않습니다.' },
    { q: '차단된 사람과 다시 만날 수 있나요?', a: '아니요. 차단은 양방향입니다. 상대가 만든 방은 로비에서 숨겨지고, 그쪽도 내 방에 입장할 수 없어요.' },
    { q: '코드(6자리)는 얼마나 안전한가요?',    a: '36진법 6자리 = 약 21억 조합. 방이 살아있는 24시간만 유효합니다.' },
  ];
  const docs = [
    { t: '이용약관',           v: 'v1.0 · 2026-06-01', kind: 'tos' },
    { t: '개인정보처리방침',    v: 'v1.0 · 2026-06-01', kind: 'privacy' },
    { t: '커뮤니티 가이드라인', v: 'v1.0 · 2026-06-01', kind: 'community' },
    { t: '청소년 보호 정책',    v: 'v1.0 · 2026-06-01', kind: 'youth' },
    { t: '오픈소스 라이선스',   v: '—', kind: null },
  ];
  return (
    <div>
      <SectionTitle ix="06" title="약관 · 도움말" />

      <div className="surface" style={{ padding: 20, marginBottom: 16, display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
        {[
          { ix: '01', t: '자주 묻는 질문', sub: `${faqs.length}개 항목`, action: null },
          { ix: '02', t: '문의 보내기',     sub: '평균 응답 6시간', action: onOpenSupport },
          { ix: '03', t: '운영 공지',       sub: '최근 7일 · 4건', action: onOpenAnnouncements },
        ].map((c, i) => (
          <button key={i} onClick={c.action} style={{
            appearance: 'none', border: '1px solid var(--line-2)', background: 'var(--paper-hi)',
            padding: 16, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit',
          }}>
            <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.14em' }}>{c.ix} //</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{c.t}</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 4 }}>{c.sub} →</div>
          </button>
        ))}
      </div>

      <div className="surface" style={{ padding: 20, marginBottom: 16 }}>
        <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.14em', marginBottom: 12 }}>자주 묻는 질문</div>
        {faqs.map((f, i) => (
          <details key={i} style={{
            borderBottom: i < faqs.length - 1 ? '1px solid var(--line-3)' : 'none',
            padding: '12px 0',
          }}>
            <summary style={{ cursor: 'pointer', listStyle: 'none', display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 500 }}>
              <span className="mono" style={{ color: 'var(--ink-3)', fontSize: 11, width: 22 }}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{ flex: 1 }}>{f.q}</span>
              <span style={{ color: 'var(--ink-3)', fontSize: 11 }}>+</span>
            </summary>
            <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.6, marginTop: 8, paddingLeft: 32 }}>
              {f.a}
            </div>
          </details>
        ))}
      </div>

      <div className="surface" style={{ overflow: 'hidden' }}>
        {docs.map((d, i) => (
          <button key={i} onClick={() => d.kind && onOpenPolicy && onOpenPolicy(d.kind)} style={{
            appearance: 'none', width: '100%', textAlign: 'left',
            border: 'none', background: 'transparent', cursor: 'pointer',
            padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12,
            borderBottom: i < docs.length - 1 ? '1px solid var(--line-3)' : 'none',
            fontFamily: 'inherit',
          }}>
            <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', width: 26 }}>{String(i + 1).padStart(2, '0')}</span>
            <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{d.t}</span>
            <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>{d.v}</span>
            <span style={{ color: 'var(--ink-3)' }}>↗</span>
          </button>
        ))}
      </div>

      <div style={{ marginTop: 20, padding: 14, fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em', textAlign: 'center' }}>
        BUILD v1.0.0 (MVP) · 2026-05-19 · made in Seoul
      </div>
    </div>
  );
}

// ─── INLINE CONFIRM / FORM PANELS (used in canvas to show modals) ─

function ConfirmDialog({ title, sub, body, primary, danger, secondary, footnote, onPrimary, onSecondary }) {
  return (
    <div className="surface notch" style={{
      width: 440, background: 'var(--paper)', border: '1px solid var(--line)',
      boxShadow: 'var(--shadow-modal, 0 24px 64px rgba(0,0,0,.18))',
    }}>
      <div style={{ padding: '18px 24px 14px', borderBottom: '1px solid var(--line-2)' }}>
        <div className="caps mono" style={{ fontSize: 10, color: danger ? 'var(--danger)' : 'var(--ink-3)', letterSpacing: '0.16em' }}>
          {danger ? '⚠ CONFIRM' : '• CONFIRM'}
        </div>
        <h2 className="display" style={{ margin: '4px 0 0', fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>{title}</h2>
        {sub && <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4 }}>{sub}</div>}
      </div>
      <div style={{ padding: '18px 24px' }}>{body}</div>
      <div style={{ padding: '14px 24px', borderTop: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 10 }}>
        {footnote && <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em' }}>{footnote}</div>}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button className="btn ghost" onClick={onSecondary}>{secondary || '취소'}</button>
          <button className={danger ? 'btn danger' : 'btn primary'} onClick={onPrimary}>{primary || '확인'}</button>
        </div>
      </div>
    </div>
  );
}

function LeaveRoomDialog() {
  return <ConfirmDialog
    title="방을 나가시겠어요?"
    sub="모집 중인 방을 떠나면 다시 들어올 때 자리가 차있을 수 있어요."
    body={
      <div className="surface-hi" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
        <GameCover game="VAL" w={40} h={40} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>발로 듀오 구해요 플5 이상</div>
          <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>3/5 · 모집 47:23 남음</div>
        </div>
      </div>
    }
    primary="나가기"
    secondary="머무르기"
    footnote="채팅 로그는 유지됩니다"
  />;
}

function CloseRoomDialog() {
  return <ConfirmDialog
    danger
    title="방을 종료하시겠어요?"
    sub="이 동작은 되돌릴 수 없습니다."
    body={
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="surface-hi" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
          <GameCover game="VAL" w={40} h={40} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>발로 듀오 구해요 플5 이상</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>3명 즉시 퇴장 · 채팅 로그 삭제</div>
          </div>
        </div>
        <ul style={{ margin: 0, padding: '0 0 0 18px', fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.6 }}>
          <li>현재 멤버 <b>3명</b>이 즉시 로비로 이동합니다</li>
          <li>채팅 로그와 초대 코드는 즉시 삭제됩니다</li>
          <li>"방 종료" 사유가 멤버에게 알림으로 전송됩니다</li>
        </ul>
      </div>
    }
    primary="방 종료"
    secondary="취소"
    footnote="단축키: Cmd+Shift+X"
  />;
}

function KickConfirmDialog() {
  return <ConfirmDialog
    danger
    title="히든 님을 강제 퇴장 하시겠어요?"
    sub="강제 퇴장된 사람은 같은 방에 다시 들어올 수 없어요."
    body={
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="surface-hi" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar name="히든" size={36} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>히든</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>입장 13:02 · 메시지 4건</div>
          </div>
          <StatusTag kind="live">● 같은 방</StatusTag>
        </div>
        <div>
          <Label>퇴장 사유 <span style={{ color: 'var(--ink-3)', fontSize: 10 }}>(선택 · 본인에게는 전달되지 않음)</span></Label>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['응답 없음', '욕설/비매너', '조건 안 맞음', '기타'].map(x => (
              <span key={x} className="chip">{x}</span>
            ))}
          </div>
        </div>
      </div>
    }
    primary="강제 퇴장"
    secondary="취소"
  />;
}

function ReportFormDialog() {
  const reasons = ['욕설/비매너', '도배/광고', '사기 시도', '부적절 닉네임', '미성년자 대상 위험', '기타'];
  return (
    <div className="surface notch" style={{ width: 520, background: 'var(--paper)', border: '1px solid var(--line)' }}>
      <ModalHeader ix="REPORT" title="유저 신고" sub="익명 처리됩니다. 평균 6시간 내 운영진 검토." />
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="surface-hi" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar name="OP_PRO" size={36} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>OP_PRO</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>
              방: 발로 듀오 구해요 · MEMBER
            </div>
          </div>
        </div>

        <div>
          <Label required>신고 사유</Label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {reasons.map((r, i) => (
              <button key={r} className="chip" style={{
                justifyContent: 'flex-start', padding: '10px 12px',
                background: i === 1 ? 'var(--ink)' : 'var(--paper-hi)',
                color: i === 1 ? 'var(--paper)' : 'var(--ink)',
                borderColor: i === 1 ? 'var(--ink)' : 'var(--line-2)',
              }}>{r}</button>
            ))}
          </div>
        </div>

        <div>
          <Label>상세 설명 <span style={{ color: 'var(--ink-3)', fontSize: 10 }}>(선택)</span></Label>
          <textarea className="input" rows={3} maxLength={500}
            placeholder="언제, 어떤 일이 있었는지 적어주세요. 채팅 로그가 자동 첨부됩니다."
            style={{ resize: 'none', fontFamily: 'inherit' }} />
          <Hint right="0/500">개인정보는 적지 마세요</Hint>
        </div>

        <div className="surface-hi" style={{ padding: 12, display: 'flex', gap: 10, alignItems: 'flex-start',
          background: 'color-mix(in srgb, var(--accent) 4%, var(--paper-hi))' }}>
          <input type="checkbox" defaultChecked style={{ marginTop: 2 }}/>
          <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>
            신고와 동시에 <b style={{ color: 'var(--ink)' }}>차단</b>합니다 · 권장
          </div>
        </div>
      </div>
      <div style={{ padding: '14px 24px', borderTop: '1px solid var(--line-2)', display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <button className="btn ghost">취소</button>
        <button className="btn danger">신고 접수</button>
      </div>
    </div>
  );
}

// ─── ERROR / EDGE PAGES ──────────────────────────────────────────

function ErrorPage({ code, title, sub, actions, glyph, shape = 'icosa' }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
      padding: 60, gap: 18, textAlign: 'center', minHeight: '100%',
      backgroundImage: 'repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--line-3) 0 1px, transparent 1px 32px)',
    }}>
      <div className="caps mono" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.2em' }}>{code}</div>
      <div style={{ position: 'relative', width: 220, height: 220, display: 'grid', placeItems: 'center' }}>
        {typeof GlyphScene !== 'undefined'
          ? <GlyphScene shape={shape} color="var(--accent)" size={220} />
          : <div className="display mono tnum" style={{ fontSize: 96, fontWeight: 700, lineHeight: 1, color: 'var(--ink)' }}>{glyph}</div>}
        <div className="display mono tnum" style={{
          position: 'absolute', inset: 0, display: 'grid', placeItems: 'center',
          fontSize: 64, fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.04em', pointerEvents: 'none',
          mixBlendMode: 'difference', opacity: 0.85,
        }}>{glyph}</div>
      </div>
      <h1 className="display" style={{ margin: 0, fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em' }}>{title}</h1>
      <div style={{ fontSize: 13, color: 'var(--ink-2)', maxWidth: 400, lineHeight: 1.6 }}>{sub}</div>
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>{actions}</div>
    </div>
  );
}

function NotFoundScreen() {
  return <ErrorPage
    shape="icosa"
    code="404 // NOT FOUND"
    glyph="?"
    title="이 페이지는 존재하지 않아요"
    sub="주소를 잘못 입력했거나, 페이지가 이동/삭제되었어요."
    actions={<>
      <button className="btn ghost">← 뒤로</button>
      <button className="btn primary">로비로</button>
    </>}
  />;
}

function InvalidCodeScreen() {
  return <ErrorPage
    shape="octa"
    code="ROOM // CODE INVALID"
    glyph="✕"
    title="이 코드는 더 이상 유효하지 않아요"
    sub="방이 이미 폐쇄되었거나, 코드가 잘못 입력됐어요. 6자리 알파벳/숫자 코드를 다시 확인해주세요."
    actions={<>
      <button className="btn ghost">코드 다시 입력</button>
      <button className="btn primary">로비로</button>
    </>}
  />;
}

function RoomClosedScreen() {
  return <ErrorPage
    shape="torus"
    code="ROOM // CLOSED"
    glyph="◯"
    title="방장이 방을 닫았어요"
    sub="이 방은 더 이상 입장할 수 없어요. 채팅 로그는 모두 삭제되었습니다."
    actions={<>
      <button className="btn ghost">신고하기</button>
      <button className="btn primary">로비로 돌아가기</button>
    </>}
  />;
}

function OfflineScreen() {
  return <ErrorPage
    shape="plug"
    code="NET // OFFLINE"
    glyph="↯"
    title="연결이 끊어졌어요"
    sub="네트워크가 복구되면 자동으로 다시 연결합니다. 방장이라면 다른 멤버에게 채팅으로 상황이 공유돼요."
    actions={<>
      <button className="btn ghost">새로고침</button>
      <button className="btn primary">재연결 시도 →</button>
    </>}
  />;
}

// ─── EMPTY STATES ────────────────────────────────────────────────

function EmptyLobbyScreen() {
  return (
    <div style={{ padding: 60, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
      <div className="caps mono" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.2em' }}>LOBBY // 0 ROOMS</div>
      <div style={{ width: 120, height: 120, border: '2px dashed var(--ink-4)', display: 'grid', placeItems: 'center', fontSize: 48, color: 'var(--ink-4)' }}>∅</div>
      <h1 className="display" style={{ margin: 0, fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em' }}>지금 열린 방이 없어요</h1>
      <div style={{ fontSize: 13, color: 'var(--ink-2)', maxWidth: 360, lineHeight: 1.6 }}>
        잠시 후 다시 새로고침하거나, 직접 방을 만들어 친구를 초대해보세요.<br/>
        지금 만들면 <b style={{ color: 'var(--ink)' }}>"첫 방"</b> 배지를 받아요.
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
        <button className="btn ghost">↻ 새로고침</button>
        <button className="btn primary">＋ 직접 만들기</button>
      </div>
    </div>
  );
}

function LoginGuestScreen() {
  return (
    <div style={{ padding: 80, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
      <div className="caps mono" style={{ fontSize: 11, color: 'var(--accent)', letterSpacing: '0.2em' }}>
        <span className="pulse"/> &nbsp;GUEST MODE · READ ONLY
      </div>
      <h1 className="display" style={{ margin: 0, fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em' }}>
        방에 들어가려면 로그인이 필요해요
      </h1>
      <div style={{ fontSize: 13, color: 'var(--ink-2)', maxWidth: 420, lineHeight: 1.6 }}>
        로비는 둘러볼 수 있지만, 채팅과 입장은 로그인 후에만 가능합니다.<br/>
        Steam / Discord / Google 중 하나로 3초면 끝나요.
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
        <button className="btn ghost">계속 둘러보기</button>
        <button className="btn primary lg">로그인하고 들어가기 →</button>
      </div>
    </div>
  );
}

Object.assign(window, {
  AccountTab, NotifSettingsTab, ReportsTab, HelpTab,
  ConfirmDialog, LeaveRoomDialog, CloseRoomDialog, KickConfirmDialog, ReportFormDialog,
  ErrorPage, NotFoundScreen, InvalidCodeScreen, RoomClosedScreen, OfflineScreen,
  EmptyLobbyScreen, LoginGuestScreen,
});
