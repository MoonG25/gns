// Game room interior screen — member list + chat + invite rail with countdown HUD.

function MemberRow({ name, host, me, steamPublic, online = true, onProfile, onBlock }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 4px', borderBottom: '1px solid var(--line-3)' }}>
      <div style={{ position: 'relative' }}>
        <Avatar name={name} size={32} host={host} />
        {online && <span style={{ position: 'absolute', right: -1, bottom: -1, width: 9, height: 9, borderRadius: '50%', background: 'var(--success)', border: '2px solid var(--paper)' }}/>}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
          {name}{me && <span className="mono" style={{ fontSize: 9, color: 'var(--accent)', letterSpacing: '0.1em' }}>(YOU)</span>}
        </div>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', display: 'flex', alignItems: 'center', gap: 6 }}>
          {host ? 'HOST' : 'MEMBER'}
          {steamPublic && <span style={{ color: 'var(--ink-2)' }}>· STEAM ↗</span>}
        </div>
      </div>
      {!me && (
        <button onClick={onProfile} className="btn ghost sm" style={{ padding: '4px 8px', fontSize: 10 }}>⋯</button>
      )}
    </div>
  );
}

function ChatMessage({ msg }) {
  if (msg.sys) {
    return (
      <div style={{ alignSelf: 'center', padding: '3px 10px', background: 'var(--paper-2)',
        fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: 'var(--ink-3)',
        letterSpacing: '0.06em', textTransform: 'uppercase' }}>
        // {msg.text}
      </div>
    );
  }
  if (msg.mine) {
    return (
      <div style={{ alignSelf: 'flex-end', maxWidth: '72%', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3 }}>
        <div style={{ background: 'var(--accent)', color: 'var(--accent-on)', padding: '8px 12px',
          fontSize: 13, lineHeight: 1.4,
          clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%)' }}>
          {msg.text}
        </div>
        <span className="mono" style={{ fontSize: 9, color: 'var(--ink-3)' }}>{msg.time}</span>
      </div>
    );
  }
  return (
    <div style={{ alignSelf: 'flex-start', maxWidth: '72%', display: 'flex', gap: 8 }}>
      <Avatar name={msg.from} size={28} host={msg.host} />
      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 3 }}>
          <span style={{ fontSize: 11, fontWeight: 600 }}>{msg.from}</span>
          {msg.host && <span className="mono" style={{ fontSize: 8, color: 'var(--ink-3)', letterSpacing: '0.1em' }}>HOST</span>}
          <span className="mono" style={{ fontSize: 9, color: 'var(--ink-3)' }}>{msg.time}</span>
        </div>
        <div style={{ background: 'var(--paper-hi)', border: '1px solid var(--line-2)', padding: '8px 12px',
          fontSize: 13, lineHeight: 1.4,
          clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%)' }}>
          {msg.text}
        </div>
      </div>
    </div>
  );
}

function RoomHud({ room, recruitLeft, lifeLeft, onLeave, onClose, isHost }) {
  const pct = Math.min(1, Math.max(0, recruitLeft / 60));
  const danger = recruitLeft < 10 && recruitLeft > 0;
  const recruitClosed = recruitLeft <= 0;
  const lifePct = Math.min(1, Math.max(0, lifeLeft / (24 * 60)));
  return (
    <div className="surface" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 18 }}>
      <button className="btn ghost sm" onClick={onLeave}>← 나가기</button>

      <div style={{ width: 1, height: 28, background: 'var(--line-2)' }}/>

      <GameCover game={room.game} w={48} h={48} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <StatusTag kind={room.vis === 'private' ? 'priv' : (recruitClosed ? 'full' : 'live')}>
            {room.vis === 'private' ? '🔒 PRIVATE' : (recruitClosed ? '모집 마감' : '● 모집 중')}
          </StatusTag>
          <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>{GAMES[room.game].name.toUpperCase()}</span>
        </div>
        <div style={{ fontSize: 15, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{room.title}</div>
      </div>

      {/* Center: dual countdown HUD */}
      <div style={{
        display: 'flex', alignItems: 'stretch', gap: 0,
        border: '1px solid var(--line)',
        background: danger ? 'color-mix(in srgb, var(--danger) 8%, var(--paper))' : 'var(--paper)',
      }}>
        {/* Recruit (primary) */}
        <div style={{ padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 12, opacity: recruitClosed ? 0.5 : 1 }}>
          <svg width="36" height="36" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15" fill="none" stroke="var(--paper-2)" strokeWidth="2.5"/>
            <circle cx="18" cy="18" r="15" fill="none"
              stroke={recruitClosed ? 'var(--ink-3)' : (danger ? 'var(--danger)' : 'var(--accent)')}
              strokeWidth="2.5" strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 15 * pct} ${2 * Math.PI * 15}`}
              transform="rotate(-90 18 18)" />
            <text x="18" y="22" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700"
              fill={recruitClosed ? 'var(--ink-3)' : (danger ? 'var(--danger)' : 'var(--ink)')}>
              {recruitClosed ? '×' : Math.max(0, Math.floor(recruitLeft))}
            </text>
          </svg>
          <div>
            <div className="caps mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: 'var(--ink-3)' }}>
              {recruitClosed ? 'RECRUITMENT' : '모집 마감까지'}
            </div>
            <div className="mono tnum" style={{ fontSize: 22, fontWeight: 700, lineHeight: 1, color: danger ? 'var(--danger)' : 'var(--ink)' }}>
              {recruitClosed
                ? <span style={{ fontSize: 14, letterSpacing: '0.08em' }}>CLOSED</span>
                : <>{String(Math.max(0, Math.floor(recruitLeft))).padStart(2, '0')}:{String(Math.floor((recruitLeft % 1) * 60)).padStart(2, '0')}</>}
            </div>
          </div>
        </div>
        <div style={{ width: 1, background: 'var(--line-2)' }}/>
        {/* Room life (secondary) */}
        <div style={{ padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 10, background: 'color-mix(in srgb, var(--paper-2) 50%, transparent)' }}>
          <div>
            <div className="caps mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: 'var(--ink-3)' }}>방 폐쇄까지</div>
            <div className="mono tnum" style={{ fontSize: 16, fontWeight: 600, lineHeight: 1, color: 'var(--ink-2)' }}>
              {fmtMinsClock(lifeLeft)}
            </div>
            <div style={{ height: 3, background: 'var(--paper-2)', marginTop: 4, width: 100 }}>
              <div style={{ height: '100%', background: 'var(--ink-3)', width: `${lifePct * 100}%` }}/>
            </div>
          </div>
        </div>
      </div>

      {isHost && (
        <button className="btn danger sm" onClick={onClose}>방 종료</button>
      )}
    </div>
  );
}

function GameRoom({ room, isHost, onLeave, onClose, onProfile, pushToast, fixedHeight }) {
  const [recruitLeft, setRecruitLeft] = React.useState(room.recruitLeft);
  const [lifeLeft, setLifeLeft] = React.useState(room.lifeLeft);
  const [messages, setMessages] = React.useState([
    { sys: true, text: '히든 님이 입장했습니다' },
    { from: '레오', host: true, text: '안녕하세요! 발로 듀오 구해요. 라디언트 정도 됩니다.', time: '13:01' },
    { from: '히든', text: '저 플래티넘 2인데 괜찮나요?', time: '13:02' },
    { from: '레오', host: true, text: '넵 환영이에요. 디스코드 있으세요?', time: '13:02' },
    { sys: true, text: '미아 님이 입장했습니다' },
    { from: '미아', text: '안녕하세요!', time: '13:04' },
    { from: '주니', text: '저도 들어왔어요. 곧 켤게요', time: '13:08' },
    { from: '나', mine: true, text: '저 2분만 기다려주세요 켜는 중이에요', time: '13:12' },
  ]);
  const [input, setInput] = React.useState('');
  const scrollRef = React.useRef(null);

  // Tick both countdowns
  React.useEffect(() => {
    const id = setInterval(() => {
      setRecruitLeft(m => Math.max(0, m - 1 / 60));
      setLifeLeft(m => Math.max(0, m - 1 / 60));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Auto-post system message when recruitment closes
  const prevRecruitRef = React.useRef(recruitLeft);
  React.useEffect(() => {
    if (prevRecruitRef.current > 0 && recruitLeft <= 0) {
      setMessages(m => [...m, { sys: true, text: '모집이 마감되었습니다. 더 이상 입장할 수 없어요.' }]);
    }
    prevRecruitRef.current = recruitLeft;
  }, [recruitLeft]);

  // Scroll to bottom on new message
  React.useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages.length]);

  const send = () => {
    if (!input.trim()) return;
    const now = new Date();
    setMessages(m => [...m, {
      from: '나', mine: true, text: input.trim(),
      time: `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`,
    }]);
    setInput('');
  };

  const code = 'A3K7QM';
  const recruitClosed = recruitLeft <= 0;

  // Members shown — include "나" as last
  const allMembers = [...room.members, '나'].slice(0, room.max);
  const empty = Math.max(0, room.max - allMembers.length);

  return (
    <div style={{ padding: '16px 24px 24px', display: 'flex', flexDirection: 'column', gap: 14, height: fixedHeight || 'calc(100vh - 60px)' }}>
      <RoomHud room={room} recruitLeft={recruitLeft} lifeLeft={lifeLeft} onLeave={onLeave} onClose={onClose} isHost={isHost} />

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 300px', gap: 14, flex: 1, minHeight: 0 }}>
        {/* ── Left: members ── */}
        <div className="surface" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6, minHeight: 0 }}>
          <div className="caps mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--ink-3)' }}>
            CREW · {allMembers.length}/{room.max}
          </div>
          <div style={{ flex: 1, overflow: 'auto', marginTop: 4 }}>
            {allMembers.map((n, i) => (
              <MemberRow key={n} name={n} host={i === 0} me={n === '나'}
                steamPublic={i % 2 === 0}
                onProfile={() => onProfile && onProfile(n)} />
            ))}
            {Array.from({ length: empty }).map((_, i) => (
              <div key={'e' + i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 4px', borderBottom: '1px solid var(--line-3)', opacity: 0.5 }}>
                <Avatar empty size={32} />
                <div style={{ fontSize: 12, color: 'var(--ink-3)', fontStyle: 'italic' }}>
                  {recruitClosed ? '(모집 마감)' : '(빈 자리)'}
                </div>
              </div>
            ))}
          </div>
          <div style={{ paddingTop: 8, borderTop: '1px solid var(--line-2)', marginTop: 4 }}>
            <div className="caps mono" style={{ fontSize: 9, letterSpacing: '0.16em', color: 'var(--ink-3)', marginBottom: 6 }}>방 설명</div>
            <div style={{ fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.5 }}>{room.desc}</div>
          </div>
        </div>

        {/* ── Center: chat ── */}
        <div className="surface" style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div ref={scrollRef} style={{ flex: 1, overflow: 'auto', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {messages.map((m, i) => <ChatMessage key={i} msg={m} />)}
          </div>
          <div style={{ padding: 12, borderTop: '1px solid var(--line-2)', display: 'flex', gap: 8 }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') send(); }}
              placeholder="메시지를 입력하세요... (Enter로 전송)"
              className="input"
              style={{ flex: 1 }}
            />
            <button className="btn primary" onClick={send} disabled={!input.trim()}>전송</button>
          </div>
          <div style={{ padding: '6px 18px 10px', display: 'flex', justifyContent: 'space-between', fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>
            <span>최대 500자 · 초당 3건</span>
            <span>※ 방 폐쇄 시 채팅 로그 삭제됨</span>
          </div>
        </div>

        {/* ── Right: invite + steam + timeline ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minHeight: 0, overflow: 'auto' }}>
          <div className="surface" style={{ padding: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div className="caps mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--ink-3)' }}>INVITE</div>
              {recruitClosed && <span className="mono" style={{ fontSize: 9, color: 'var(--danger)' }}>● 모집 마감</span>}
            </div>
            <div style={{
              padding: '14px 12px', textAlign: 'center', background: 'var(--ink)', color: 'var(--paper)',
              clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
              opacity: recruitClosed ? 0.4 : 1,
            }}>
              <div className="caps mono" style={{ fontSize: 9, opacity: 0.5, letterSpacing: '0.16em', marginBottom: 4 }}>ENTRY CODE</div>
              <div className="mono tnum" style={{ fontSize: 28, fontWeight: 700, letterSpacing: '0.2em' }}>{code}</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 8 }}>
              <button className="btn ghost sm" disabled={recruitClosed} onClick={() => pushToast && pushToast('코드 복사됨')}>📋 코드</button>
              <button className="btn ghost sm" disabled={recruitClosed} onClick={() => pushToast && pushToast('초대 링크 복사됨')}>🔗 링크</button>
            </div>
            <div className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', marginTop: 10, textAlign: 'center', letterSpacing: '0.06em' }}>
              {recruitClosed ? '모집이 마감되어 초대 비활성화' : `gns.gg/i/${code}`}
            </div>
          </div>

          <div className="surface" style={{ padding: 14 }}>
            <div className="caps mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--ink-3)', marginBottom: 8 }}>STEAM // 같이 시작</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {['레오 (HOST)', '히든', '미아'].map((n, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', background: 'var(--paper-hi)', border: '1px solid var(--line-2)' }}>
                  <Avatar name={n} size={20} host={i === 0} />
                  <span style={{ fontSize: 11, flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{n}</span>
                  <span className="mono" style={{ fontSize: 9, color: 'var(--accent)' }}>↗ STEAM</span>
                </div>
              ))}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', background: 'var(--paper-2)', border: '1px dashed var(--ink-4)' }}>
                <Avatar name="주니" size={20} />
                <span style={{ fontSize: 11, flex: 1, color: 'var(--ink-3)' }}>주니</span>
                <span className="mono" style={{ fontSize: 9, color: 'var(--ink-3)' }}>🔒 비공개</span>
              </div>
            </div>
          </div>

          <div className="surface" style={{ padding: 14 }}>
            <div className="caps mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--ink-3)', marginBottom: 8 }}>방 수명 // TIMELINE</div>
            {/* full 24h bar with two markers: recruit close + room close */}
            <div style={{ position: 'relative', height: 30, marginBottom: 8 }}>
              {/* base line */}
              <div style={{ position: 'absolute', left: 0, right: 0, top: 14, height: 2, background: 'var(--paper-2)' }}/>
              {/* elapsed */}
              {(() => {
                const total = 24 * 60;
                const elapsed = total - lifeLeft;
                const elapsedPct = (elapsed / total) * 100;
                const recruitWindowEndPct = (60 / total) * 100; // recruit window ends at 1h elapsed
                return <>
                  <div style={{ position: 'absolute', left: 0, top: 14, height: 2, width: `${elapsedPct}%`, background: 'var(--ink)' }}/>
                  {/* Recruit window marker (1h) */}
                  <div style={{ position: 'absolute', left: `${recruitWindowEndPct}%`, top: 0, bottom: 0, width: 2, background: recruitClosed ? 'var(--ink-3)' : 'var(--accent)' }}/>
                  <div style={{ position: 'absolute', left: `calc(${recruitWindowEndPct}% + 4px)`, top: 0, fontFamily: 'JetBrains Mono, monospace', fontSize: 8, color: recruitClosed ? 'var(--ink-3)' : 'var(--accent)', letterSpacing: '0.08em' }}>모집 마감</div>
                  {/* Current position */}
                  <div style={{ position: 'absolute', left: `${elapsedPct}%`, top: 10, width: 8, height: 8, background: 'var(--ink)', transform: 'translate(-4px, 0)' }}/>
                  <div style={{ position: 'absolute', left: `${elapsedPct}%`, bottom: 0, fontFamily: 'JetBrains Mono, monospace', fontSize: 8, color: 'var(--ink-2)', letterSpacing: '0.08em', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>지금</div>
                </>;
              })()}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>
              <span>0h · 방 시작</span>
              <span>24h · 자동 폐쇄</span>
            </div>
            <hr style={{ border: 0, borderTop: '1px dashed var(--line-2)', margin: '10px 0' }}/>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 11 }}>
              <Stat2 label="모집 마감까지" v={recruitClosed ? '— 마감 —' : `${Math.max(0, Math.floor(recruitLeft))}:${String(Math.floor((recruitLeft % 1) * 60)).padStart(2,'0')}`}
                color={recruitClosed ? 'var(--ink-3)' : (recruitLeft < 10 ? 'var(--danger)' : 'var(--ink)')} />
              <Stat2 label="방 폐쇄까지" v={fmtMinsClock(lifeLeft)} color="var(--ink-2)" />
            </div>
            <div className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', marginTop: 8, letterSpacing: '0.06em', lineHeight: 1.5 }}>
              ※ 방장이 나가면 즉시 폐쇄됩니다<br/>
              ※ 모집 마감 후엔 입장만 불가, 기존 멤버 대화는 계속
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat2({ label, v, color }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
      <span className="mono caps" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.1em' }}>{label}</span>
      <span className="mono tnum" style={{ fontSize: 13, fontWeight: 600, color }}>{v}</span>
    </div>
  );
}

Object.assign(window, { MemberRow, ChatMessage, RoomHud, GameRoom });
