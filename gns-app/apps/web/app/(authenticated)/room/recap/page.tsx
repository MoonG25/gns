'use client';

import Link from 'next/link';

import { Avatar } from '@gns/ui';

const MEMBERS = [
  { added: false, dur: '1h 32m', gameId: 'mia#KR1', name: '미아' },
  { added: true, dur: '1h 32m', gameId: 'leo#KR1', name: '레오' },
  { added: false, dur: '47m', gameId: 'juni#KR1', name: '주니' },
  { added: false, dur: '1h 12m', gameId: 'hodu#KR1', name: '호두' },
];

function GameCover() {
  return (
    <div className="relative grid size-12 shrink-0 place-items-center overflow-hidden bg-[linear-gradient(135deg,hsl(350,45%,35%),hsl(350,25%,18%))] text-white">
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.3)_0_1px,transparent_1px_6px)] opacity-[0.18]" />
      <span className="mono relative text-[10px] font-bold tracking-[0.18em]">
        VAL
      </span>
      <span className="absolute right-1 top-1 size-3 border-r border-t border-white/70" />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="surface p-3">
      <div className="mono caps text-[9px] tracking-[0.14em] text-ink-3">
        {label}
      </div>
      <div className="display tnum mt-1 text-[22px] font-bold tracking-[-0.02em]">
        {value}
      </div>
    </div>
  );
}

export default function RoomRecapPage() {
  return (
    <main className="flex min-h-[calc(100vh-60px)] justify-center bg-bg bg-[linear-gradient(var(--line-3)_1px,transparent_1px),linear-gradient(90deg,var(--line-3)_1px,transparent_1px)] bg-[size:32px_32px] px-page py-12 text-ink">
      <section className="w-full max-w-[680px]">
        <div className="mono caps mb-4 text-center text-[11px] tracking-[0.22em] text-ink-3">
          ROOM {'//'} 종료됨
        </div>

        <h1 className="display m-0 text-center text-[36px] font-bold leading-[1.1] tracking-[-0.02em]">
          잘 만났어요
        </h1>
        <p className="mb-7 mt-2 text-center text-[13px] leading-6 text-ink-2">
          이 방은 종료됐어요. 함께한 사람들과 다시 만나고 싶다면 친구로 추가해
          보세요.
        </p>

        <div className="surface-hi mb-5 flex items-center gap-3 p-4">
          <GameCover />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold">
              발로 듀오 구해요 / 플5 이상
            </div>
            <div className="mono mt-1 text-[10px] text-ink-3">
              VALORANT · 5/5 모집 완료 · 1시간 32분 머무름
            </div>
          </div>
          <span className="mono bg-[color-mix(in_srgb,var(--success)_12%,transparent)] px-2 py-1 text-[10px] font-semibold tracking-[0.1em] text-success">
            ✓ 정상 종료
          </span>
        </div>

        <div className="mb-6 grid gap-1.5 sm:grid-cols-4">
          <Stat label="함께한 멤버" value="5" />
          <Stat label="머문 시간" value="1h 32m" />
          <Stat label="주고받은 메시지" value="247" />
          <Stat label="새 친구" value="+1" />
        </div>

        <div className="mono caps mb-2.5 text-[10px] tracking-[0.16em] text-ink-3">
          함께한 사람들
        </div>
        <div className="surface mb-7 overflow-hidden">
          {MEMBERS.map((member, index) => (
            <div
              className="flex items-center gap-3 border-b border-line-3 p-3.5 last:border-b-0"
              key={member.name}
            >
              <Avatar nickname={member.name} size={36} userId={member.name} />
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold">{member.name}</div>
                <div className="mono mt-1 text-[10px] tracking-[0.02em] text-ink-3">
                  {member.gameId} · {member.dur}
                </div>
              </div>
              {member.added ? (
                <span className="mono bg-[color-mix(in_srgb,var(--success)_12%,transparent)] px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-success">
                  ✓ 친구
                </span>
              ) : (
                <button className="gns-btn ghost" type="button">
                  + 친구 추가
                </button>
              )}
              <button
                className="gns-btn ghost hidden sm:inline-flex"
                type="button"
              >
                프로필 →
              </button>
              <span className="mono hidden w-5 text-right text-[10px] text-ink-3 md:inline">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Link
            className="gns-btn ghost lg flex-1 justify-center"
            href="/lobby"
          >
            로비로
          </Link>
          <Link
            className="gns-btn primary lg flex-[1.5] justify-center"
            href="/room"
          >
            같은 멤버로 다시 만들기 ↻
          </Link>
        </div>
        <p className="mono mt-3 text-center text-[10px] leading-5 tracking-[0.04em] text-ink-3">
          다시 만들기는 모든 멤버에게 알림을 보내요 · 거부할 수 있어요
        </p>
      </section>
    </main>
  );
}
