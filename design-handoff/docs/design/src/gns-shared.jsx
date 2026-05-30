// Sample data + shared components for GNS hi-fi.

const GAMES = {
  VAL:  { name: 'VALORANT',         short: 'VAL',  pub: 'Riot Games',        hue: 350 },
  LOL:  { name: 'League of Legends',short: 'LOL',  pub: 'Riot Games',        hue: 210 },
  CS2:  { name: 'Counter-Strike 2', short: 'CS2',  pub: 'Valve',             hue: 30  },
  OW2:  { name: 'Overwatch 2',      short: 'OW2',  pub: 'Blizzard',          hue: 18  },
  APEX: { name: 'Apex Legends',     short: 'APEX', pub: 'EA',                hue: 12  },
  PAL:  { name: 'Palworld',         short: 'PAL',  pub: 'Pocketpair',        hue: 130 },
  DBD:  { name: 'Dead by Daylight', short: 'DBD',  pub: 'Behaviour',         hue: 280 },
  FALL: { name: 'Fall Guys',        short: 'FALL', pub: 'Mediatonic',        hue: 320 },
  DOTA: { name: 'Dota 2',           short: 'DOTA', pub: 'Valve',             hue: 200 },
  TFT:  { name: 'Teamfight Tactics',short: 'TFT',  pub: 'Riot Games',        hue: 230 },
  R6:   { name: 'Rainbow Six Siege',short: 'R6',   pub: 'Ubisoft',           hue: 50  },
  POE:  { name: 'Path of Exile',    short: 'POE',  pub: 'GGG',               hue: 340 },
};

// Steam-wide catalog for the search (158K+ in reality; we mock ~30 for demo).
// Games not in GAMES still searchable — selecting one filters cards to "none" but proves the flow.
const GAME_CATALOG = [
  ...Object.entries(GAMES).map(([k, v]) => ({ code: k, name: v.name, pub: v.pub, active: true })),
  { code: 'PUBG',  name: 'PUBG: BATTLEGROUNDS',         pub: 'KRAFTON' },
  { code: 'MC',    name: 'Minecraft',                   pub: 'Mojang' },
  { code: 'GTA5',  name: 'Grand Theft Auto V',          pub: 'Rockstar' },
  { code: 'RUST',  name: 'Rust',                        pub: 'Facepunch' },
  { code: 'ARK',   name: 'ARK: Survival Evolved',       pub: 'Studio Wildcard' },
  { code: 'DST',   name: "Don't Starve Together",        pub: 'Klei' },
  { code: 'HELL',  name: 'Helldivers 2',                pub: 'Sony' },
  { code: 'DRG',   name: 'Deep Rock Galactic',          pub: 'Coffee Stain' },
  { code: 'WC3',   name: 'Warcraft III: Reforged',      pub: 'Blizzard' },
  { code: 'SC2',   name: 'StarCraft II',                pub: 'Blizzard' },
  { code: 'MHW',   name: 'Monster Hunter: World',       pub: 'Capcom' },
  { code: 'MHR',   name: 'Monster Hunter Rise',         pub: 'Capcom' },
  { code: 'WAR',   name: 'Warframe',                    pub: 'Digital Extremes' },
  { code: 'DRP',   name: 'Drop Polygon',                pub: 'Indie' },
  { code: 'ENL',   name: 'Enlisted',                    pub: 'Gaijin' },
  { code: 'NW',    name: 'New World: Aeternum',         pub: 'Amazon' },
  { code: 'LOST',  name: 'Lost Ark',                    pub: 'Smilegate' },
  { code: 'FFXIV', name: 'Final Fantasy XIV',           pub: 'Square Enix' },
  { code: 'WOW',   name: 'World of Warcraft',           pub: 'Blizzard' },
  { code: 'BD3',   name: "Baldur's Gate 3",             pub: 'Larian' },
  { code: 'EFT',   name: 'Escape from Tarkov',          pub: 'Battlestate' },
  { code: 'STH',   name: 'Stumble Guys',                pub: 'Kitka Games' },
];
function searchGames(q) {
  const s = q.trim().toLowerCase();
  if (!s) return GAME_CATALOG.filter(g => g.active).slice(0, 12);
  return GAME_CATALOG.filter(g =>
    g.name.toLowerCase().includes(s) || g.code.toLowerCase().includes(s) || g.pub.toLowerCase().includes(s)
  ).slice(0, 16);
}

const ROOMS = [
  { id: 'r01', title: '발로 듀오 구해요 플5 이상', game: 'VAL',  members: ['레오','히든'],            max: 2,  recruitLeft: 47, lifeLeft: 23*60+5,  vis: 'public',  hot: true,  desc: '플래티넘+ 다이아 환영. 디스코드 음성 필수. 친절하게 부탁드려요.' },
  { id: 'r02', title: '롤 칼바람 빨피 ㄱㄱ',         game: 'LOL',  members: ['오월','히가','미아','준코'], max: 5, recruitLeft: 8,  lifeLeft: 22*60+44, vis: 'public',  soon: true, desc: '아이언~챌린저 다 환영. 챔 픽 자유.' },
  { id: 'r03', title: 'CS2 5스택 글로벌',           game: 'CS2',  members: ['K','M','N','P','Q'],        max: 5,  recruitLeft: 22, lifeLeft: 21*60+12, vis: 'public',  full: true, desc: 'LEM 이상. 미라지/인페르노 위주.' },
  { id: 'r04', title: '오버워치 경쟁 마스터+',       game: 'OW2',  members: ['J','준석','류'],            max: 5,  recruitLeft: 33, lifeLeft: 19*60+18, vis: 'public', desc: '딜러 1명 구함. 음성 필수.' },
  { id: 'r05', title: '팰월드 같이 거점 만들어요',   game: 'PAL',  members: ['하늘','별'],                max: 4,  recruitLeft: 51, lifeLeft: 17*60+33, vis: 'public', desc: '뉴비 OK. 채광/건축 공유.' },
  { id: 'r06', title: '데바데 한판?',                game: 'DBD',  members: ['곰'],                       max: 4,  recruitLeft: 58, lifeLeft: 23*60+50, vis: 'public', desc: '생존자 자리. 무서운거 잘하시는 분.' },
  { id: 'r07', title: '에이펙스 트리오 다이아',      game: 'APEX', members: ['엘','제이'],                 max: 3,  recruitLeft: 41, lifeLeft: 15*60+22, vis: 'public', desc: '랜덤 듀오 NO. 같이 컨디션 좋을 때.' },
  { id: 'r08', title: '폴가이즈 캐주얼한판',          game: 'FALL', members: ['폴'],                       max: 4,  recruitLeft: 55, lifeLeft: 20*60+8,  vis: 'public', desc: '술 한잔 하면서 ㅇㅈ.' },
  { id: 'r09', title: 'TFT 더블업 같이해요',         game: 'TFT',  members: ['타이','매'],                max: 2,  recruitLeft: 18, lifeLeft: 13*60+44, vis: 'public', soon: true, desc: '의식의흐름 컴포 좋아하면 환영.' },
  { id: 'r10', title: '도타 통합 ㄱㄱ',              game: 'DOTA', members: ['도타','준','한','지','우'],   max: 5,  recruitLeft: 38, lifeLeft: 18*60+11, vis: 'public', desc: '랭크 안가리고 즐겁게.' },
  { id: 'r11', title: 'R6 5인 랭크',                 game: 'R6',   members: ['린','우','진'],              max: 5,  recruitLeft: 27, lifeLeft: 16*60+40, vis: 'public', desc: '에메랄드+ 콜링 가능자.' },
  { id: 'r12', title: 'POE 친목 파티',                game: 'POE',  members: ['포에','루'],                max: 6,  recruitLeft: 44, lifeLeft: 14*60+30, vis: 'public', desc: '리그 시즌 같이.' },
];

const ME = { name: '나', steamId: '76561198xxxxxxxxx', steamPublic: true, joinedAt: '2026-05-12', bio: '발로 플5 / 디코 OK / 친절' };

// ─── Components ──────────────────────────────────────────────────

function Avatar({ name, size = 32, host = false, empty = false, style = {} }) {
  if (empty) {
    return <div className="avt empty" style={{ width: size, height: size, fontSize: size * 0.5, ...style }}>+</div>;
  }
  const display = name ? name[0] : '?';
  return (
    <div className="avt" style={{ width: size, height: size, fontSize: size * 0.4, ...style }}>
      {host && <span className="crown">♛</span>}
      {display}
    </div>
  );
}

// Game cover placeholder — uses game hue for tinted hatch background
function GameCover({ game, w = '100%', h = 100, style = {} }) {
  const g = GAMES[game] || { short: '?', hue: 200, name: game };
  const grad = `linear-gradient(135deg, hsl(${g.hue},45%,35%) 0%, hsl(${g.hue},25%,18%) 100%)`;
  return (
    <div style={{
      width: w, height: h, background: grad,
      position: 'relative', overflow: 'hidden', flexShrink: 0,
      ...style,
    }}>
      {/* hatch */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.18,
        backgroundImage: `repeating-linear-gradient(45deg, rgba(255,255,255,0.3) 0 1px, transparent 1px 6px)` }}/>
      {/* scanlines */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.25,
        backgroundImage: `repeating-linear-gradient(0deg, rgba(0,0,0,0.4) 0 1px, transparent 1px 3px)` }}/>
      {/* short code */}
      <div style={{ position: 'absolute', left: 8, bottom: 6, color: 'rgba(255,255,255,0.9)',
        fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: '0.18em', fontWeight: 600 }}>
        {g.short}
      </div>
      {/* corner mark */}
      <div style={{ position: 'absolute', right: 6, top: 6, width: 16, height: 16,
        borderTop: '1.5px solid rgba(255,255,255,0.7)', borderRight: '1.5px solid rgba(255,255,255,0.7)' }}/>
    </div>
  );
}

// Tiny "stack" of member avatars
function MemberStack({ names = [], max, size = 22 }) {
  const shown = names.slice(0, 4);
  const more = names.length - shown.length;
  return (
    <div style={{ display: 'flex' }}>
      {shown.map((n, i) => (
        <div key={i} style={{ marginLeft: i ? -8 : 0, border: '2px solid var(--paper)' , borderRadius: '50%' }}>
          <Avatar name={n} size={size} host={i === 0} />
        </div>
      ))}
      {more > 0 && (
        <div style={{ marginLeft: -8, width: size, height: size, borderRadius: '50%', border: '2px solid var(--paper)',
          background: 'var(--ink)', color: 'var(--paper)', display: 'grid', placeItems: 'center',
          fontFamily: 'JetBrains Mono, monospace', fontSize: size * 0.36, fontWeight: 600 }}>+{more}</div>
      )}
      {Array.from({ length: Math.max(0, max - names.length) }).slice(0, 4 - shown.length).map((_, i) => (
        <div key={'e' + i} style={{ marginLeft: -8, border: '2px solid var(--paper)', borderRadius: '50%' }}>
          <Avatar empty size={size} />
        </div>
      ))}
    </div>
  );
}

// HUD-style ticker block for countdown
function Countdown({ mins, danger, size = 'md', label = 'EXPIRES' }) {
  const m = Math.floor(mins);
  const seconds = Math.floor((mins - m) * 60);
  const sz = size === 'lg' ? 32 : size === 'sm' ? 14 : 22;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
      <span className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.16em' }}>{label}</span>
      <span className="mono tnum" style={{ fontSize: sz, fontWeight: 600, color: danger ? 'var(--danger)' : 'var(--ink)', lineHeight: 1 }}>
        {String(m).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    </div>
  );
}

// Format minutes → "Hh Mm" or "Mm" for human display
function fmtMinsLong(mins) {
  if (mins <= 0) return '0m';
  const h = Math.floor(mins / 60);
  const m = Math.floor(mins % 60);
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}
// Format minutes → "HH:MM:SS" countdown
function fmtMinsClock(mins) {
  const total = Math.max(0, Math.floor(mins * 60));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

// Ribbon-style status tag
function StatusTag({ kind, children }) {
  const colors = {
    hot:   { bg: 'var(--warn)',    fg: '#1a1208' },
    soon:  { bg: 'var(--danger)',  fg: '#fff' },
    full:  { bg: 'var(--ink)',     fg: 'var(--paper)' },
    new:   { bg: 'var(--accent)',  fg: 'var(--accent-on)' },
    live:  { bg: 'transparent',    fg: 'var(--success)', border: '1px solid var(--success)' },
    priv:  { bg: 'transparent',    fg: 'var(--ink-2)',   border: '1px solid var(--line-2)' },
  };
  const c = colors[kind] || colors.live;
  return (
    <span className="caps mono" style={{
      display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 6px',
      background: c.bg, color: c.fg, border: c.border || 'none',
      fontSize: 9, letterSpacing: '0.14em', lineHeight: 1,
    }}>{children}</span>
  );
}

// Decorative section index with numbering, like "00 / LIVE"
function SectionTitle({ ix = '00', title, meta, action }) {
  return (
    <div className="sec-h">
      <span className="ix">{ix} //</span>
      <h2>{title}</h2>
      {meta && <span className="meta">{meta}</span>}
      {action && <div style={{ marginLeft: meta ? 12 : 'auto' }}>{action}</div>}
    </div>
  );
}

// Toast notification system (simple)
function useToasts() {
  const [toasts, setToasts] = React.useState([]);
  const push = React.useCallback((text, kind = 'info') => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, text, kind }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2600);
  }, []);
  const view = (
    <div style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 999,
      display: 'flex', flexDirection: 'column', gap: 8, pointerEvents: 'none' }}>
      {toasts.map(t => (
        <div key={t.id} className="anim-up surface-hi" style={{
          padding: '10px 16px', border: '1px solid var(--line)',
          fontFamily: 'JetBrains Mono, monospace', fontSize: 12,
          color: t.kind === 'error' ? 'var(--danger)' : 'var(--ink)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <span className={`pulse ${t.kind === 'error' ? 'danger' : 'accent'}`}/>
          {t.text}
        </div>
      ))}
    </div>
  );
  return [push, view];
}

Object.assign(window, { GAMES, GAME_CATALOG, searchGames, ROOMS, ME, Avatar, GameCover, MemberStack, Countdown, fmtMinsLong, fmtMinsClock, StatusTag, SectionTitle, useToasts });
