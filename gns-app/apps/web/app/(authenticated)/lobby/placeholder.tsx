'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { AppSession, LobbyExperience } from '@gns/types';
import { Sheet } from '@gns/ui';
import { useEffect, useMemo, useState, type ReactNode } from 'react';

type LobbyPlaceholderProps = {
  experience: LobbyExperience;
  session: AppSession;
};

type GameMeta = {
  hue: number;
  name: string;
  pub: string;
  short: string;
};

type LobbyRoom = {
  desc: string;
  game: keyof typeof GAMES;
  id: string;
  lifeLeft: number;
  max: number;
  members: string[];
  recruitLeft: number;
  title: string;
};

type LobbyFilter = {
  available: boolean;
  game: 'ALL' | keyof typeof GAMES;
  sort: 'new' | 'soon';
};

type CreateRoomPayload = {
  desc: string;
  game: keyof typeof GAMES;
  max: number;
  title: string;
  visibility: 'private' | 'public';
};

type FeedKind = 'close' | 'full' | 'join' | 'new' | 'soon';

type FeedEvent = {
  id: string;
  kind: FeedKind;
  text: string;
  when: number;
};

const GAMES = {
  APEX: { hue: 12, name: 'Apex Legends', pub: 'EA', short: 'APEX' },
  CS2: { hue: 30, name: 'Counter-Strike 2', pub: 'Valve', short: 'CS2' },
  DBD: { hue: 280, name: 'Dead by Daylight', pub: 'Behaviour', short: 'DBD' },
  DOTA: { hue: 200, name: 'Dota 2', pub: 'Valve', short: 'DOTA' },
  FALL: { hue: 320, name: 'Fall Guys', pub: 'Mediatonic', short: 'FALL' },
  LOL: { hue: 210, name: 'League of Legends', pub: 'Riot Games', short: 'LOL' },
  OW2: { hue: 18, name: 'Overwatch 2', pub: 'Blizzard', short: 'OW2' },
  PAL: { hue: 130, name: 'Palworld', pub: 'Pocketpair', short: 'PAL' },
  POE: { hue: 340, name: 'Path of Exile', pub: 'GGG', short: 'POE' },
  R6: { hue: 50, name: 'Rainbow Six Siege', pub: 'Ubisoft', short: 'R6' },
  TFT: { hue: 230, name: 'Teamfight Tactics', pub: 'Riot Games', short: 'TFT' },
  VAL: { hue: 350, name: 'VALORANT', pub: 'Riot Games', short: 'VAL' },
} satisfies Record<string, GameMeta>;

const GAME_CATALOG = [
  ...Object.entries(GAMES).map(([code, game]) => ({
    active: true,
    code: code as keyof typeof GAMES,
    name: game.name,
    pub: game.pub,
  })),
  { active: false, code: 'PUBG', name: 'PUBG: BATTLEGROUNDS', pub: 'KRAFTON' },
  { active: false, code: 'HELL', name: 'Helldivers 2', pub: 'Sony' },
  {
    active: false,
    code: 'DRG',
    name: 'Deep Rock Galactic',
    pub: 'Coffee Stain',
  },
];

const ROOMS: LobbyRoom[] = [
  {
    desc: '플래티넘+ 다이아 환영. 디스코드 음성 필수.',
    game: 'VAL',
    id: 'r01',
    lifeLeft: 1385,
    max: 2,
    members: ['레오', '히든'],
    recruitLeft: 47,
    title: '발로 듀오 구해요 플5 이상',
  },
  {
    desc: '아이언~챌린저 다 환영. 챔 픽 자유.',
    game: 'LOL',
    id: 'r02',
    lifeLeft: 1364,
    max: 5,
    members: ['오월', '히가', '미아', '준코'],
    recruitLeft: 8,
    title: '롤 칼바람 빨피 ㄱㄱ',
  },
  {
    desc: 'LEM 이상. 미라지/인페르노 위주.',
    game: 'CS2',
    id: 'r03',
    lifeLeft: 1272,
    max: 5,
    members: ['K', 'M', 'N', 'P', 'Q'],
    recruitLeft: 22,
    title: 'CS2 5스택 글로벌',
  },
  {
    desc: '딜러 1명 구함. 음성 필수.',
    game: 'OW2',
    id: 'r04',
    lifeLeft: 1158,
    max: 5,
    members: ['J', '준석', '류'],
    recruitLeft: 33,
    title: '오버워치 경쟁 마스터+',
  },
  {
    desc: '뉴비 OK. 채광/건축 공유.',
    game: 'PAL',
    id: 'r05',
    lifeLeft: 1053,
    max: 4,
    members: ['하늘', '별'],
    recruitLeft: 51,
    title: '팰월드 같이 거점 만들어요',
  },
  {
    desc: '생존자 자리. 무서운거 잘하시는 분.',
    game: 'DBD',
    id: 'r06',
    lifeLeft: 1430,
    max: 4,
    members: ['곰'],
    recruitLeft: 58,
    title: '데바데 한판?',
  },
  {
    desc: '랜덤 듀오 NO. 같이 컨디션 좋을 때.',
    game: 'APEX',
    id: 'r07',
    lifeLeft: 922,
    max: 3,
    members: ['엘', '제이'],
    recruitLeft: 41,
    title: '에이펙스 트리오 다이아',
  },
  {
    desc: '의식의흐름 컴포 좋아하면 환영.',
    game: 'TFT',
    id: 'r09',
    lifeLeft: 824,
    max: 2,
    members: ['타이', '매'],
    recruitLeft: 18,
    title: 'TFT 더블업 같이해요',
  },
];

const FEED_SEED: FeedEvent[] = [
  {
    id: 's1',
    kind: 'join',
    text: '히든 → 발로 듀오 입장',
    when: Date.now() - 5000,
  },
  {
    id: 's2',
    kind: 'full',
    text: 'CS2 5스택 // 풀방',
    when: Date.now() - 34000,
  },
  {
    id: 's3',
    kind: 'soon',
    text: '롤 칼바람 // 8분 남음',
    when: Date.now() - 42000,
  },
  {
    id: 's4',
    kind: 'new',
    text: '오버워치 경쟁 신규',
    when: Date.now() - 62000,
  },
  {
    id: 's5',
    kind: 'close',
    text: '데바데 한판 // 마감',
    when: Date.now() - 78000,
  },
];

const FEED_TEMPLATES = [
  {
    kind: 'join' as const,
    text: (name: string, game: string) => `${name} → ${game} 입장`,
  },
  {
    kind: 'new' as const,
    text: (name: string, game: string) => `${game} 신규 방 // ${name}`,
  },
  {
    kind: 'full' as const,
    text: (_name: string, game: string) => `${game} 5스택 // 풀방`,
  },
  {
    kind: 'soon' as const,
    text: (_name: string, game: string) => `${game} 모집 마감 임박`,
  },
  {
    kind: 'close' as const,
    text: (_name: string, game: string) => `${game} 방 종료됨`,
  },
];

const FEED_NAMES = [
  '레오',
  '히든',
  '미아',
  '준코',
  '오월',
  '히가',
  '준석',
  '류',
  '하늘',
  '별',
  '곰',
  '엘',
  '제이',
  '타이',
  '매',
];

const FEED_GAMES = ['VAL', 'LOL', 'CS2', 'OW2', 'APEX', 'PAL', 'DBD', 'TFT'];

const FEED_COLORS: Record<FeedKind, string> = {
  close: 'var(--ink-4)',
  full: 'var(--ink-3)',
  join: 'var(--success)',
  new: 'var(--accent)',
  soon: 'var(--danger)',
};

function searchGames(query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return GAME_CATALOG.filter((game) => game.active).slice(0, 12);
  }

  return GAME_CATALOG.filter((game) => {
    return (
      game.name.toLowerCase().includes(normalizedQuery) ||
      game.code.toLowerCase().includes(normalizedQuery) ||
      game.pub.toLowerCase().includes(normalizedQuery)
    );
  }).slice(0, 16);
}

function createFeedEvent(): FeedEvent {
  const template =
    FEED_TEMPLATES[Math.floor(Math.random() * FEED_TEMPLATES.length)] ??
    FEED_TEMPLATES[0]!;
  const name =
    FEED_NAMES[Math.floor(Math.random() * FEED_NAMES.length)] ?? '레오';
  const game =
    FEED_GAMES[Math.floor(Math.random() * FEED_GAMES.length)] ?? 'VAL';

  return {
    id: Math.random().toString(36).slice(2, 9),
    kind: template.kind,
    text: template.text(name, game),
    when: Date.now(),
  };
}

function getRelativeTime(time: number): string {
  const seconds = Math.floor((Date.now() - time) / 1000);

  if (seconds < 5) {
    return '방금';
  }

  if (seconds < 60) {
    return `${seconds}s`;
  }

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes}:${String(seconds % 60).padStart(2, '0')}`;
  }

  return `${Math.floor(minutes / 60)}h`;
}

function Stat({
  big,
  label,
  live,
  value,
}: {
  big?: boolean;
  label: string;
  live?: boolean;
  value: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex h-3 items-center gap-2">
        {live ? <span className="pulse size-1.5" /> : null}
        <span className="mono caps text-[9px] tracking-[0.18em] text-ink-3">
          {label}
        </span>
      </div>
      <span
        className={[
          'display tnum font-bold leading-[0.9] tracking-[-0.02em]',
          big ? 'text-[44px] text-ink' : 'text-[30px] text-ink-2',
        ].join(' ')}
      >
        {value}
      </span>
    </div>
  );
}

function GameCover({
  game,
  height = 132,
  width,
}: {
  game: keyof typeof GAMES;
  height?: number;
  width?: number;
}) {
  const meta = GAMES[game];

  return (
    <div
      className="relative shrink-0 overflow-hidden"
      style={{
        background: `linear-gradient(135deg, hsl(${meta.hue},45%,35%) 0%, hsl(${meta.hue},25%,18%) 100%)`,
        height,
        width,
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, rgba(255,255,255,0.3) 0 1px, transparent 1px 6px)',
        }}
      />
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(0,0,0,0.4) 0 1px, transparent 1px 3px)',
        }}
      />
      <div className="mono absolute bottom-1.5 left-2 text-[10px] font-semibold tracking-[0.18em] text-white/90">
        {meta.short}
      </div>
      <div className="absolute right-1.5 top-1.5 size-4 border-r-[1.5px] border-t-[1.5px] border-white/70" />
    </div>
  );
}

function MemberAvatar({
  empty,
  host,
  name,
  size = 20,
}: {
  empty?: boolean;
  host?: boolean;
  name?: string;
  size?: number;
}) {
  return (
    <span
      className={['gns-avatar', empty ? 'empty' : ''].join(' ')}
      style={{ fontSize: size * 0.4, height: size, width: size }}
    >
      {host ? <span className="crown">♛</span> : null}
      {empty ? '+' : (name?.[0] ?? '?')}
    </span>
  );
}

function MemberStack({
  max,
  names,
  size = 20,
}: {
  max: number;
  names: string[];
  size?: number;
}) {
  const shownNames = names.slice(0, 4);
  const emptySlots = Math.max(0, max - names.length);

  return (
    <div className="flex">
      {shownNames.map((name, index) => (
        <span
          className="rounded-full border-2 border-paper"
          key={`${name}-${index}`}
          style={{ marginLeft: index ? -8 : 0 }}
        >
          <MemberAvatar host={index === 0} name={name} size={size} />
        </span>
      ))}
      {Array.from({ length: Math.min(emptySlots, 4 - shownNames.length) }).map(
        (_, index) => (
          <span
            className="rounded-full border-2 border-paper"
            key={`empty-${index}`}
            style={{ marginLeft: shownNames.length || index ? -8 : 0 }}
          >
            <MemberAvatar empty size={size} />
          </span>
        ),
      )}
    </div>
  );
}

function RoomCard({ room }: { room: LobbyRoom }) {
  const current = room.members.length;
  const full = current >= room.max;
  const soon = room.recruitLeft < 15;

  const card = (
    <article
      className={[
        'surface group flex cursor-pointer flex-col overflow-hidden bg-paper-hi transition',
        full
          ? 'cursor-not-allowed opacity-50'
          : 'hover:-translate-y-0.5 hover:border-accent',
      ].join(' ')}
    >
      <div className="relative">
        <GameCover game={room.game} />
        {soon || full ? (
          <div
            className="mono caps absolute left-2 top-2 px-2 py-[3px] text-[10px] tracking-[0.14em] text-white"
            style={{
              background: full ? 'rgba(0,0,0,0.75)' : 'var(--danger)',
            }}
          >
            {full ? 'FULL' : '곧 마감'}
          </div>
        ) : null}
        <div className="absolute inset-0 grid place-items-center bg-accent/75 text-sm font-bold uppercase tracking-[0.16em] text-accent-on opacity-0 transition group-hover:opacity-100">
          입장 →
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-3.5">
        <div className="min-h-[38px]">
          <h2 className="line-clamp-2 text-sm font-semibold leading-[1.3]">
            {room.title}
          </h2>
          <p className="mono mt-1 text-[10px] tracking-[0.04em] text-ink-3">
            {GAMES[room.game].name.toUpperCase()}
          </p>
        </div>
        <p className="line-clamp-2 text-[11px] leading-5 text-ink-3">
          {room.desc}
        </p>
        <div className="mt-auto flex items-center gap-2">
          <MemberStack max={room.max} names={room.members} />
          <span className="mono tnum text-[11px] text-ink-2">
            {current}/{room.max}
          </span>
          <span
            className={[
              'mono tnum ml-auto text-xs font-semibold',
              soon ? 'text-danger' : 'text-ink',
            ].join(' ')}
          >
            {String(Math.floor(room.recruitLeft)).padStart(2, '0')}:00
          </span>
        </div>
      </div>
    </article>
  );

  if (full) {
    return card;
  }

  return (
    <Link aria-label={`${room.title} 입장`} className="block" href="/room">
      {card}
    </Link>
  );
}

function roomMatchesQuery(room: LobbyRoom, query: string): boolean {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return true;
  }

  const game = GAMES[room.game];
  return [
    room.title,
    room.desc,
    room.game,
    game.name,
    game.pub,
    ...room.members,
  ].some((value) => value.toLowerCase().includes(normalizedQuery));
}

function MobileSearchSheet({
  onClose,
  onQueryChange,
  open,
  query,
  rooms,
}: {
  onClose: () => void;
  onQueryChange: (query: string) => void;
  open: boolean;
  query: string;
  rooms: LobbyRoom[];
}) {
  const results = rooms.filter((room) => roomMatchesQuery(room, query));

  return (
    <Sheet
      onClose={onClose}
      open={open}
      snapPoints={['100dvh']}
      title="로비 검색"
    >
      <div className="flex min-h-[70dvh] flex-col gap-4">
        <div className="flex min-h-12 items-center gap-2 border border-line-2 bg-paper-hi px-3">
          <span className="text-ink-3">⌕</span>
          <input
            autoFocus
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-ink-3"
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="방 제목 · 게임 · 멤버 검색"
            value={query}
          />
          {query ? (
            <button
              className="border-0 bg-transparent text-sm text-ink-3"
              onClick={() => onQueryChange('')}
              type="button"
            >
              ×
            </button>
          ) : null}
        </div>

        <div className="mono flex items-center justify-between text-[10px] tracking-[0.1em] text-ink-3">
          <span>{results.length} ROOMS</span>
          <span>SEARCH · MOBILE FULLSCREEN</span>
        </div>

        <div className="grid gap-2">
          {results.slice(0, 6).map((room) => (
            <Link
              className="surface-hi flex min-h-16 items-center gap-3 p-3"
              href="/room"
              key={room.id}
            >
              <GameCover game={room.game} height={42} width={42} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold">
                  {room.title}
                </div>
                <div className="mono mt-1 text-[10px] text-ink-3">
                  {room.game} · {room.members.length}/{room.max} ·{' '}
                  {Math.floor(room.recruitLeft)}분 남음
                </div>
              </div>
              <span className="text-ink-3">→</span>
            </Link>
          ))}
        </div>

        {results.length === 0 ? (
          <div className="surface grid min-h-[220px] place-items-center p-6 text-center">
            <div>
              <div className="mono caps mb-2 text-[10px] tracking-[0.16em] text-ink-3">
                NO MATCH
              </div>
              <p className="text-sm font-semibold">검색 결과가 없어요</p>
              <p className="mt-2 text-xs leading-5 text-ink-3">
                다른 게임명이나 방 제목으로 다시 찾아보세요.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </Sheet>
  );
}

function MobileFilterSheet({
  filter,
  onClose,
  open,
  setFilter,
}: {
  filter: LobbyFilter;
  onClose: () => void;
  open: boolean;
  setFilter: (filter: LobbyFilter) => void;
}) {
  const [query, setQuery] = useState('');
  const results = searchGames(query).filter((game) => game.active);

  return (
    <Sheet
      onClose={onClose}
      open={open}
      snapPoints={['88vh']}
      title="필터 더 보기"
    >
      <div className="flex flex-col gap-5">
        <section>
          <div className="mono caps mb-2 text-[10px] tracking-[0.14em] text-ink-3">
            정렬
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              ['new', '최신순', '새로 열린 방 먼저'],
              ['soon', '마감임박순', '모집 종료가 가까운 방 먼저'],
            ].map(([value, label, desc]) => (
              <button
                className={[
                  'min-h-16 border p-3 text-left',
                  filter.sort === value
                    ? 'border-ink bg-ink text-paper'
                    : 'border-line-2 bg-paper-hi text-ink',
                ].join(' ')}
                key={value}
                onClick={() =>
                  setFilter({ ...filter, sort: value as LobbyFilter['sort'] })
                }
                type="button"
              >
                <div className="text-sm font-semibold">{label}</div>
                <div className="mono mt-1 text-[9px] opacity-60">{desc}</div>
              </button>
            ))}
          </div>
        </section>

        <section>
          <div className="mono caps mb-2 text-[10px] tracking-[0.14em] text-ink-3">
            상태
          </div>
          <button
            className={[
              'flex min-h-12 w-full items-center justify-between border px-3 text-sm font-semibold',
              filter.available
                ? 'border-ink bg-ink text-paper'
                : 'border-line-2 bg-paper-hi text-ink',
            ].join(' ')}
            onClick={() =>
              setFilter({ ...filter, available: !filter.available })
            }
            type="button"
          >
            빈자리만 보기
            <span className="mono text-[10px] opacity-60">
              {filter.available ? 'ON' : 'OFF'}
            </span>
          </button>
        </section>

        <section>
          <div className="mono caps mb-2 text-[10px] tracking-[0.14em] text-ink-3">
            게임
          </div>
          <div className="mb-2 flex min-h-11 items-center gap-2 border border-line-2 bg-paper-hi px-3">
            <span className="text-ink-3">⌕</span>
            <input
              className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-ink-3"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="게임 검색"
              value={query}
            />
          </div>
          <div className="grid max-h-[300px] gap-1 overflow-auto">
            <button
              className={[
                'flex min-h-11 items-center gap-3 border px-3 text-left',
                filter.game === 'ALL'
                  ? 'border-ink bg-ink text-paper'
                  : 'border-line-2 bg-paper-hi text-ink',
              ].join(' ')}
              onClick={() => setFilter({ ...filter, game: 'ALL' })}
              type="button"
            >
              <span className="mono w-10 text-[10px] opacity-60">ALL</span>
              <span className="text-sm font-semibold">전체 게임</span>
            </button>
            {results.map((game) => {
              const code = game.code as keyof typeof GAMES;

              return (
                <button
                  className={[
                    'flex min-h-11 items-center gap-3 border px-3 text-left',
                    filter.game === code
                      ? 'border-ink bg-ink text-paper'
                      : 'border-line-2 bg-paper-hi text-ink',
                  ].join(' ')}
                  key={game.code}
                  onClick={() => setFilter({ ...filter, game: code })}
                  type="button"
                >
                  <span className="mono w-10 text-[10px] opacity-60">
                    {game.code}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                    {game.name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-2 border-t border-line-2 pt-4">
          <button
            className="gns-btn ghost justify-center"
            onClick={() =>
              setFilter({ available: false, game: 'ALL', sort: 'new' })
            }
            type="button"
          >
            초기화
          </button>
          <button
            className="gns-btn primary justify-center"
            onClick={onClose}
            type="button"
          >
            적용하기
          </button>
        </div>
      </div>
    </Sheet>
  );
}

function FilterPopover({
  filter,
  onClose,
  open,
  setFilter,
}: {
  filter: LobbyFilter;
  onClose: () => void;
  open: boolean;
  setFilter: (filter: LobbyFilter) => void;
}) {
  const [query, setQuery] = useState('');
  const results = searchGames(query);

  if (!open) {
    return null;
  }

  return (
    <>
      <button
        aria-label="Close filter"
        className="fixed inset-0 z-[60] cursor-default"
        onClick={onClose}
        type="button"
      />
      <div className="surface fixed right-7 top-[130px] z-[70] max-h-[calc(100vh-160px)] w-[360px] overflow-auto p-[18px] shadow-panel">
        <div className="mb-3 flex items-baseline justify-between">
          <span className="mono caps text-[11px] tracking-[0.16em]">필터</span>
          <button
            className="mono border-0 bg-transparent text-[10px] tracking-[0.08em] text-ink-3"
            onClick={() =>
              setFilter({ available: false, game: 'ALL', sort: 'new' })
            }
            type="button"
          >
            ↺ 초기화
          </button>
        </div>

        <div className="mb-3.5">
          <div className="mono caps mb-2 text-[10px] tracking-[0.12em] text-ink-3">
            게임
          </div>
          <div className="mb-2 flex items-center gap-2 border border-line-2 bg-paper-hi px-2.5 py-2">
            <span className="text-ink-3">⌕</span>
            <input
              autoFocus
              className="flex-1 bg-transparent text-xs text-ink outline-none placeholder:text-ink-3"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Steam 게임 검색 · 158K+"
              value={query}
            />
            {query ? (
              <button
                className="border-0 bg-transparent text-sm text-ink-3"
                onClick={() => setQuery('')}
                type="button"
              >
                ×
              </button>
            ) : null}
          </div>

          <button
            className={[
              'flex w-full items-center gap-2.5 border border-line-2 px-2.5 py-2 text-left',
              filter.game === 'ALL'
                ? 'bg-ink text-paper'
                : 'bg-paper-hi text-ink',
            ].join(' ')}
            onClick={() => {
              setFilter({ ...filter, game: 'ALL' });
              onClose();
            }}
            type="button"
          >
            <span className="mono caps w-10 text-[10px] opacity-60">ALL</span>
            <span className="text-xs font-medium">전체 게임</span>
            <span className="mono ml-auto text-[10px] opacity-60">
              {ROOMS.length}
            </span>
          </button>

          <div className="max-h-[220px] overflow-auto border-x border-line-2">
            {results.map((game) => {
              const code = game.code as keyof typeof GAMES;
              const isSelected = filter.game === code;
              const roomCount = ROOMS.filter(
                (room) => room.game === code,
              ).length;

              return (
                <button
                  className={[
                    'flex w-full items-center gap-2.5 border-b border-line-3 px-2.5 py-2 text-left',
                    isSelected
                      ? 'bg-ink text-paper'
                      : 'bg-transparent text-ink',
                  ].join(' ')}
                  key={game.code}
                  onClick={() => {
                    setFilter({ ...filter, game: code });
                    onClose();
                  }}
                  type="button"
                >
                  <span className="mono caps w-10 truncate text-[10px] opacity-65">
                    {game.code}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-xs font-medium">
                    {game.name}
                  </span>
                  <span className="mono text-[10px] opacity-50">
                    {roomCount > 0 ? roomCount : '·'}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="border border-t-0 border-line-2 bg-paper-2 px-2.5 py-1.5">
            <span className="mono text-[9px] tracking-[0.06em] text-ink-3">
              {query
                ? `${results.length} 매칭 · Steam 158,420개 게임 중`
                : '인기 게임 · 더 찾으려면 검색하세요'}
            </span>
          </div>
        </div>

        <div className="flex items-center border-t border-line-2 py-2.5">
          <div className="flex-1">
            <div className="text-[13px] font-medium">빈자리 있는 방만</div>
            <div className="mono mt-0.5 text-[10px] text-ink-3">
              FULL 방을 숨겨요
            </div>
          </div>
          <button
            aria-label="Only available rooms"
            aria-pressed={filter.available}
            className={['gns-toggle', filter.available ? 'on' : ''].join(' ')}
            onClick={() =>
              setFilter({ ...filter, available: !filter.available })
            }
            type="button"
          />
        </div>

        <div className="border-t border-line-2 py-2.5">
          <div className="mono caps mb-2 text-[10px] tracking-[0.12em] text-ink-3">
            정렬
          </div>
          <div className="grid grid-cols-2 gap-1">
            {[
              { label: '최신순', value: 'new' as const },
              { label: '마감임박순', value: 'soon' as const },
            ].map((option) => (
              <button
                className={[
                  'border border-line-2 px-2.5 py-2 text-xs font-medium',
                  filter.sort === option.value
                    ? 'bg-ink text-paper'
                    : 'bg-paper-hi text-ink',
                ].join(' ')}
                key={option.value}
                onClick={() => setFilter({ ...filter, sort: option.value })}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function ModalHeader({
  ix,
  onClose,
  sub,
  title,
}: {
  ix: string;
  onClose: () => void;
  sub: string;
  title: string;
}) {
  return (
    <div className="flex items-start gap-3 border-b border-line-2 px-6 pb-4 pt-5">
      <div className="flex-1">
        <div className="mono caps text-[10px] tracking-[0.16em] text-ink-3">
          {ix} {'//'}
        </div>
        <h2 className="display mt-1 text-[22px] font-bold tracking-[-0.01em]">
          {title}
        </h2>
        <p className="mt-1 text-xs text-ink-2">{sub}</p>
      </div>
      <button
        aria-label="Close create room modal"
        className="gns-btn icon ghost"
        onClick={onClose}
        type="button"
      >
        ×
      </button>
    </div>
  );
}

function FieldLabel({
  children,
  required = false,
}: {
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <div className="mb-1.5 flex items-center gap-1">
      <span className="mono caps text-[10px] tracking-[0.12em] text-ink-2">
        {children}
      </span>
      {required ? <span className="text-[10px] text-danger">*</span> : null}
    </div>
  );
}

function FieldHint({
  children,
  right,
}: {
  children: ReactNode;
  right?: string;
}) {
  return (
    <div className="mt-1 flex justify-between gap-3 text-[10px] text-ink-3">
      <span>{children}</span>
      {right ? <span className="mono">{right}</span> : null}
    </div>
  );
}

function VisibilityCard({
  active,
  desc,
  icon,
  onClick,
  title,
}: {
  active: boolean;
  desc: string;
  icon: string;
  onClick: () => void;
  title: string;
}) {
  return (
    <button
      className={[
        'surface p-3.5 text-left transition',
        active ? 'border-ink bg-paper-hi' : 'hover:border-line',
      ].join(' ')}
      onClick={onClick}
      type="button"
    >
      <div className="flex items-center gap-2">
        <span className="text-lg">{icon}</span>
        <span className="text-[13px] font-semibold">{title}</span>
        {active ? (
          <span className="mono ml-auto text-[10px] text-accent">SELECTED</span>
        ) : null}
      </div>
      <p className="mt-1.5 text-[11px] leading-5 text-ink-3">{desc}</p>
    </button>
  );
}

function useIsMobileCreateRoomViewport(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function updateViewport(): void {
      setIsMobile(window.innerWidth < 768);
    }

    updateViewport();
    window.addEventListener('resize', updateViewport);

    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  return isMobile;
}

function useIsMobileLobbyViewport(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function updateViewport(): void {
      setIsMobile(window.innerWidth < 768);
    }

    updateViewport();
    window.addEventListener('resize', updateViewport);

    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  return isMobile;
}

function CreateRoomModal({
  onClose,
  onCreate,
  open,
}: {
  onClose: () => void;
  onCreate: (payload: CreateRoomPayload) => void;
  open: boolean;
}) {
  const isMobile = useIsMobileCreateRoomViewport();
  const [title, setTitle] = useState('');
  const [game, setGame] = useState<keyof typeof GAMES>('VAL');
  const [max, setMax] = useState(5);
  const [visibility, setVisibility] = useState<'private' | 'public'>('public');
  const [desc, setDesc] = useState('');
  const [gameOpen, setGameOpen] = useState(false);
  const [gameQuery, setGameQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [mobileStep, setMobileStep] = useState(0);
  const [closeConfirmOpen, setCloseConfirmOpen] = useState(false);

  useEffect(() => {
    if (open) {
      setMobileStep(0);
      setError(null);
      setCloseConfirmOpen(false);
    }
  }, [open]);

  if (!open) {
    return null;
  }

  const selectedGame = GAMES[game];
  const gameResults = searchGames(gameQuery).filter(
    (
      candidate,
    ): candidate is {
      active: true;
      code: keyof typeof GAMES;
      name: string;
      pub: string;
    } => candidate.active && candidate.code in GAMES,
  );

  function submit(): void {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('방 제목을 입력해주세요');
      return;
    }

    onCreate({
      desc: desc.trim(),
      game,
      max,
      title: trimmedTitle,
      visibility,
    });
  }

  function resetDraft(): void {
    setTitle('');
    setGame('VAL');
    setMax(5);
    setVisibility('public');
    setDesc('');
    setGameOpen(false);
    setGameQuery('');
    setError(null);
    setMobileStep(0);
  }

  function isDirty(): boolean {
    return (
      title.trim().length > 0 ||
      desc.trim().length > 0 ||
      game !== 'VAL' ||
      max !== 5 ||
      visibility !== 'public' ||
      gameQuery.trim().length > 0
    );
  }

  function requestClose(): void {
    if (!isDirty()) {
      onClose();
      return;
    }

    setCloseConfirmOpen(true);
  }

  function confirmClose(): void {
    setCloseConfirmOpen(false);
    resetDraft();
    onClose();
  }

  function goToDetails(): void {
    if (!title.trim()) {
      setError('방 제목을 입력해주세요');
      return;
    }

    setError(null);
    setMobileStep(2);
  }

  const progressPct = ((mobileStep + 1) / 3) * 100;

  const gameField = (
    <div>
      <FieldLabel required>
        게임 선택{' '}
        <span className="text-[10px] font-normal text-warn">
          · 생성 후 변경 불가
        </span>
      </FieldLabel>
      <button
        className="surface-hi flex w-full items-center gap-3 p-2.5 text-left"
        onClick={() => setGameOpen((currentValue) => !currentValue)}
        type="button"
      >
        <GameCover game={game} height={40} width={40} />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] font-semibold">
            {selectedGame.name}
          </div>
          <div className="mono text-[10px] text-ink-3">
            STEAM · {selectedGame.pub}
          </div>
        </div>
        <span className="text-ink-3">{gameOpen ? '▲' : '⌕'}</span>
      </button>

      {gameOpen || isMobile ? (
        <div className="surface mt-1 overflow-hidden">
          <div className="flex items-center gap-2 border-b border-line-2 px-2.5 py-2">
            <span className="text-ink-3">⌕</span>
            <input
              autoFocus={isMobile}
              className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-ink-3 md:text-xs"
              onChange={(event) => setGameQuery(event.target.value)}
              placeholder="Steam 게임 검색 · 158K+"
              value={gameQuery}
            />
            {gameQuery ? (
              <button
                className="border-0 bg-transparent text-sm text-ink-3"
                onClick={() => setGameQuery('')}
                type="button"
              >
                ×
              </button>
            ) : null}
          </div>
          <div
            className={
              isMobile
                ? 'max-h-[320px] overflow-auto'
                : 'max-h-[220px] overflow-auto'
            }
          >
            {gameResults.map((candidate) => {
              const selected = game === candidate.code;

              return (
                <button
                  className={[
                    'flex w-full items-center gap-2.5 border-b border-line-3 px-2.5 py-2 text-left',
                    isMobile ? 'min-h-11' : '',
                    selected ? 'bg-ink text-paper' : 'bg-transparent',
                  ].join(' ')}
                  key={candidate.code}
                  onClick={() => {
                    setGame(candidate.code);
                    setGameOpen(false);
                    setGameQuery('');
                  }}
                  type="button"
                >
                  <GameCover game={candidate.code} height={28} width={28} />
                  <span className="min-w-0 flex-1 truncate text-xs font-medium">
                    {candidate.name}
                  </span>
                  <span className="mono caps text-[9px] tracking-[0.1em] opacity-60">
                    {candidate.code}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="bg-paper-2 px-2.5 py-1.5">
            <span className="mono text-[9px] tracking-[0.06em] text-ink-3">
              {gameQuery
                ? `${gameResults.length} 매칭`
                : '인기 게임 · 더 찾으려면 입력하세요'}{' '}
              · Steam 158,420개 게임 중
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );

  const titleCapacityFields = (
    <>
      <div>
        <FieldLabel>방 제목</FieldLabel>
        <input
          className="min-h-[44px] w-full border border-line-2 bg-paper-hi px-3 text-base outline-none placeholder:text-ink-3 focus:border-ink md:min-h-[42px] md:text-sm"
          maxLength={30}
          onChange={(event) => {
            setTitle(event.target.value);
            setError(null);
          }}
          placeholder="발로 듀오 구해요 / 다이아 이상"
          value={title}
        />
        <FieldHint right={`${title.length}/30`}>
          방 안에 들어오기 전 가장 먼저 보이는 정보예요.
        </FieldHint>
      </div>

      <div>
        <FieldLabel required>인원 (2 ~ 16)</FieldLabel>
        <div className="grid grid-cols-4 gap-1 md:grid-cols-8">
          {[2, 3, 4, 5, 6, 8, 10, 16].map((value) => (
            <button
              className={[
                'min-h-11 border px-2 py-2 text-xs font-semibold md:min-h-0',
                max === value
                  ? 'border-ink bg-ink text-paper'
                  : 'border-line-2 bg-paper-hi text-ink',
              ].join(' ')}
              key={value}
              onClick={() => setMax(value)}
              type="button"
            >
              {value}
            </button>
          ))}
        </div>
      </div>
    </>
  );

  const descriptionVisibilityFields = (
    <>
      <div>
        <FieldLabel required>공개 범위</FieldLabel>
        <div className="grid gap-2 md:grid-cols-2">
          <VisibilityCard
            active={visibility === 'public'}
            desc="로비에서 누구나 검색해서 입장"
            icon="🌐"
            onClick={() => setVisibility('public')}
            title="공개방"
          />
          <VisibilityCard
            active={visibility === 'private'}
            desc="6자리 코드 / 링크로만 입장"
            icon="🔒"
            onClick={() => setVisibility('private')}
            title="비공개방"
          />
        </div>
      </div>

      <div>
        <FieldLabel>
          설명 <span className="text-[10px] text-ink-3">(선택)</span>
        </FieldLabel>
        <textarea
          className="min-h-[112px] w-full resize-none border border-line-2 bg-paper-hi px-3 py-2 text-base outline-none placeholder:text-ink-3 focus:border-ink md:min-h-[92px] md:text-sm"
          maxLength={200}
          onChange={(event) => setDesc(event.target.value)}
          placeholder="모집 조건 / 음성 채널 / 분위기 등"
          value={desc}
        />
        <FieldHint right={`${desc.length}/200`}>
          방 안에 들어와야 볼 수 있는 안내문이에요.
        </FieldHint>
      </div>
    </>
  );

  const errorMessage = error ? (
    <div className="mono border border-danger bg-[color-mix(in_srgb,var(--danger)_8%,var(--paper))] px-3 py-2 text-[11px] tracking-[0.08em] text-danger">
      {error}
    </div>
  ) : null;

  const closeConfirmDialog = closeConfirmOpen ? (
    <div
      className="fixed inset-0 z-[180] grid place-items-center bg-overlay p-4 backdrop-blur-md"
      onClick={(event) => {
        event.stopPropagation();
        setCloseConfirmOpen(false);
      }}
      role="presentation"
    >
      <section
        aria-modal="true"
        className="surface notch w-full max-w-[420px] bg-paper shadow-panel"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="border-b border-line-2 px-5 pb-4 pt-5">
          <div className="mono caps text-[10px] tracking-[0.16em] text-warn">
            UNSAVED DRAFT
          </div>
          <h2 className="display mt-1 text-xl font-bold tracking-[-0.01em]">
            작성 중인 방을 닫을까요?
          </h2>
          <p className="mt-1 text-xs leading-5 text-ink-2">
            입력한 제목, 설명, 인원, 공개 범위 변경이 저장되지 않습니다.
          </p>
        </div>
        <div className="grid gap-2 p-4 sm:grid-cols-2">
          <button
            className="gns-btn ghost justify-center"
            onClick={() => setCloseConfirmOpen(false)}
            type="button"
          >
            계속 작성
          </button>
          <button
            className="gns-btn border-danger text-danger"
            onClick={confirmClose}
            type="button"
          >
            작성 내용 버리기
          </button>
        </div>
      </section>
    </div>
  ) : null;

  if (isMobile) {
    return (
      <>
        <Sheet
          onClose={requestClose}
          open={open}
          snapPoints={['92vh']}
          title="새 방 만들기"
        >
          <div className="flex flex-col gap-4">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="mono caps text-[10px] tracking-[0.16em] text-ink-3">
                  STEP {mobileStep + 1} / 3
                </span>
                <span className="mono text-[10px] text-ink-3">
                  {mobileStep === 0
                    ? '게임'
                    : mobileStep === 1
                      ? '제목 · 인원'
                      : '설명 · 공개'}
                </span>
              </div>
              <div className="h-1 bg-paper-2">
                <div
                  className="h-full bg-accent transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="min-h-[430px]">
              {mobileStep === 0 ? gameField : null}
              {mobileStep === 1 ? (
                <div className="flex flex-col gap-4">
                  {titleCapacityFields}
                  {errorMessage}
                </div>
              ) : null}
              {mobileStep === 2 ? (
                <div className="flex flex-col gap-4">
                  {descriptionVisibilityFields}
                  {errorMessage}
                </div>
              ) : null}
            </div>

            <div className="mono border-t border-line-2 pt-3 text-[10px] leading-5 tracking-[0.06em] text-ink-3">
              모집 60:00 → 마감 → 방 24h 교신 · 방장 퇴장 → 즉시 폐쇄
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                className="gns-btn ghost min-h-11 justify-center"
                onClick={() => {
                  if (mobileStep === 0) {
                    requestClose();
                    return;
                  }

                  setMobileStep((currentStep) => currentStep - 1);
                }}
                type="button"
              >
                {mobileStep === 0 ? '취소' : '이전'}
              </button>
              {mobileStep < 2 ? (
                <button
                  className="gns-btn primary min-h-11 justify-center"
                  onClick={() => {
                    if (mobileStep === 0) {
                      setMobileStep(1);
                      return;
                    }

                    goToDetails();
                  }}
                  type="button"
                >
                  다음 →
                </button>
              ) : (
                <button
                  className="gns-btn primary min-h-11 justify-center"
                  onClick={submit}
                  type="button"
                >
                  방 만들기 →
                </button>
              )}
            </div>
          </div>
        </Sheet>
        {closeConfirmDialog}
      </>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[100] grid items-start justify-items-center overflow-y-auto bg-overlay p-4 py-5 backdrop-blur-md sm:place-items-center sm:p-5"
      onClick={requestClose}
      role="presentation"
    >
      <section
        aria-modal="true"
        className="surface notch max-h-[90vh] w-[620px] max-w-full overflow-auto bg-paper shadow-panel"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <ModalHeader
          ix="01"
          onClose={requestClose}
          sub="모집 1시간 · 방은 최대 24시간 유지 (방장이 나가면 즉시 폐쇄)"
          title="새 방 만들기"
        />

        <div className="flex flex-col gap-4 p-6">
          {titleCapacityFields}
          {gameField}
          {descriptionVisibilityFields}
          {errorMessage}
        </div>

        <div className="flex flex-col gap-3 border-t border-line-2 px-6 py-4 sm:flex-row sm:items-center">
          <div className="mono text-[10px] leading-5 tracking-[0.06em] text-ink-3">
            모집 60:00 → 마감 → 방 24h 교신
            <br />
            방장 퇴장 → 즉시 폐쇄
          </div>
          <div className="flex gap-2 sm:ml-auto">
            <button
              className="gns-btn ghost"
              onClick={requestClose}
              type="button"
            >
              취소
            </button>
            <button className="gns-btn primary" onClick={submit} type="button">
              방 만들기 →
            </button>
          </div>
        </div>
      </section>
      {closeConfirmDialog}
    </div>
  );
}

function AutoFeedInner({ max = 5 }: { max?: number }) {
  const [events, setEvents] = useState<FeedEvent[]>(FEED_SEED.slice(0, max));
  const [, forceRender] = useState(0);

  useEffect(() => {
    const tick = window.setInterval(() => {
      setEvents((currentEvents) =>
        [createFeedEvent(), ...currentEvents].slice(0, max),
      );
    }, 4200);

    return () => window.clearInterval(tick);
  }, [max]);

  useEffect(() => {
    const tick = window.setInterval(() => {
      forceRender((currentValue) => currentValue + 1);
    }, 5000);

    return () => window.clearInterval(tick);
  }, []);

  return (
    <div className="mono flex flex-col gap-1 text-[11px]">
      {events.map((event, index) => (
        <div
          className="feed-row flex gap-2 text-ink-2"
          key={event.id}
          style={{ opacity: 1 - index * 0.1 }}
        >
          <span className="w-9 shrink-0 text-ink-3">
            {getRelativeTime(event.when)}
          </span>
          <span
            className="mt-1 size-1.5 shrink-0"
            style={{ background: FEED_COLORS[event.kind] }}
          />
          <span className="min-w-0 flex-1 truncate">{event.text}</span>
        </div>
      ))}
    </div>
  );
}

function FloatingFeed() {
  const [open, setOpen] = useState(true);

  return (
    <div
      className="fixed bottom-4 right-4 z-30 hidden drop-shadow-2xl transition-[width] duration-200 md:block"
      style={{ width: open ? 268 : 124 }}
    >
      <div
        className="overflow-hidden border border-line-2"
        style={{
          backdropFilter: 'blur(14px) saturate(140%)',
          background: 'color-mix(in srgb, var(--paper) 88%, transparent)',
        }}
      >
        {open ? (
          <div className="flex flex-col">
            <div className="flex items-center gap-2 border-b border-line-3 px-3 py-2.5">
              <span className="pulse" />
              <span className="mono caps text-[10px] tracking-[0.14em]">
                LIVE FEED
              </span>
              <span className="mono ml-auto text-[9px] text-ink-3">
                지난 5분
              </span>
              <button
                aria-label="Collapse live feed"
                className="grid size-[18px] place-items-center border-0 bg-transparent p-0 text-xs text-ink-3"
                onClick={() => setOpen(false)}
                type="button"
              >
                ▼
              </button>
            </div>
            <div className="px-3 pb-2.5 pt-2">
              <AutoFeedInner />
            </div>
          </div>
        ) : (
          <button
            className="flex w-full items-center gap-2 border-0 bg-transparent px-3.5 py-2.5 text-ink"
            onClick={() => setOpen(true)}
            type="button"
          >
            <span className="pulse" />
            <span className="mono caps text-[10px] tracking-[0.14em]">
              LIVE FEED
            </span>
            <span className="ml-auto text-xs text-ink-3">▲</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function LobbyPlaceholder({
  experience,
  session,
}: LobbyPlaceholderProps) {
  const router = useRouter();
  const isMobile = useIsMobileLobbyViewport();
  const [filter, setFilter] = useState<LobbyFilter>({
    available: false,
    game: 'ALL',
    sort: 'new',
  });
  const [filterOpen, setFilterOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [createRoomOpen, setCreateRoomOpen] = useState(false);

  const filteredRooms = useMemo(() => {
    let rooms = ROOMS;

    if (searchQuery.trim()) {
      rooms = rooms.filter((room) => roomMatchesQuery(room, searchQuery));
    }

    if (filter.game !== 'ALL') {
      rooms = rooms.filter((room) => room.game === filter.game);
    }

    if (filter.available) {
      rooms = rooms.filter((room) => room.members.length < room.max);
    }

    if (filter.sort === 'soon') {
      return [...rooms].sort((a, b) => a.recruitLeft - b.recruitLeft);
    }

    return [...rooms].sort((a, b) => b.recruitLeft - a.recruitLeft);
  }, [filter, searchQuery]);

  const activeFilterCount =
    (filter.game !== 'ALL' ? 1 : 0) +
    (filter.available ? 1 : 0) +
    (filter.sort !== 'new' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);
  const filterLabel = filter.game === 'ALL' ? '필터' : `필터 · ${filter.game}`;
  const searchLabel = searchQuery.trim() ? searchQuery.trim() : '검색';

  return (
    <div className="mx-auto max-w-[1320px] px-7 pb-[60px]">
      <h1 className="sr-only">{experience.heading}</h1>
      <div className="grid grid-cols-1 items-end gap-4 border-b border-line-2 px-1 pb-7 pt-9 md:grid-cols-[minmax(0,1fr)_auto_auto]">
        <div className="flex min-w-0 flex-wrap items-end gap-14">
          <Stat
            big
            label="LIVE ROOMS"
            live
            value={String(ROOMS.length).padStart(3, '0')}
          />
          <Stat label="ONLINE" value="1,283" />
          <span className="mono mb-1 text-[10px] tracking-[0.08em] text-ink-3">
            {session.user.nickname} · {session.user.provider.toUpperCase()}
          </span>
        </div>
        <button
          className="gns-btn ghost lg relative hidden justify-center md:inline-flex"
          onClick={() => setFilterOpen((currentValue) => !currentValue)}
          type="button"
        >
          <svg
            fill="none"
            height="14"
            viewBox="0 0 14 14"
            width="14"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 3h10M4 7h6M6 11h2"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          {filterLabel}
          {activeFilterCount > 0 ? (
            <span className="mono ml-1 bg-accent px-1.5 py-px text-[10px] font-semibold text-accent-on">
              {activeFilterCount}
            </span>
          ) : null}
        </button>
        <button
          className="gns-btn primary lg justify-center"
          onClick={() => setCreateRoomOpen(true)}
          type="button"
        >
          <span className="mr-0.5 text-base">＋</span> 방 만들기
        </button>
      </div>

      <div className="border-b border-line-2 py-3 md:hidden">
        <button
          className="surface-hi mb-2 flex min-h-11 w-full items-center gap-2 px-3 text-left"
          onClick={() => setMobileSearchOpen(true)}
          type="button"
        >
          <span className="text-ink-3">⌕</span>
          <span
            className={[
              'min-w-0 flex-1 truncate text-sm',
              searchQuery.trim() ? 'font-semibold text-ink' : 'text-ink-3',
            ].join(' ')}
          >
            {searchQuery.trim() || '방 제목 · 게임 · 멤버 검색'}
          </span>
          {searchQuery.trim() ? (
            <span className="mono text-[10px] text-accent">ACTIVE</span>
          ) : null}
        </button>

        <div className="-mx-page flex gap-1.5 overflow-x-auto px-page pb-1">
          <button
            className={[
              'chip shrink-0',
              filter.game === 'ALL'
                ? 'border-ink bg-ink text-paper'
                : 'border-line-2 bg-paper-hi text-ink',
            ].join(' ')}
            onClick={() => setFilter({ ...filter, game: 'ALL' })}
            type="button"
          >
            전체
          </button>
          <button
            className={[
              'chip shrink-0',
              filter.available
                ? 'border-ink bg-ink text-paper'
                : 'border-line-2 bg-paper-hi text-ink',
            ].join(' ')}
            onClick={() =>
              setFilter({ ...filter, available: !filter.available })
            }
            type="button"
          >
            빈자리만
          </button>
          <button
            className={[
              'chip shrink-0',
              filter.sort === 'soon'
                ? 'border-ink bg-ink text-paper'
                : 'border-line-2 bg-paper-hi text-ink',
            ].join(' ')}
            onClick={() =>
              setFilter({
                ...filter,
                sort: filter.sort === 'soon' ? 'new' : 'soon',
              })
            }
            type="button"
          >
            마감임박
          </button>
          {filter.game !== 'ALL' ? (
            <button
              className="chip shrink-0 border-accent bg-[color-mix(in_srgb,var(--accent)_12%,var(--paper))] text-accent"
              onClick={() => setFilter({ ...filter, game: 'ALL' })}
              type="button"
            >
              {filter.game} ×
            </button>
          ) : null}
          {searchQuery.trim() ? (
            <button
              className="chip shrink-0 border-accent bg-[color-mix(in_srgb,var(--accent)_12%,var(--paper))] text-accent"
              onClick={() => setSearchQuery('')}
              type="button"
            >
              {searchLabel} ×
            </button>
          ) : null}
          <button
            className="chip shrink-0 border-line-2 bg-paper-hi text-ink"
            onClick={() => setMobileFilterOpen(true)}
            type="button"
          >
            더 보기
            {activeFilterCount > 0 ? (
              <span className="mono ml-1 text-[10px] text-accent">
                {activeFilterCount}
              </span>
            ) : null}
          </button>
        </div>
      </div>

      <div className="mono flex flex-wrap items-center gap-2.5 px-0 py-[8px] pb-[22px] text-[11px] tracking-[0.04em] text-ink-3">
        <span>{filteredRooms.length} ROOMS</span>
        <span>·</span>
        <span>SORT: {filter.sort === 'soon' ? '마감임박순' : '최신순'}</span>
        {filter.available ? (
          <>
            <span>·</span>
            <span className="text-ink-2">빈자리만</span>
          </>
        ) : null}
        {filter.game !== 'ALL' ? (
          <>
            <span>·</span>
            <span className="text-ink-2">{filter.game}</span>
          </>
        ) : null}
        {searchQuery.trim() ? (
          <>
            <span>·</span>
            <span className="text-ink-2">SEARCH: {searchQuery.trim()}</span>
          </>
        ) : null}
        {activeFilterCount > 0 ? (
          <button
            className="ml-2 border-0 bg-transparent text-[11px] text-accent"
            onClick={() => {
              setFilter({ available: false, game: 'ALL', sort: 'new' });
              setSearchQuery('');
            }}
            type="button"
          >
            ↺ 초기화
          </button>
        ) : null}
      </div>

      {filteredRooms.length === 0 ? (
        <div className="py-20 text-center">
          <div className="mono caps mb-2.5 text-[11px] tracking-[0.16em] text-ink-3">
            NO ROOMS
          </div>
          <div className="mb-4.5 text-sm text-ink-2">
            조건에 맞는 방이 없어요
          </div>
          <button
            className="gns-btn primary"
            onClick={() => setCreateRoomOpen(true)}
            type="button"
          >
            ＋ 직접 만들기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      )}

      <div className="mono mt-10 py-3.5 text-center text-[10px] tracking-[0.08em] text-ink-3">
        END_OF_FEED · 모집 1h / 방 24h · 방장 퇴장 시 즉시 폐쇄
      </div>

      <FilterPopover
        filter={filter}
        onClose={() => setFilterOpen(false)}
        open={filterOpen}
        setFilter={setFilter}
      />
      <MobileFilterSheet
        filter={filter}
        onClose={() => setMobileFilterOpen(false)}
        open={isMobile && mobileFilterOpen}
        setFilter={setFilter}
      />
      <MobileSearchSheet
        onClose={() => setMobileSearchOpen(false)}
        onQueryChange={setSearchQuery}
        open={isMobile && mobileSearchOpen}
        query={searchQuery}
        rooms={ROOMS}
      />
      <CreateRoomModal
        onClose={() => setCreateRoomOpen(false)}
        onCreate={() => {
          setCreateRoomOpen(false);
          router.push('/room');
        }}
        open={createRoomOpen}
      />
      {filteredRooms.length > 0 ? <FloatingFeed /> : null}
    </div>
  );
}
