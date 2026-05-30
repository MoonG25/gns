// Lobby screen — SIMPLER v2. Cards have surface back. Filters in a popover, not top strip.

function HeroBand({ active, onCreate, onOpenFilter, filterCount, filterLabel }) {
  const Magnetic = typeof MagneticBtn !== 'undefined' ? MagneticBtn : null;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto auto', alignItems: 'flex-end', gap: 16, padding: '36px 4px 28px', borderBottom: '1px solid var(--line-2)' }}>
      <div style={{ minWidth: 0, display: 'flex', alignItems: 'flex-end', gap: 56, flexWrap: 'wrap' }}>
        <Stat n={typeof CounterFlip !== 'undefined'
          ? <CounterFlip value={active} duration={1600} autoTick format={v => String(v).padStart(3, '0')} />
          : String(active).padStart(3, '0')} label="LIVE ROOMS" big live />
        <Stat n={typeof CounterFlip !== 'undefined'
          ? <CounterFlip value={1283} duration={2000} autoTick format={v => v.toLocaleString()} />
          : '1,283'} label="ONLINE" />
      </div>
      <button onClick={onOpenFilter} className="btn ghost lg" style={{ position: 'relative' }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 3h10M4 7h6M6 11h2"/></svg>
        {filterLabel}
        {filterCount > 0 && (
          <span style={{ marginLeft: 4, padding: '1px 5px', background: 'var(--accent)', color: 'var(--accent-on)',
            fontSize: 10, fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>{filterCount}</span>
        )}
      </button>
      {Magnetic
        ? <Magnetic className="btn primary lg" onClick={onCreate} strength={0.28} radius={70}>
            <span style={{ fontSize: 16, marginRight: 2 }}>＋</span> 방 만들기
          </Magnetic>
        : <button className="btn primary lg" onClick={onCreate}>
            <span style={{ fontSize: 16, marginRight: 2 }}>＋</span> 방 만들기
          </button>}
    </div>
  );
}

function Stat({ n, label, big, live, muted }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, opacity: muted ? 0.55 : 1 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: 12 }}>
        {live && <span className="pulse" style={{ width: 6, height: 6 }}/>}
        <span className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.18em' }}>{label}</span>
      </div>
      <span className="display tnum" style={{ fontSize: big ? 44 : 30, fontWeight: 700, lineHeight: 0.9, letterSpacing: '-0.02em', color: big ? 'var(--ink)' : 'var(--ink-2)' }}>{n}</span>
    </div>
  );
}

// Filter popover (overlay anchored to viewport)
function FilterPopover({ open, onClose, filter, setFilter }) {
  const [q, setQ] = React.useState('');
  React.useEffect(() => { if (open) setQ(''); }, [open]);
  if (!open) return null;
  const results = searchGames(q);
  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 60 }}/>
      <div className="anim-up surface" style={{
        position: 'fixed', zIndex: 70, top: 130, right: 'max(28px, calc((100vw - 1320px) / 2 + 28px))',
        width: 360, padding: 18, maxHeight: 'calc(100vh - 160px)', overflow: 'auto',
        boxShadow: '0 12px 40px color-mix(in srgb, var(--ink) 15%, transparent)',
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
          <span className="caps mono" style={{ fontSize: 11, letterSpacing: '0.16em' }}>필터</span>
          <button onClick={() => setFilter({ game: 'ALL', available: false, sort: 'new' })}
            className="mono" style={{ appearance: 'none', border: 'none', background: 'transparent', color: 'var(--ink-3)', fontSize: 10, cursor: 'pointer', letterSpacing: '0.08em' }}>↺ 초기화</button>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div className="caps mono" style={{ fontSize: 10, letterSpacing: '0.12em', color: 'var(--ink-3)', marginBottom: 8 }}>게임</div>
          {/* Search input */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px',
            border: '1px solid var(--line-2)', background: 'var(--paper-hi)', marginBottom: 8 }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ color: 'var(--ink-3)' }}>
              <circle cx="5" cy="5" r="3.5"/><path d="M7.5 7.5L11 11"/>
            </svg>
            <input value={q} onChange={e => setQ(e.target.value)}
              placeholder="Steam 게임 검색 · 158K+"
              autoFocus
              style={{ appearance: 'none', border: 'none', background: 'transparent', outline: 'none', flex: 1,
                fontFamily: 'inherit', fontSize: 12, color: 'var(--ink)' }}
            />
            {q && <button onClick={() => setQ('')} style={{ appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--ink-3)', fontSize: 14, lineHeight: 1 }}>×</button>}
          </div>

          {/* "ALL" + result list */}
          <button onClick={() => { setFilter(f => ({ ...f, game: 'ALL' })); onClose(); }}
            style={{
              width: '100%', appearance: 'none', cursor: 'pointer', textAlign: 'left',
              padding: '8px 10px', display: 'flex', alignItems: 'center', gap: 10,
              background: filter.game === 'ALL' ? 'var(--ink)' : 'var(--paper-hi)',
              color: filter.game === 'ALL' ? 'var(--paper)' : 'var(--ink)',
              border: '1px solid var(--line-2)', borderBottom: 'none', fontFamily: 'inherit',
            }}>
            <span className="mono caps" style={{ fontSize: 10, letterSpacing: '0.1em', opacity: 0.6, width: 40 }}>ALL</span>
            <span style={{ fontSize: 12, fontWeight: 500 }}>전체 게임</span>
            <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, opacity: 0.6 }}>{ROOMS.length}</span>
          </button>

          <div style={{ border: '1px solid var(--line-2)', borderBottom: 'none', maxHeight: 220, overflow: 'auto' }}>
            {results.length === 0 ? (
              <div style={{ padding: 20, textAlign: 'center', fontSize: 12, color: 'var(--ink-3)' }}>
                "{q}" 검색 결과가 없어요
              </div>
            ) : results.map(g => {
              const roomCount = ROOMS.filter(r => r.game === g.code).length;
              const on = filter.game === g.code;
              return (
                <button key={g.code}
                  onClick={() => { setFilter(f => ({ ...f, game: g.code })); onClose(); }}
                  style={{
                    width: '100%', appearance: 'none', cursor: 'pointer', textAlign: 'left',
                    padding: '8px 10px', display: 'flex', alignItems: 'center', gap: 10,
                    background: on ? 'var(--ink)' : 'transparent', color: on ? 'var(--paper)' : 'var(--ink)',
                    border: 'none', borderBottom: '1px solid var(--line-3)', fontFamily: 'inherit',
                  }}>
                  <span className="mono caps" style={{ fontSize: 10, letterSpacing: '0.1em', opacity: 0.65, width: 40, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{g.code}</span>
                  <span style={{ fontSize: 12, fontWeight: 500, flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{g.name}</span>
                  <span className="mono" style={{ fontSize: 10, opacity: 0.5 }}>
                    {roomCount > 0 ? roomCount : '·'}
                  </span>
                </button>
              );
            })}
          </div>
          <div style={{ borderTop: 'none', borderBottom: '1px solid var(--line-2)', background: 'var(--paper-2)', padding: '6px 10px' }}>
            <span className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>
              {q ? `${results.length} 매칭 · Steam 158,420개 게임 중` : '인기 게임 · 더 찾으려면 검색하세요'}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--line-2)' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>빈자리 있는 방만</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>FULL 방을 숨겨요</div>
          </div>
          <button onClick={() => setFilter(f => ({ ...f, available: !f.available }))}
            className={`toggle ${filter.available ? 'on' : ''}`}/>
        </div>

        <div style={{ padding: '10px 0', borderTop: '1px solid var(--line-2)' }}>
          <div className="caps mono" style={{ fontSize: 10, letterSpacing: '0.12em', color: 'var(--ink-3)', marginBottom: 8 }}>정렬</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
            {[
              { v: 'new',  l: '최신순' },
              { v: 'soon', l: '마감임박순' },
            ].map(o => (
              <button key={o.v} onClick={() => setFilter(f => ({ ...f, sort: o.v }))}
                style={{
                  appearance: 'none', cursor: 'pointer', fontFamily: 'inherit',
                  padding: '8px 10px', fontSize: 12, fontWeight: 500,
                  background: filter.sort === o.v ? 'var(--ink)' : 'var(--paper-hi)',
                  color: filter.sort === o.v ? 'var(--paper)' : 'var(--ink)',
                  border: '1px solid var(--line-2)',
                }}>{o.l}</button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function RoomCard({ room, layout = 'grid', onEnter }) {
  const cur = room.members.length;
  const full = cur >= room.max;
  const soon = room.recruitLeft < 15;
  const [hover, setHover] = React.useState(false);

  if (layout === 'list') {
    return (
      <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        onClick={() => !full && onEnter && onEnter(room)}
        className="surface"
        style={{
          padding: '12px 14px', display: 'grid', gridTemplateColumns: '72px 1fr auto auto', gap: 16, alignItems: 'center',
          cursor: full ? 'not-allowed' : 'pointer', opacity: full ? 0.5 : 1,
          background: hover && !full ? 'color-mix(in srgb, var(--accent) 5%, var(--paper-hi))' : 'var(--paper-hi)',
          borderColor: hover && !full ? 'var(--accent)' : 'var(--line-2)',
          transition: 'background .15s, border-color .15s',
        }}>
        <GameCover game={room.game} h={48} w={72} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{room.title}</div>
          <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 4, letterSpacing: '0.04em' }}>
            {GAMES[room.game].name.toUpperCase()}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <MemberStack names={room.members} max={room.max} size={22} />
          <span className="mono tnum" style={{ fontSize: 12, fontWeight: 600, minWidth: 32 }}>
            {cur}<span style={{ color: 'var(--ink-3)' }}>/{room.max}</span>
          </span>
        </div>
        <span className="mono tnum" style={{ fontSize: 13, fontWeight: 600, color: full ? 'var(--ink-3)' : (soon ? 'var(--danger)' : 'var(--ink)'), minWidth: 64, textAlign: 'right' }}>
          {full ? 'FULL' : `${String(Math.floor(room.recruitLeft)).padStart(2, '0')}:${String(Math.floor((room.recruitLeft % 1) * 60)).padStart(2, '0')}`}
        </span>
      </div>
    );
  }

  return (
    <div
      className="surface"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onClick={() => !full && onEnter && onEnter(room)}
      style={{
        background: 'var(--paper-hi)',
        display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden',
        cursor: full ? 'not-allowed' : 'pointer', opacity: full ? 0.5 : 1,
        borderColor: hover && !full ? 'var(--accent)' : 'var(--line-2)',
        transform: hover && !full ? 'translateY(-2px)' : 'none',
        transition: 'transform .12s, border-color .15s',
      }}>
      <div style={{ position: 'relative' }}>
        <GameCover game={room.game} h={132} />
        {(soon || full) && (
          <div className="caps mono" style={{
            position: 'absolute', top: 8, left: 8, padding: '3px 8px',
            background: full ? 'rgba(0,0,0,0.75)' : 'var(--danger)',
            color: '#fff', fontSize: 10, letterSpacing: '0.14em',
          }}>{full ? 'FULL' : '곧 마감'}</div>
        )}
        <div style={{
          position: 'absolute', inset: 0,
          background: hover && !full ? 'color-mix(in srgb, var(--accent) 75%, transparent)' : 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--accent-on)',
          fontFamily: 'inherit', fontSize: 14, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase',
          opacity: hover && !full ? 1 : 0,
          transition: 'opacity .15s, background .15s', pointerEvents: 'none',
        }}>입장 →</div>
      </div>

      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        <div style={{ minHeight: 38 }}>
          <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {room.title}
          </div>
          <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 4, letterSpacing: '0.04em' }}>
            {GAMES[room.game].name.toUpperCase()}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 'auto' }}>
          <MemberStack names={room.members} max={room.max} size={20} />
          <span className="mono tnum" style={{ fontSize: 11, color: 'var(--ink-2)' }}>
            {cur}/{room.max}
          </span>
          <span className="mono tnum" style={{ marginLeft: 'auto', fontSize: 12, fontWeight: 600, color: soon ? 'var(--danger)' : 'var(--ink)' }}>
            {String(Math.floor(room.recruitLeft)).padStart(2, '0')}:{String(Math.floor((room.recruitLeft % 1) * 60)).padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  );
}

function Lobby({ rooms, filter, setFilter, layout, density, onCreate, onEnter }) {
  const [filterOpen, setFilterOpen] = React.useState(false);
  const filtered = React.useMemo(() => {
    let r = rooms;
    if (filter.game !== 'ALL') r = r.filter(x => x.game === filter.game);
    if (filter.available) r = r.filter(x => x.members.length < x.max);
    if (filter.sort === 'soon') r = [...r].sort((a, b) => a.recruitLeft - b.recruitLeft);
    else r = [...r].sort((a, b) => b.recruitLeft - a.recruitLeft);
    return r;
  }, [rooms, filter]);

  const activeFilters = (filter.game !== 'ALL' ? 1 : 0) + (filter.available ? 1 : 0) + (filter.sort !== 'new' ? 1 : 0);
  const filterLabel = filter.game === 'ALL' ? '필터' : `필터 · ${filter.game}`;

  return (
    <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 28px 60px', position: 'relative' }}>
      <HeroBand active={rooms.length} onCreate={onCreate}
        onOpenFilter={() => setFilterOpen(o => !o)}
        filterCount={activeFilters}
        filterLabel={filterLabel}
      />

      {/* Result summary line (replaces the filter strip) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0 22px', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.04em' }}>
        <span>{filtered.length} ROOMS</span>
        <span>·</span>
        <span>SORT: {filter.sort === 'soon' ? '마감임박순' : '최신순'}</span>
        {filter.available && <><span>·</span><span style={{ color: 'var(--ink-2)' }}>빈자리만</span></>}
        {filter.game !== 'ALL' && <><span>·</span><span style={{ color: 'var(--ink-2)' }}>{filter.game}</span></>}
        {activeFilters > 0 && (
          <button onClick={() => setFilter({ game: 'ALL', available: false, sort: 'new' })}
            style={{ marginLeft: 8, appearance: 'none', border: 'none', background: 'transparent', color: 'var(--accent)', fontFamily: 'inherit', fontSize: 11, cursor: 'pointer' }}>
            ↺ 초기화
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div style={{ padding: '80px 0', textAlign: 'center' }}>
          <div className="mono caps" style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.16em', marginBottom: 10 }}>NO ROOMS</div>
          <div style={{ fontSize: 14, color: 'var(--ink-2)', marginBottom: 18 }}>조건에 맞는 방이 없어요</div>
          <button className="btn primary" onClick={onCreate}>＋ 직접 만들기</button>
        </div>
      ) : layout === 'list' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map(r => <RoomCard key={r.id} room={r} layout="list" onEnter={onEnter} />)}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 20 }}>
          {filtered.map(r => (
            typeof TiltCard !== 'undefined'
              ? <TiltCard key={r.id} max={6} scale={1.018} gloss={true}>
                  <RoomCard room={r} layout="grid" onEnter={onEnter} />
                </TiltCard>
              : <RoomCard key={r.id} room={r} layout="grid" onEnter={onEnter} />
          ))}
        </div>
      )}

      <div style={{ marginTop: 40, padding: '14px 0', textAlign: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>
        END_OF_FEED · 모집 1h / 방 24h · 방장 퇴장 시 즉시 폐쇄
      </div>

      {/* Floating live feed — fixed bottom-right of the lobby viewport (or artboard in canvas) */}
      {typeof AutoFeed !== 'undefined' && filtered.length > 0 && (
        <FloatingFeed />
      )}

      <FilterPopover open={filterOpen} onClose={() => setFilterOpen(false)} filter={filter} setFilter={setFilter} />
    </div>
  );
}

Object.assign(window, { HeroBand, FilterPopover, RoomCard, Lobby });
