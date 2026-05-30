// Profile page, Settings page, Landing screen, Onboarding, Invite landing.

// ─── PROFILE / SETTINGS PAGE ─────────────────────────────────────
function ProfilePage({ tab, setTab, onOpenPolicy, onLogout, onDeleteAccount, onOpenAnnouncements, onOpenSupport }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 0, minHeight: 'calc(100vh - 60px)' }}>
      <div style={{ borderRight: '1px solid var(--line-2)', padding: '20px 16px', background: 'color-mix(in srgb, var(--paper) 60%, transparent)' }}>
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em', marginBottom: 12 }}>마이 // 설정</div>
        {[
          { id: 'profile', t: '내 프로필', ix: '01' },
          { id: 'account', t: '계정 / 로그인', ix: '02' },
          { id: 'notif',   t: '알림',          ix: '03' },
          { id: 'block',   t: '차단 관리',      ix: '04', count: 3 },
          { id: 'reports', t: '신고 내역',      ix: '05' },
          { id: 'activity', t: '활동 내역',     ix: '06' },
          { id: 'help',    t: '약관 · 도움말',  ix: '07' },
        ].map(x => (
          <button key={x.id} onClick={() => setTab(x.id)} style={{
            appearance: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 8, width: '100%',
            padding: '8px 10px', marginBottom: 2,
            background: tab === x.id ? 'var(--ink)' : 'transparent',
            color: tab === x.id ? 'var(--paper)' : 'var(--ink)',
            border: 'none', fontFamily: 'inherit', textAlign: 'left',
          }}>
            <span className="mono" style={{ fontSize: 9, opacity: 0.6, letterSpacing: '0.1em' }}>{x.ix}</span>
            <span style={{ fontSize: 13 }}>{x.t}</span>
            {x.count && <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, opacity: 0.7 }}>{x.count}</span>}
          </button>
        ))}
        <div style={{ marginTop: 28, padding: '14px', border: '1px dashed var(--ink-4)' }}>
          <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', marginBottom: 4 }}>BUILD</div>
          <div className="mono" style={{ fontSize: 10, color: 'var(--ink-2)' }}>v1.0.0 (MVP)<br/>2026-05-19</div>
        </div>
      </div>
      <div style={{ padding: '28px 36px', maxWidth: 880 }}>
        {tab === 'profile' && <ProfileTab />}
        {tab === 'block' && <BlockTab />}
        {tab === 'account' && <AccountTab onLogout={onLogout} onDeleteAccount={onDeleteAccount} />}
        {tab === 'notif' && <NotifSettingsTab />}
        {tab === 'reports' && <ReportsTab />}
        {tab === 'activity' && <ActivityHistoryTab />}
        {tab === 'help' && <HelpTab onOpenPolicy={onOpenPolicy} onOpenAnnouncements={onOpenAnnouncements} onOpenSupport={onOpenSupport} />}
      </div>
    </div>
  );
}

function ProfileTab() {
  const [steamPublic, setSteamPublic] = React.useState(true);
  return (
    <div>
      <SectionTitle ix="01" title="내 프로필" meta="공개 정보" />
      <div className="surface" style={{ padding: 24, display: 'grid', gridTemplateColumns: '120px 1fr', gap: 24, marginBottom: 16 }}>
        <div>
          <Avatar name="레" size={120} />
          <button className="btn ghost sm" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>사진 변경</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div>
            <Label>닉네임</Label>
            <div className="input" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>레오</span>
              <span className="mono" style={{ fontSize: 10, color: 'var(--success)' }}>✓ 사용 가능</span>
            </div>
            <Hint right="2~16자">다음 변경 가능: 28일 후</Hint>
          </div>
          <div>
            <Label>가입</Label>
            <div className="input mono" style={{ background: 'transparent', border: 'none', padding: '10px 0', fontSize: 13 }}>2026-05-12 · via STEAM</div>
          </div>
          <div style={{ gridColumn: 'span 2' }}>
            <Label>한 줄 소개</Label>
            <input className="input" defaultValue="발로 플레5 / 디코 OK / 친절" maxLength={80} />
          </div>
        </div>
      </div>

      <div className="surface" style={{ padding: 20, marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
          <div>
            <div className="caps mono" style={{ fontSize: 11, letterSpacing: '0.14em', marginBottom: 4 }}>STEAM 연동</div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--ink-2)' }}>76561198xxxxxxxxx</div>
          </div>
          <StatusTag kind="new">✓ 연결됨</StatusTag>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, border: '1px solid var(--line-2)', background: 'var(--paper-hi)' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>같은 방 멤버에게 공개</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>OFF면 본인만 열람 가능. 옵트인 정책으로 기본값은 비공개.</div>
          </div>
          <button onClick={() => setSteamPublic(s => !s)} className={`toggle ${steamPublic ? 'on' : ''}`} aria-label="steam public toggle"/>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {[
          { label: '참여한 방', n: 23 },
          { label: '만든 방',   n: 7 },
          { label: '차단 중',   n: 3 },
        ].map((s, i) => (
          <div key={i} className="surface" style={{ padding: 16 }}>
            <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.14em' }}>{s.label}</div>
            <div className="display mono tnum" style={{ fontSize: 36, fontWeight: 700, lineHeight: 1, marginTop: 4 }}>{String(s.n).padStart(2, '0')}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BlockTab() {
  const [list, setList] = React.useState([
    { name: '냥냥펀치99', when: '3일 전', reason: '도배' },
    { name: 'OP_PRO',     when: '1주 전', reason: '사기 시도' },
    { name: 'rage_quitter',when: '2주 전', reason: '욕설' },
  ]);
  return (
    <div>
      <SectionTitle ix="04" title="차단 관리" meta={`${list.length} BLOCKED`} />
      <div className="surface" style={{ padding: 14, marginBottom: 16, display: 'flex', gap: 10, alignItems: 'center',
        background: 'color-mix(in srgb, var(--accent) 5%, var(--paper))' }}>
        <span style={{ fontSize: 16 }}>ℹ</span>
        <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>
          차단은 양방향으로 적용돼요. 차단한 유저의 방은 로비에서 숨기고, 그쪽도 내 방에 들어올 수 없습니다.
          <b style={{ color: 'var(--ink)' }}> 상대방에게 차단 사실이 알려지지 않아요.</b>
        </div>
      </div>
      <div className="surface" style={{ overflow: 'hidden' }}>
        {list.map((b, i) => (
          <div key={i} style={{
            padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 14,
            borderBottom: i < list.length - 1 ? '1px solid var(--line-3)' : 'none',
          }}>
            <Avatar name={b.name} size={36} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{b.name}</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>
                BLOCKED {b.when.toUpperCase()} · REASON: "{b.reason}"
              </div>
            </div>
            <button onClick={() => setList(l => l.filter((_, j) => j !== i))} className="btn ghost sm">차단 해제</button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 24 }}>
        <SectionTitle ix="03" title="알림" />
        <div className="surface" style={{ padding: 14 }}>
          {[
            { t: '내 방에 누가 들어왔을 때',          on: true },
            { t: '방장이 나를 강제퇴장할 때',          on: true },
            { t: '방 종료 10분 전 (방장)',            on: true },
            { t: '브라우저 푸시 알림',                on: false },
          ].map((x, i) => <ToggleRow key={i} {...x} />)}
        </div>
      </div>
    </div>
  );
}

function ToggleRow({ t, on: initial }) {
  const [on, setOn] = React.useState(initial);
  return (
    <div style={{ padding: '10px 0', display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--line-3)' }}>
      <div style={{ fontSize: 13, flex: 1 }}>{t}</div>
      <button onClick={() => setOn(o => !o)} className={`toggle ${on ? 'on' : ''}`}/>
    </div>
  );
}

function PlaceholderTab({ tab }) {
  const titles = { account: '계정 / 로그인', notif: '알림 설정', reports: '신고 내역', help: '약관 · 도움말' };
  return (
    <div>
      <SectionTitle ix="—" title={titles[tab] || '설정'} />
      <div className="surface" style={{ padding: 60, textAlign: 'center' }}>
        <div className="mono caps" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.16em', marginBottom: 8 }}>WORK IN PROGRESS</div>
        <div style={{ fontSize: 13, color: 'var(--ink-2)' }}>이 화면은 다음 라운드에서 디테일을 채워요</div>
      </div>
    </div>
  );
}

// ─── LANDING ─────────────────────────────────────────────────────
function Landing({ onLogin }) {
  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 1fr)', position: 'relative' }}>
      {/* Left hero */}
      <div style={{ padding: '60px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.06, pointerEvents: 'none',
          backgroundImage: 'repeating-linear-gradient(0deg, var(--ink) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, var(--ink) 0 1px, transparent 1px 32px)' }}/>
        <Logo size={40} />
        <div style={{ position: 'relative' }}>
          <div className="caps mono" style={{ fontSize: 12, color: 'var(--ink-3)', letterSpacing: '0.18em', marginBottom: 14 }}>
            <span className="pulse"/> &nbsp;NOW MATCHING ·&nbsp;
            {typeof CounterFlip !== 'undefined'
              ? <CounterFlip value={248} duration={1800} autoTick />
              : <span>248</span>} LIVE
          </div>
          <h1 className="display" style={{
            margin: 0, fontSize: 72, lineHeight: 0.95, letterSpacing: '-0.03em', fontWeight: 700,
          }}>
            지금 이 게임,<br/>
            <span style={{ display: 'inline-block', position: 'relative' }}>
              같이 할 사람
              <span style={{ position: 'absolute', left: 0, right: 0, bottom: 8, height: 16,
                background: 'var(--accent)', zIndex: -1, opacity: 0.5 }}/>
            </span><br/>
            <span style={{ color: 'var(--ink-3)' }}>찾고 있어요?</span>
          </h1>
          <div style={{ fontSize: 16, color: 'var(--ink-2)', lineHeight: 1.5, maxWidth: 480, marginTop: 22 }}>
            가입 없이, 1시간 안에 팀을 꿰는 임시 게임방.<br/>
            모집 끝나도 24시간까지 교신하고 Steam으로 이어가세요.
          </div>
          <div style={{ display: 'flex', gap: 24, marginTop: 32, fontFamily: 'JetBrains Mono, monospace', fontSize: 12 }}>
            <Stat n={typeof CounterFlip !== 'undefined' ? <CounterFlip value={248} duration={1800} autoTick /> : '248'} label="LIVE ROOMS" />
            <Stat n={typeof CounterFlip !== 'undefined' ? <CounterFlip value={1283} duration={2200} autoTick format={v => v.toLocaleString()} /> : '1,283'} label="ONLINE" />
            <Stat n="158K+" label="GAMES" accent />
          </div>
        </div>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.18em' }}>
          GNS · GAME NETWORK SERVICE · v1.0
        </div>
      </div>
      {/* Right login card with 3D network background */}
      <div style={{ padding: 60, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'color-mix(in srgb, var(--ink) 95%, var(--accent))', color: 'var(--paper)',
        position: 'relative', overflow: 'hidden' }}>
        {typeof NetworkHero !== 'undefined' && (
          <NetworkHero
            density={110}
            threshold={1.55}
            accentColor="#ff5252"
            nodeColor="rgba(250,250,250,0.85)"
            bgFade={false}
            style={{ opacity: 0.9 }}
          />
        )}
        {/* Central vignette so form stays readable */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 60% 70% at center, color-mix(in srgb, var(--ink) 92%, transparent) 0%, transparent 80%)' }}/>
        <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 380 }}>
          <div className="caps mono" style={{ fontSize: 10, color: 'var(--accent)', letterSpacing: '0.18em', marginBottom: 6 }}>00 // SIGN IN</div>
          <h2 className="display" style={{ fontSize: 28, margin: '0 0 6px', fontWeight: 700, letterSpacing: '-0.01em' }}>3초 안에 시작</h2>
          <div style={{ fontSize: 12, color: 'rgba(240,237,226,0.6)', marginBottom: 28 }}>소셜 계정으로 즉시 로그인. 가입 폼 없음.</div>

          <button onClick={() => onLogin('steam')} className="btn primary lg" style={{ width: '100%', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 16 }}>🎮</span> STEAM으로 계속
            </span>
            <span className="mono" style={{ fontSize: 9 }}>추천</span>
          </button>
          <button onClick={() => onLogin('discord')} className="btn lg" style={{ width: '100%', justifyContent: 'flex-start', marginBottom: 8, background: 'transparent', color: 'var(--paper)', borderColor: 'rgba(240,237,226,0.2)' }}>
            <span style={{ fontSize: 16 }}>💬</span> DISCORD로 계속
          </button>
          <button onClick={() => onLogin('google')} className="btn lg" style={{ width: '100%', justifyContent: 'flex-start', background: 'transparent', color: 'var(--paper)', borderColor: 'rgba(240,237,226,0.2)' }}>
            <span style={{ fontSize: 16 }}>G</span> GOOGLE로 계속
          </button>

          <div className="div-l" style={{ margin: '24px 0', color: 'rgba(240,237,226,0.4)' }}>OR</div>

          <button onClick={() => onLogin('guest')} className="btn ghost lg" style={{ width: '100%', justifyContent: 'center', color: 'rgba(240,237,226,0.7)', borderColor: 'rgba(240,237,226,0.2)' }}>
            로그인 없이 로비 둘러보기 →
          </button>

          <div className="mono" style={{ fontSize: 10, color: 'rgba(240,237,226,0.4)', textAlign: 'center', marginTop: 18, lineHeight: 1.5 }}>
            계속 시 이용약관 · 개인정보처리방침 동의<br/>
            닉네임 외 정보는 외부에 공개되지 않습니다
          </div>
        </div>
      </div>
    </div>
  );
}
function Stat({ n, label, accent }) {
  return (
    <div>
      <div className="display tnum" style={{ fontSize: 28, fontWeight: 700, color: accent ? 'var(--accent)' : 'var(--ink)', lineHeight: 1 }}>{n}</div>
      <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.18em', marginTop: 4 }}>{label}</div>
    </div>
  );
}

// ─── ONBOARDING ──────────────────────────────────────────────────
function Onboarding({ onFinish }) {
  const [nick, setNick] = React.useState('레오');
  const [steamPublic, setSteamPublic] = React.useState(false);
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 32 }}>
      <div style={{ width: 600 }}>
        {/* progress */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
          <div style={{ flex: 1, height: 4, background: 'var(--ink)' }}/>
          <div style={{ flex: 1, height: 4, background: 'var(--ink)' }}/>
          <div style={{ flex: 1, height: 4, background: 'var(--ink-4)' }}/>
        </div>
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em', marginBottom: 8 }}>STEP 2 / 3 // PROFILE SETUP</div>
        <h1 className="display" style={{ margin: 0, fontSize: 40, lineHeight: 1, fontWeight: 700, letterSpacing: '-0.02em' }}>
          닉네임을 정해주세요
        </h1>
        <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 10, marginBottom: 24 }}>
          방에서 표시될 이름이에요. 변경은 30일에 한 번 가능합니다.
        </div>

        <div className="surface" style={{ padding: 24, display: 'grid', gridTemplateColumns: '120px 1fr', gap: 24, marginBottom: 14 }}>
          <div>
            <div style={{ position: 'relative' }}>
              <Avatar empty size={120} />
              <div style={{ position: 'absolute', right: -4, bottom: -4, width: 32, height: 32, background: 'var(--ink)', color: 'var(--paper)', display: 'grid', placeItems: 'center', fontSize: 14 }}>📷</div>
            </div>
            <button className="btn ghost sm" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>업로드</button>
          </div>
          <div>
            <Label required>닉네임</Label>
            <div className="input" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input value={nick} onChange={e => setNick(e.target.value)} style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: 14, fontFamily: 'inherit' }}/>
              <span className="mono" style={{ fontSize: 10, color: 'var(--success)' }}>✓</span>
            </div>
            <Hint right={`${nick.length}/16`}>한/영/숫자/_ -</Hint>

            <div style={{ marginTop: 14 }}>
              <Label>한 줄 소개 <span style={{ color: 'var(--ink-3)', fontSize: 10 }}>(선택)</span></Label>
              <input className="input" placeholder="발로 플5 / 디코 OK" maxLength={80} />
            </div>
          </div>
        </div>

        <div className="surface" style={{ padding: 18, display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
          <span style={{ fontSize: 20 }}>🎮</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>Steam ID 공개</div>
            <div style={{ fontSize: 11, color: 'var(--ink-2)' }}>같은 방 멤버에게 보임 · 기본값 비공개 (옵트인)</div>
          </div>
          <button onClick={() => setSteamPublic(s => !s)} className={`toggle ${steamPublic ? 'on' : ''}`}/>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button className="btn ghost">건너뛰기</button>
          <button className="btn primary lg" onClick={onFinish}>
            다음 // 첫 방 만들기 →
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── INVITE LANDING ──────────────────────────────────────────────
function InviteLanding({ code = 'A3K7QM', onAccept, onClose }) {
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 32, position: 'relative' }}>
      <button onClick={onClose} className="btn ghost sm" style={{ position: 'absolute', top: 16, left: 16 }}>← 로비로</button>
      <div style={{ width: 480 }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <Logo size={36} />
        </div>
        <div className="surface notch" style={{ padding: 28 }}>
          <div className="caps mono" style={{ fontSize: 10, color: 'var(--accent)', letterSpacing: '0.18em', marginBottom: 4 }}>
            <span className="pulse"/> &nbsp;INVITE RECEIVED
          </div>
          <h2 className="display" style={{ margin: '4px 0 16px', fontSize: 24, fontWeight: 700, letterSpacing: '-0.01em' }}>
            방에 초대받았어요
          </h2>
          <div style={{ display: 'flex', gap: 14, padding: 14, background: 'var(--paper-hi)', border: '1px solid var(--line-2)', marginBottom: 16 }}>
            <GameCover game="VAL" w={72} h={72} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                <StatusTag kind="priv">🔒 PRIVATE</StatusTag>
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>발로 듀오 구해요</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginBottom: 4 }}>VALORANT · HOST: 레오</div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--ink-2)', display: 'flex', gap: 10 }}>
                <span>👥 3/5</span><span>⏱ 모집 47:23</span><span>📆 방 22h 남음</span>
              </div>
            </div>
          </div>
          <div style={{
            padding: '14px 16px', background: 'var(--ink)', color: 'var(--paper)', textAlign: 'center', marginBottom: 14,
            clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
          }}>
            <div className="caps mono" style={{ fontSize: 9, opacity: 0.5, letterSpacing: '0.18em', marginBottom: 4 }}>ENTRY CODE</div>
            <div className="mono tnum" style={{ fontSize: 32, fontWeight: 700, letterSpacing: '0.24em' }}>{code}</div>
          </div>
          <button onClick={onAccept} className="btn primary lg" style={{ width: '100%', justifyContent: 'center' }}>
            로그인하고 입장하기 →
          </button>
          <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', textAlign: 'center', marginTop: 10, letterSpacing: '0.06em' }}>
            STEAM · DISCORD · GOOGLE 중 하나로 로그인
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ProfilePage, Landing, Onboarding, InviteLanding });
