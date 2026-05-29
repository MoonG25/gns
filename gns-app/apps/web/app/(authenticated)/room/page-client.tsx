'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import type { AppSession } from '@gns/types';
import { Avatar } from '@gns/ui';

type RoomPageClientProps = {
  session: AppSession;
};

type RoomMember = {
  host?: boolean;
  name: string;
  steamPublic?: boolean;
};

type ChatMessage =
  | {
      system: true;
      text: string;
    }
  | {
      from: string;
      host?: boolean;
      mine?: boolean;
      text: string;
      time: string;
    };

const MEMBERS: RoomMember[] = [
  { host: true, name: '레오', steamPublic: true },
  { name: '히든', steamPublic: false },
  { name: '미아', steamPublic: true },
  { name: '주니', steamPublic: false },
];

const STEAM_ROWS = [
  { host: true, name: '레오 (HOST)', status: '↗ STEAM' },
  { name: '히든', status: '↗ STEAM' },
  { name: '미아', status: '↗ STEAM' },
  { muted: true, name: '주니', status: '🔒 비공개' },
];

function GameCover({ size = 48 }: { size?: number }) {
  return (
    <div
      className="relative grid shrink-0 place-items-center overflow-hidden bg-[linear-gradient(135deg,hsl(350,45%,35%),hsl(350,25%,18%))] text-white"
      style={{ height: size, width: size }}
    >
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.3)_0_1px,transparent_1px_6px)] opacity-[0.18]" />
      <span className="mono relative text-[10px] font-bold tracking-[0.18em]">
        VAL
      </span>
      <span className="absolute right-1 top-1 size-3 border-r border-t border-white/70" />
    </div>
  );
}

function StatusTag({ children }: { children: string }) {
  return (
    <span className="mono inline-flex items-center gap-1 bg-[color-mix(in_srgb,var(--success)_12%,transparent)] px-2 py-1 text-[10px] font-semibold tracking-[0.08em] text-success">
      <span className="pulse size-1.5" />
      {children}
    </span>
  );
}

function fmtTime(minutes: number): string {
  const safeMinutes = Math.max(0, minutes);
  const wholeMinutes = Math.floor(safeMinutes);
  const seconds = Math.floor((safeMinutes % 1) * 60);

  return `${String(wholeMinutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function fmtLife(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = Math.floor(minutes % 60);

  return `${String(hours).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m`;
}

function RoomHud({
  lifeLeft,
  recruitLeft,
}: {
  lifeLeft: number;
  recruitLeft: number;
}) {
  const recruitPct = Math.min(1, Math.max(0, recruitLeft / 60));
  const lifePct = Math.min(1, Math.max(0, lifeLeft / (24 * 60)));

  return (
    <section className="surface flex flex-col gap-4 p-4 lg:flex-row lg:items-center">
      <Link className="gns-btn ghost w-fit" href="/lobby">
        ← 나가기
      </Link>

      <div className="hidden h-7 w-px bg-line-2 lg:block" />

      <div className="flex min-w-0 items-center gap-3">
        <GameCover />
        <div className="min-w-0">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <StatusTag>모집 중</StatusTag>
            <span className="mono text-[10px] text-ink-3">VALORANT</span>
          </div>
          <h1 className="truncate text-[15px] font-semibold">
            발로 듀오 구해요 플5 이상
          </h1>
        </div>
      </div>

      <div className="grid min-w-[300px] flex-1 border border-line bg-paper md:ml-auto md:max-w-[480px] md:grid-cols-[1fr_1px_1fr]">
        <div className="flex items-center gap-3 p-3">
          <svg height="36" viewBox="0 0 36 36" width="36">
            <circle
              cx="18"
              cy="18"
              fill="none"
              r="15"
              stroke="var(--paper-2)"
              strokeWidth="2.5"
            />
            <circle
              cx="18"
              cy="18"
              fill="none"
              r="15"
              stroke="var(--accent)"
              strokeDasharray={`${2 * Math.PI * 15 * recruitPct} ${2 * Math.PI * 15}`}
              strokeLinecap="round"
              strokeWidth="2.5"
              transform="rotate(-90 18 18)"
            />
            <text
              className="mono"
              dominantBaseline="middle"
              fill="var(--ink)"
              fontSize="10"
              fontWeight="700"
              textAnchor="middle"
              x="18"
              y="19"
            >
              {Math.floor(recruitLeft)}
            </text>
          </svg>
          <div>
            <div className="mono caps text-[9px] tracking-[0.16em] text-ink-3">
              모집 마감까지
            </div>
            <div className="mono tnum text-[22px] font-bold leading-none">
              {fmtTime(recruitLeft)}
            </div>
          </div>
        </div>

        <div className="hidden bg-line-2 md:block" />

        <div className="bg-paper-2/60 p-3">
          <div className="mono caps text-[9px] tracking-[0.16em] text-ink-3">
            방 폐쇄까지
          </div>
          <div className="mono tnum mt-1 text-base font-semibold text-ink-2">
            {fmtLife(lifeLeft)}
          </div>
          <div className="mt-2 h-1 bg-paper">
            <div
              className="h-full bg-ink-3"
              style={{ width: `${lifePct * 100}%` }}
            />
          </div>
        </div>
      </div>

      <Link className="gns-btn border-danger text-danger" href="/room/recap">
        방 종료
      </Link>
    </section>
  );
}

function MemberRow({ member, me }: { me?: boolean; member: RoomMember }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-line-3 px-1 py-2 last:border-b-0">
      <div className="relative">
        <Avatar
          nickname={member.name}
          presence="on"
          role={member.host ? 'host' : null}
          size={32}
          userId={member.name}
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 text-[13px] font-semibold">
          {member.name}
          {me ? (
            <span className="mono text-[9px] tracking-[0.1em] text-accent">
              (YOU)
            </span>
          ) : null}
        </div>
        <div className="mono mt-0.5 flex items-center gap-1.5 text-[10px] text-ink-3">
          {member.host ? 'HOST' : 'MEMBER'}
          {member.steamPublic ? (
            <span className="text-ink-2">· STEAM ↗</span>
          ) : null}
        </div>
      </div>
      {!me ? (
        <button className="gns-btn ghost px-2 py-1 text-[10px]" type="button">
          ⋯
        </button>
      ) : null}
    </div>
  );
}

function ChatBubble({ message }: { message: ChatMessage }) {
  if ('system' in message) {
    return (
      <div className="mono self-center bg-paper-2 px-3 py-1 text-[10px] uppercase tracking-[0.06em] text-ink-3">
        {'//'} {message.text}
      </div>
    );
  }

  if (message.mine) {
    return (
      <div className="flex max-w-[72%] flex-col items-end gap-1 self-end">
        <div
          className="bg-accent px-3 py-2 text-[13px] leading-5 text-accent-on"
          style={{
            clipPath:
              'polygon(0 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%)',
          }}
        >
          {message.text}
        </div>
        <span className="mono text-[9px] text-ink-3">{message.time}</span>
      </div>
    );
  }

  return (
    <div className="flex max-w-[72%] gap-2 self-start">
      <Avatar
        nickname={message.from}
        role={message.host ? 'host' : null}
        size={28}
        userId={message.from}
      />
      <div>
        <div className="mb-1 flex items-baseline gap-1.5">
          <span className="text-[11px] font-semibold">{message.from}</span>
          {message.host ? (
            <span className="mono text-[8px] tracking-[0.1em] text-ink-3">
              HOST
            </span>
          ) : null}
          <span className="mono text-[9px] text-ink-3">{message.time}</span>
        </div>
        <div
          className="border border-line-2 bg-paper-hi px-3 py-2 text-[13px] leading-5"
          style={{
            clipPath:
              'polygon(0 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%)',
          }}
        >
          {message.text}
        </div>
      </div>
    </div>
  );
}

function Stat2({
  color = 'var(--ink)',
  label,
  value,
}: {
  color?: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="mono caps text-[9px] tracking-[0.1em] text-ink-3">
        {label}
      </span>
      <span className="mono tnum text-[13px] font-semibold" style={{ color }}>
        {value}
      </span>
    </div>
  );
}

export function RoomPageClient({ session }: RoomPageClientProps) {
  const [recruitLeft, setRecruitLeft] = useState(47);
  const [lifeLeft, setLifeLeft] = useState(1385);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { system: true, text: '히든 님이 입장했습니다' },
    {
      from: '레오',
      host: true,
      text: '안녕하세요! 발로 듀오 구해요. 라디언트 정도 됩니다.',
      time: '13:01',
    },
    {
      from: '히든',
      text: '저 플래티넘 2인데 괜찮나요?',
      time: '13:02',
    },
    {
      from: '레오',
      host: true,
      text: '넵 환영이에요. 디스코드 있으세요?',
      time: '13:02',
    },
    { system: true, text: '미아 님이 입장했습니다' },
    { from: '미아', text: '안녕하세요!', time: '13:04' },
    { from: '주니', text: '저도 들어왔어요. 곧 켤게요', time: '13:08' },
    {
      from: '나',
      mine: true,
      text: '저 2분만 기다려주세요 켜는 중이에요',
      time: '13:12',
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRecruitLeft((currentValue) => Math.max(0, currentValue - 1 / 60));
      setLifeLeft((currentValue) => Math.max(0, currentValue - 1 / 60));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      behavior: 'smooth',
      top: scrollRef.current.scrollHeight,
    });
  }, [messages.length]);

  function send(): void {
    const trimmedInput = input.trim();

    if (!trimmedInput) {
      return;
    }

    const now = new Date();
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        from: '나',
        mine: true,
        text: trimmedInput,
        time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
      },
    ]);
    setInput('');
  }

  return (
    <div className="flex h-[calc(100vh-60px)] flex-col gap-3 overflow-hidden px-page py-4 text-ink">
      <RoomHud lifeLeft={lifeLeft} recruitLeft={recruitLeft} />

      <div className="grid min-h-0 flex-1 gap-3 xl:grid-cols-[260px_minmax(0,1fr)_300px]">
        <aside className="surface flex min-h-0 flex-col p-3.5">
          <div className="mono caps text-[10px] tracking-[0.16em] text-ink-3">
            CREW · 5/5
          </div>
          <div className="mt-2 min-h-0 flex-1 overflow-auto">
            {MEMBERS.map((member) => (
              <MemberRow key={member.name} member={member} />
            ))}
            <MemberRow
              me
              member={{
                name: session.user.nickname,
                steamPublic: true,
              }}
            />
          </div>
          <div className="mt-2 border-t border-line-2 pt-3">
            <div className="mono caps mb-1.5 text-[9px] tracking-[0.16em] text-ink-3">
              방 설명
            </div>
            <p className="text-[11px] leading-5 text-ink-2">
              플래티넘 이상 환영. 디스코드 음성 필수. 모집 1시간, 방은 최대
              24시간 유지돼요.
            </p>
          </div>
        </aside>

        <section className="surface flex min-h-0 flex-col">
          <div
            className="flex min-h-0 flex-1 flex-col gap-2 overflow-auto p-4"
            ref={scrollRef}
          >
            {messages.map((message, index) => (
              <ChatBubble key={`${index}-${message.text}`} message={message} />
            ))}
          </div>

          <div className="flex gap-2 border-t border-line-2 p-3">
            <input
              className="min-h-[42px] flex-1 border border-line-2 bg-paper-hi px-3 text-sm outline-none placeholder:text-ink-3 focus:border-ink"
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  send();
                }
              }}
              placeholder="메시지를 입력하세요... (Enter로 전송)"
              value={input}
            />
            <button
              className="gns-btn primary"
              disabled={!input.trim()}
              onClick={send}
              type="button"
            >
              전송
            </button>
          </div>

          <div className="mono flex justify-between px-4 pb-3 text-[9px] tracking-[0.06em] text-ink-3">
            <span>최대 500자 · 초당 3건</span>
            <span>※ 방 폐쇄 시 채팅 로그 삭제됨</span>
          </div>
        </section>

        <aside className="grid min-h-0 content-start gap-3 overflow-auto">
          <section className="surface p-3.5">
            <div className="mb-2 flex items-center justify-between">
              <div className="mono caps text-[10px] tracking-[0.16em] text-ink-3">
                INVITE
              </div>
            </div>
            <div
              className="bg-ink px-3 py-4 text-center text-paper"
              style={{
                clipPath:
                  'polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px))',
              }}
            >
              <div className="mono caps mb-1 text-[9px] tracking-[0.16em] opacity-50">
                ENTRY CODE
              </div>
              <div className="mono tnum text-[28px] font-bold tracking-[0.2em]">
                A3K7QM
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <button className="gns-btn ghost justify-center" type="button">
                코드
              </button>
              <Link
                className="gns-btn ghost justify-center"
                href="/invite/A3K7QM"
              >
                링크
              </Link>
            </div>
            <Link
              className="mono mt-2 block text-center text-[9px] tracking-[0.06em] text-ink-3 hover:text-ink"
              href="/invite/A3K7QM"
            >
              gns.gg/i/A3K7QM
            </Link>
          </section>

          <section className="surface p-3.5">
            <div className="mono caps mb-2 text-[10px] tracking-[0.16em] text-ink-3">
              STEAM // 같이 시작
            </div>
            <div className="grid gap-1.5">
              {STEAM_ROWS.map((row) => (
                <div
                  className={[
                    'flex items-center gap-2 border px-2 py-1.5',
                    row.muted
                      ? 'border-dashed border-ink-4 bg-paper-2 text-ink-3'
                      : 'border-line-2 bg-paper-hi',
                  ].join(' ')}
                  key={row.name}
                >
                  <Avatar
                    nickname={row.name}
                    role={row.host ? 'host' : null}
                    size={20}
                    userId={row.name}
                  />
                  <span className="min-w-0 flex-1 truncate text-[11px]">
                    {row.name}
                  </span>
                  <span className="mono text-[9px] text-accent">
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="surface p-3.5">
            <div className="mono caps mb-2 text-[10px] tracking-[0.16em] text-ink-3">
              방 수명 // TIMELINE
            </div>
            <div className="relative mb-2 h-8">
              <div className="absolute inset-x-0 top-3.5 h-0.5 bg-paper-2" />
              <div className="absolute left-0 top-3.5 h-0.5 w-[4.2%] bg-ink" />
              <div className="absolute left-[4.2%] top-0 bottom-0 w-0.5 bg-accent" />
              <div className="mono absolute left-[calc(4.2%+4px)] top-0 text-[8px] tracking-[0.08em] text-accent">
                모집 마감
              </div>
              <div className="absolute left-[4.2%] top-2.5 size-2 -translate-x-1 bg-ink" />
            </div>
            <div className="mono flex justify-between text-[10px] tracking-[0.06em] text-ink-3">
              <span>0h · 방 시작</span>
              <span>24h · 자동 폐쇄</span>
            </div>
            <hr className="my-2 border-0 border-t border-dashed border-line-2" />
            <div className="grid gap-1">
              <Stat2 label="모집 마감까지" value={fmtTime(recruitLeft)} />
              <Stat2
                color="var(--ink-2)"
                label="방 폐쇄까지"
                value={fmtLife(lifeLeft)}
              />
            </div>
            <p className="mono mt-2 text-[9px] leading-4 tracking-[0.06em] text-ink-3">
              ※ 방장이 나가면 즉시 폐쇄됩니다
              <br />※ 모집 마감 후 기존 멤버 대화는 계속
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
