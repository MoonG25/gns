// Micro-interaction helpers for GNS — 3D card tilt, counter flip, magnetic
// buttons, auto-scrolling activity feed, ripple, focus glow.

// ─── TILT WRAPPER ────────────────────────────────────────────────
// Wraps any element. On mouse hover, applies subtle 3D tilt + light gloss
// following the cursor. Tap to disable on touch.
function TiltCard({ children, max = 8, scale = 1.012, gloss = true, style, className, onClick, disabled = false }) {
  const ref = React.useRef(null);
  const rafRef = React.useRef(0);
  const stateRef = React.useRef({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const apply = () => {
    const el = ref.current;
    if (!el) return;
    const s = stateRef.current;
    el.style.transform = `perspective(900px) rotateX(${s.rx}deg) rotateY(${s.ry}deg) scale(${s.hovered ? scale : 1})`;
    if (gloss) {
      el.style.setProperty('--gloss-x', `${s.gx}%`);
      el.style.setProperty('--gloss-y', `${s.gy}%`);
      el.style.setProperty('--gloss-opacity', s.hovered ? '0.45' : '0');
    }
  };

  const onMove = (e) => {
    if (disabled) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const s = stateRef.current;
    s.ry = (px - 0.5) * max * 2;
    s.rx = -(py - 0.5) * max * 2;
    s.gx = px * 100;
    s.gy = py * 100;
    s.hovered = true;
    if (!rafRef.current) rafRef.current = requestAnimationFrame(() => { rafRef.current = 0; apply(); });
  };

  const onLeave = () => {
    const s = stateRef.current;
    s.rx = 0; s.ry = 0; s.hovered = false;
    apply();
  };

  return (
    <div ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      className={className}
      style={{
        position: 'relative',
        transformStyle: 'preserve-3d',
        transition: 'transform 0.18s cubic-bezier(.2,.7,.3,1)',
        willChange: 'transform',
        ...style,
      }}>
      {children}
      {gloss && (
        <div className="tilt-gloss" style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(circle at var(--gloss-x, 50%) var(--gloss-y, 50%), rgba(255,255,255,calc(var(--gloss-opacity, 0) * 1)) 0%, transparent 50%)',
          mixBlendMode: 'overlay', opacity: 'var(--gloss-opacity, 0)',
          transition: 'opacity 0.18s',
        }}/>
      )}
    </div>
  );
}

// ─── COUNTER FLIP ────────────────────────────────────────────────
// Number that animates from 0 to target on mount + bumps occasionally.
function CounterFlip({ value, duration = 1400, format = (v) => v, className, style, autoTick = false }) {
  const [display, setDisplay] = React.useState(0);
  const startRef = React.useRef(performance.now());
  const fromRef = React.useRef(0);
  const toRef = React.useRef(value);

  React.useEffect(() => {
    startRef.current = performance.now();
    fromRef.current = display;
    toRef.current = value;
    let raf;
    const tick = () => {
      const t = Math.min(1, (performance.now() - startRef.current) / duration);
      // ease-out quart
      const e = 1 - Math.pow(1 - t, 4);
      setDisplay(Math.round(fromRef.current + (toRef.current - fromRef.current) * e));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  // Random "tick" — bumps the value by 1 occasionally to feel live
  React.useEffect(() => {
    if (!autoTick) return;
    let id;
    const schedule = () => {
      const delay = 3500 + Math.random() * 5500;
      id = setTimeout(() => {
        // bump
        const t0 = performance.now();
        const start = display;
        const target = start + (Math.random() < 0.7 ? 1 : -1);
        const dur = 600;
        const step = () => {
          const t = Math.min(1, (performance.now() - t0) / dur);
          const e = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(start + (target - start) * e));
          if (t < 1) requestAnimationFrame(step);
          else schedule();
        };
        requestAnimationFrame(step);
      }, delay);
    };
    schedule();
    return () => clearTimeout(id);
  }, [autoTick, display]);

  return <span className={className} style={style}>{format(display)}</span>;
}

// ─── MAGNETIC BUTTON ─────────────────────────────────────────────
// Slight pull toward cursor inside a 40px halo around the button. Use
// for primary CTAs.
function MagneticBtn({ children, className = 'btn primary', strength = 0.32, radius = 80, style, onClick, ...rest }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy);
      const ax = r.width / 2 + radius;
      const ay = r.height / 2 + radius;
      if (Math.abs(dx) < ax && Math.abs(dy) < ay) {
        tx = dx * strength;
        ty = dy * strength;
      } else {
        tx = 0; ty = 0;
      }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const loop = () => {
      raf = 0;
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      el.style.transform = `translate(${cx.toFixed(2)}px, ${cy.toFixed(2)}px)`;
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); };
    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [strength, radius]);
  return (
    <button ref={ref} className={className} onClick={onClick} style={{ willChange: 'transform', ...style }} {...rest}>
      {children}
    </button>
  );
}

// ─── AUTO ACTIVITY FEED ──────────────────────────────────────────
// Replaces ActivityTicker — periodically prepends a new live event with
// a slide-down animation. Self-contained.
const FEED_TEMPLATES = [
  { text: (n, g) => `${n} → ${g} 입장`, kind: 'join' },
  { text: (n, g) => `${g} 신규 방 // ${n}`, kind: 'new' },
  { text: (_, g) => `${g} 5스택 // 풀방`, kind: 'full' },
  { text: (_, g) => `${g} 모집 마감 임박`, kind: 'soon' },
  { text: (_, g) => `${g} 방 종료됨`, kind: 'close' },
];
const FEED_NAMES = ['레오','히든','미아','준코','오월','히가','준석','류','하늘','별','곰','엘','제이','폴','타이','매','도타','준','한','지','우','린','진','포에','루','케이','엠','엔'];
const FEED_GAMES = ['VAL','LOL','CS2','OW2','APEX','PAL','DBD','FALL','DOTA','TFT','R6','POE'];

function genEvent() {
  const tmpl = FEED_TEMPLATES[Math.floor(Math.random() * FEED_TEMPLATES.length)];
  const name = FEED_NAMES[Math.floor(Math.random() * FEED_NAMES.length)];
  const game = FEED_GAMES[Math.floor(Math.random() * FEED_GAMES.length)];
  return {
    id: Math.random().toString(36).slice(2, 9),
    t: '방금',
    text: tmpl.text(name, game),
    kind: tmpl.kind,
    when: Date.now(),
  };
}

function AutoFeed({ max = 8, intervalMin = 2500, intervalMax = 5200, paused = false }) {
  const [events, setEvents] = React.useState(() => {
    const seed = [
      { id: 's1', text: '히든 → 발로 듀오 입장',     kind: 'join',  when: Date.now() - 5000 },
      { id: 's2', text: 'CS2 5스택 // 풀방',           kind: 'full',  when: Date.now() - 34000 },
      { id: 's3', text: '롤 칼바람 // 8분 남음',      kind: 'soon',  when: Date.now() - 42000 },
      { id: 's4', text: '오버워치 경쟁 신규',          kind: 'new',   when: Date.now() - 62000 },
      { id: 's5', text: '데바데 한판 // 마감',         kind: 'close', when: Date.now() - 78000 },
      { id: 's6', text: 'TFT 더블업 신규',             kind: 'new',   when: Date.now() - 124000 },
    ];
    return seed;
  });
  const cols = { join: 'var(--success)', full: 'var(--ink-3)', soon: 'var(--danger)', new: 'var(--accent)', close: 'var(--ink-4)' };

  React.useEffect(() => {
    if (paused) return;
    let id;
    const tick = () => {
      setEvents(prev => [genEvent(), ...prev].slice(0, max));
      id = setTimeout(tick, intervalMin + Math.random() * (intervalMax - intervalMin));
    };
    id = setTimeout(tick, intervalMin + Math.random() * (intervalMax - intervalMin));
    return () => clearTimeout(id);
  }, [paused, intervalMin, intervalMax, max]);

  // Re-render relative times every 5s
  const [, force] = React.useState(0);
  React.useEffect(() => {
    if (paused) return;
    const id = setInterval(() => force(x => x + 1), 5000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div className="surface" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span className="pulse"/>
        <span className="caps mono" style={{ fontSize: 10, letterSpacing: '0.16em' }}>LIVE FEED</span>
        <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)' }}>지난 5분</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontFamily: 'JetBrains Mono, monospace', fontSize: 11, position: 'relative' }}>
        {events.map((e, i) => (
          <div key={e.id} className="feed-row"
            style={{ display: 'flex', gap: 8, color: 'var(--ink-2)', opacity: 1 - i * 0.08 }}>
            <span style={{ color: 'var(--ink-3)', width: 36, flexShrink: 0 }}>{relTime(e.when)}</span>
            <span style={{ width: 6, height: 6, marginTop: 4, borderRadius: 0, background: cols[e.kind], flexShrink: 0 }}/>
            <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function relTime(t) {
  const s = Math.floor((Date.now() - t) / 1000);
  if (s < 5) return '방금';
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}:${String(s % 60).padStart(2, '0')}`;
  return `${Math.floor(m / 60)}h`;
}

// ─── FLOATING FEED ───────────────────────────────────────────────
// Always-visible floating widget version of AutoFeed. Collapsible.
function FloatingFeed() {
  const [open, setOpen] = React.useState(true);
  return (
    <div style={{
      position: 'fixed', right: 16, bottom: 16, zIndex: 30,
      width: open ? 268 : 124,
      transition: 'width 0.22s cubic-bezier(.2,.7,.3,1)',
      filter: 'drop-shadow(0 12px 28px color-mix(in srgb, var(--ink) 22%, transparent))',
    }}>
      <div style={{
        background: 'color-mix(in srgb, var(--paper) 88%, transparent)',
        backdropFilter: 'blur(14px) saturate(140%)',
        WebkitBackdropFilter: 'blur(14px) saturate(140%)',
        border: '1px solid var(--line-2)',
        overflow: 'hidden',
      }}>
        {open ? (
          <FloatingFeedOpen onClose={() => setOpen(false)} />
        ) : (
          <button onClick={() => setOpen(true)}
            style={{
              appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer',
              padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8, width: '100%',
              fontFamily: 'inherit', color: 'var(--ink)',
            }}>
            <span className="pulse"/>
            <span className="caps mono" style={{ fontSize: 10, letterSpacing: '0.14em' }}>LIVE FEED</span>
            <span style={{ marginLeft: 'auto', color: 'var(--ink-3)', fontSize: 12 }}>▲</span>
          </button>
        )}
      </div>
    </div>
  );
}

function FloatingFeedOpen({ onClose }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px',
        borderBottom: '1px solid var(--line-3)' }}>
        <span className="pulse"/>
        <span className="caps mono" style={{ fontSize: 10, letterSpacing: '0.14em' }}>LIVE FEED</span>
        <span className="mono" style={{ marginLeft: 'auto', fontSize: 9, color: 'var(--ink-3)' }}>지난 5분</span>
        <button onClick={onClose} style={{
          appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer',
          color: 'var(--ink-3)', fontSize: 12, padding: 0, width: 18, height: 18,
        }}>▼</button>
      </div>
      <div style={{ padding: '8px 12px 10px' }}>
        <AutoFeedInner max={5} intervalMin={2800} intervalMax={5800} />
      </div>
    </div>
  );
}

// AutoFeed without its own card chrome — used inside FloatingFeed
function AutoFeedInner({ max = 6, intervalMin = 2800, intervalMax = 5800, paused = false }) {
  const [events, setEvents] = React.useState(() => ([
    { id: 's1', text: '히든 → 발로 듀오 입장',  kind: 'join',  when: Date.now() - 5000 },
    { id: 's2', text: 'CS2 5스택 // 풀방',        kind: 'full',  when: Date.now() - 34000 },
    { id: 's3', text: '롤 칼바람 // 8분 남음',   kind: 'soon',  when: Date.now() - 42000 },
    { id: 's4', text: '오버워치 경쟁 신규',       kind: 'new',   when: Date.now() - 62000 },
    { id: 's5', text: '데바데 한판 // 마감',      kind: 'close', when: Date.now() - 78000 },
  ]));
  const cols = { join: 'var(--success)', full: 'var(--ink-3)', soon: 'var(--danger)', new: 'var(--accent)', close: 'var(--ink-4)' };
  React.useEffect(() => {
    if (paused) return;
    let id;
    const tick = () => {
      setEvents(prev => [genEvent(), ...prev].slice(0, max));
      id = setTimeout(tick, intervalMin + Math.random() * (intervalMax - intervalMin));
    };
    id = setTimeout(tick, intervalMin + Math.random() * (intervalMax - intervalMin));
    return () => clearTimeout(id);
  }, [paused, intervalMin, intervalMax, max]);
  const [, force] = React.useState(0);
  React.useEffect(() => {
    if (paused) return;
    const id = setInterval(() => force(x => x + 1), 5000);
    return () => clearInterval(id);
  }, [paused]);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontFamily: 'JetBrains Mono, monospace', fontSize: 11 }}>
      {events.map((e, i) => (
        <div key={e.id} className="feed-row"
          style={{ display: 'flex', gap: 8, color: 'var(--ink-2)', opacity: 1 - i * 0.1 }}>
          <span style={{ color: 'var(--ink-3)', width: 36, flexShrink: 0 }}>{relTime(e.when)}</span>
          <span style={{ width: 6, height: 6, marginTop: 4, borderRadius: 0, background: cols[e.kind], flexShrink: 0 }}/>
          <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.text}</span>
        </div>
      ))}
    </div>
  );
}

// ─── ANIMATIONS CSS (one-time inject) ────────────────────────────
if (typeof document !== 'undefined' && !document.getElementById('__gns-interactions')) {
  const s = document.createElement('style');
  s.id = '__gns-interactions';
  s.textContent = `
    @keyframes feedIn {
      from { opacity: 0; transform: translateY(-6px); }
      to   { opacity: 1; transform: none; }
    }
    .feed-row:first-child {
      animation: feedIn 0.32s cubic-bezier(.2,.7,.3,1);
    }
    @keyframes shimmerSweep {
      0%   { background-position: -150% 0; }
      100% { background-position:  250% 0; }
    }
    .shimmer-text {
      background: linear-gradient(90deg,
        currentColor 0%, currentColor 40%,
        color-mix(in srgb, currentColor 50%, transparent) 50%,
        currentColor 60%, currentColor 100%);
      background-size: 250% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      animation: shimmerSweep 3.5s linear infinite;
    }
    @keyframes ringPulse {
      0%, 100% { box-shadow: 0 0 0 0   var(--ring-color, var(--accent)); }
      50%      { box-shadow: 0 0 0 6px transparent; }
    }
  `;
  document.head.appendChild(s);
}

Object.assign(window, { TiltCard, CounterFlip, MagneticBtn, AutoFeed, FloatingFeed });
