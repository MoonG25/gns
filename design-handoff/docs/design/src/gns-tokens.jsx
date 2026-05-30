// Design tokens for GNS hi-fi prototype. Gamerly · grid-strong · subtle texture.

const ACCENTS = {
  // light theme accent / dark theme accent / ink-on-accent
  green:  { l: '#1e9268', d: '#22d3a8', on: '#0a1f17' },
  violet: { l: '#6240c8', d: '#a48aff', on: '#16102d' },
  amber:  { l: '#c87a1e', d: '#f0b551', on: '#2a1c08' },
  red:    { l: '#c4452e', d: '#ff6b53', on: '#2a0e07' },
};

const THEMES = {
  light: {
    bg: '#f4f4f5',
    paper: '#fafafa',
    paperHi: '#ffffff',
    paper2: '#e4e4e7',
    line: '#18181b',
    line2: 'rgba(24,24,27,0.10)',
    line3: 'rgba(24,24,27,0.05)',
    ink: '#09090b',
    ink2: '#3f3f46',
    ink3: '#71717a',
    ink4: '#a1a1aa',
    inkSoft: '#d4d4d8',
    danger: '#ef4444',
    warn: '#f59e0b',
    success: '#10b981',
    noise: 0.018,
    overlay: 'rgba(9,9,11,0.45)',
  },
  dark: {
    bg: '#09090b',
    paper: '#131316',
    paperHi: '#1c1c20',
    paper2: '#26262c',
    line: '#3f3f46',
    line2: 'rgba(250,250,250,0.10)',
    line3: 'rgba(250,250,250,0.05)',
    ink: '#fafafa',
    ink2: '#d4d4d8',
    ink3: '#a1a1aa',
    ink4: '#71717a',
    inkSoft: '#27272a',
    danger: '#ff5252',
    warn: '#fbbf24',
    success: '#22d3a8',
    noise: 0.035,
    overlay: 'rgba(0,0,0,0.7)',
  },
};

function applyTheme(themeName, accentName) {
  const t = THEMES[themeName] || THEMES.light;
  const a = ACCENTS[accentName] || ACCENTS.green;
  const accent = themeName === 'dark' ? a.d : a.l;
  const css = `
    --bg: ${t.bg};
    --paper: ${t.paper};
    --paper-hi: ${t.paperHi};
    --paper-2: ${t.paper2};
    --line: ${t.line};
    --line-2: ${t.line2};
    --line-3: ${t.line3};
    --ink: ${t.ink};
    --ink-2: ${t.ink2};
    --ink-3: ${t.ink3};
    --ink-4: ${t.ink4};
    --ink-soft: ${t.inkSoft};
    --danger: ${t.danger};
    --warn: ${t.warn};
    --success: ${t.success};
    --accent: ${accent};
    --accent-on: ${a.on};
    --overlay: ${t.overlay};
    --noise-opacity: ${t.noise};
    --shadow-card-hover: 0 8px 24px color-mix(in srgb, ${t.ink} 10%, transparent);
    --shadow-popover: 0 12px 40px color-mix(in srgb, ${t.ink} 15%, transparent);
    --shadow-modal: 0 24px 64px color-mix(in srgb, ${t.ink} 28%, transparent);
    --focus-ring: 0 0 0 2px ${t.bg}, 0 0 0 4px ${accent};
  `;
  const root = document.documentElement;
  // Apply as cssText on a style block so HMR-like updates work
  let styleEl = document.getElementById('__gns-vars');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = '__gns-vars';
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = `:root{ ${css} }`;
  root.setAttribute('data-theme', themeName);
  root.setAttribute('data-accent', accentName);
}

// One-time global stylesheet
if (typeof document !== 'undefined' && !document.getElementById('__gns-globals')) {
  const s = document.createElement('style');
  s.id = '__gns-globals';
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Pretendard:wght@400;500;600;700&display=swap');
    @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');

    *,*::before,*::after{box-sizing:border-box}
    html,body{margin:0;padding:0;background:var(--bg);color:var(--ink);
      font-family:'Pretendard','Space Grotesk',-apple-system,'Noto Sans KR',sans-serif;
      -webkit-font-smoothing:antialiased;
      font-feature-settings:'ss01','cv11';
      word-break:keep-all;
      overscroll-behavior:none}
    body{min-height:100vh;background-image:
      radial-gradient(at 0% 0%, color-mix(in srgb, var(--accent) 5%, transparent), transparent 50%),
      radial-gradient(at 100% 100%, color-mix(in srgb, var(--accent) 3%, transparent), transparent 50%);
    }
    /* Subtle noise overlay for entire app */
    body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:1;
      background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
      opacity:var(--noise-opacity,0.025);mix-blend-mode:multiply}
    [data-theme="dark"] body::before{mix-blend-mode:screen}

    .mono{font-family:'JetBrains Mono',ui-monospace,monospace;font-feature-settings:'ss03','zero','cv02'}
    .display{font-family:'Space Grotesk','Pretendard',sans-serif;letter-spacing:-0.01em}
    .tnum{font-variant-numeric:tabular-nums}
    .caps{text-transform:uppercase;letter-spacing:0.12em;font-weight:600}
    .ink2{color:var(--ink-2)}
    .ink3{color:var(--ink-3)}
    .ink4{color:var(--ink-4)}

    /* Notched/chamfered card */
    .notch{
      --n: 10px;
      clip-path: polygon(
        0 var(--n), var(--n) 0,
        100% 0, 100% calc(100% - var(--n)),
        calc(100% - var(--n)) 100%, 0 100%
      );
    }
    .notch-sm{ --n: 6px; }

    /* Card surfaces */
    .surface{background:var(--paper);border:1px solid var(--line-2)}
    .surface-hi{background:var(--paper-hi);border:1px solid var(--line-2)}
    .surface-2{background:var(--paper-2)}

    /* Scanline texture for hero areas */
    .scanlines{background-image:repeating-linear-gradient(0deg, var(--line-3) 0 1px, transparent 1px 4px)}

    /* Live pulse dot */
    @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.86)}}
    .pulse{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--success);
      box-shadow:0 0 0 0 currentColor;animation:pulse 1.8s ease-in-out infinite}
    .pulse.danger{background:var(--danger)}
    .pulse.warn{background:var(--warn)}
    .pulse.accent{background:var(--accent)}

    /* Buttons */
    .btn{appearance:none;cursor:pointer;border:1px solid var(--line);background:var(--paper);color:var(--ink);
      padding:9px 14px;font:600 12px/1 'Pretendard','Space Grotesk',sans-serif;letter-spacing:0.04em;
      text-transform:uppercase;display:inline-flex;align-items:center;gap:8px;white-space:nowrap;
      transition:transform .08s,background .15s,color .15s,border-color .15s;
      --n:6px;clip-path: polygon(0 var(--n), var(--n) 0, 100% 0, 100% calc(100% - var(--n)), calc(100% - var(--n)) 100%, 0 100%)}
    .btn:hover{background:var(--ink);color:var(--paper);border-color:var(--ink)}
    .btn:active{transform:translateY(1px)}
    .btn.primary{background:var(--accent);color:var(--accent-on);border-color:var(--accent)}
    .btn.primary:hover{filter:brightness(0.92)}
    .btn.ghost{background:transparent;border-color:var(--line-2);color:var(--ink-2);text-transform:none;letter-spacing:0}
    .btn.ghost:hover{border-color:var(--line);color:var(--ink);background:var(--paper-hi)}
    .btn.danger{color:var(--danger);border-color:var(--danger)}
    .btn.danger:hover{background:var(--danger);color:#fff}
    .btn.lg{padding:12px 20px;font-size:13px}
    .btn.sm{padding:6px 10px;font-size:11px}
    .btn.icon{padding:8px;width:34px;height:34px;justify-content:center}

    /* Chip / tag */
    .chip{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;
      border:1px solid var(--line-2);background:var(--paper-hi);color:var(--ink-2);
      font:500 11px/1 'JetBrains Mono',monospace;letter-spacing:0.04em;
      border-radius:2px;cursor:pointer;transition:border-color .15s,color .15s,background .15s}
    .chip:hover{border-color:var(--line);color:var(--ink)}
    .chip.on{background:var(--ink);color:var(--paper);border-color:var(--ink)}
    .chip.accent{background:var(--accent);color:var(--accent-on);border-color:var(--accent)}
    .chip.danger{background:var(--danger);color:#fff;border-color:var(--danger)}

    /* Input */
    .input{appearance:none;border:1px solid var(--line-2);background:var(--paper-hi);color:var(--ink);
      padding:10px 12px;font:400 13px/1.2 'Pretendard',sans-serif;width:100%;outline:none;border-radius:2px}
    .input:focus{border-color:var(--ink)}
    .input::placeholder{color:var(--ink-3)}

    /* Section header */
    .sec-h{display:flex;align-items:baseline;gap:10px;padding-bottom:10px;border-bottom:1px solid var(--line-2);margin-bottom:14px}
    .sec-h .ix{font:600 11px/1 'JetBrains Mono',monospace;color:var(--ink-3);letter-spacing:0.06em}
    .sec-h h2{margin:0;font:600 13px/1 'Pretendard',sans-serif;letter-spacing:0.08em;text-transform:uppercase}
    .sec-h .meta{margin-left:auto;font:500 11px/1 'JetBrains Mono',monospace;color:var(--ink-3)}

    /* Divider with text */
    .div-l{display:flex;align-items:center;gap:10px;color:var(--ink-3);font:500 10px/1 'JetBrains Mono',monospace;letter-spacing:0.1em;text-transform:uppercase}
    .div-l::before,.div-l::after{content:"";flex:1;height:1px;background:var(--line-2)}

    /* Toggle */
    .toggle{position:relative;width:32px;height:18px;border:1px solid var(--line);background:var(--paper-hi);cursor:pointer;border-radius:0}
    .toggle::after{content:"";position:absolute;top:1px;left:1px;width:14px;height:14px;background:var(--ink);transition:left .15s}
    .toggle.on{background:var(--accent);border-color:var(--accent)}
    .toggle.on::after{left:15px;background:var(--accent-on)}

    /* Avatar */
    .avt{display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--line);
      background:var(--paper-2);color:var(--ink);font-weight:600;border-radius:50%;
      font-family:'JetBrains Mono',monospace;letter-spacing:0;flex-shrink:0;position:relative}
    .avt.empty{border-style:dashed;border-color:var(--ink-4);background:transparent;color:var(--ink-4)}
    .avt .crown{position:absolute;top:-7px;left:-2px;font-size:11px;line-height:1}

    /* Animations */
    @keyframes slideUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes slideRight{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}
    .anim-up{animation:slideUp .25s ease-out}
    .anim-in{animation:fadeIn .2s ease-out}

    /* Scrollbar */
    ::-webkit-scrollbar{width:8px;height:8px}
    ::-webkit-scrollbar-track{background:transparent}
    ::-webkit-scrollbar-thumb{background:var(--ink-4);border-radius:0}
    ::-webkit-scrollbar-thumb:hover{background:var(--ink-3)}

    /* Density adjustments */
    [data-density="compact"] .card-room{padding:10px;gap:6px}
    [data-density="compact"] .card-room .thumb{height:84px}
    [data-density="compact"] .card-room .title{font-size:13px}
    [data-density="comfortable"] .card-room{padding:18px;gap:14px}

    /* Selection */
    ::selection{background:var(--accent);color:var(--accent-on)}

    /* Focus ring — keyboard only */
    *:focus{outline:none}
    *:focus-visible{outline:none;box-shadow:var(--focus-ring);border-radius:1px}
    .btn:focus-visible,.chip:focus-visible,.toggle:focus-visible,.input:focus-visible{box-shadow:var(--focus-ring)}
    .input:focus-visible{border-color:var(--ink)}

    /* Skip link */
    .skip{position:absolute;left:-9999px;top:8px;padding:8px 12px;background:var(--ink);color:var(--paper);
      font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;z-index:9999}
    .skip:focus{left:8px}

    /* Reduced motion */
    @media (prefers-reduced-motion: reduce){
      *,*::before,*::after{animation-duration:.01ms !important;animation-iteration-count:1 !important;
        transition-duration:.01ms !important;scroll-behavior:auto !important}
      .pulse{animation:none;opacity:1}
    }
  `;
  document.head.appendChild(s);
}

Object.assign(window, { ACCENTS, THEMES, applyTheme });
