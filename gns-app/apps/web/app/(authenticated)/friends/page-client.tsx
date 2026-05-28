'use client';

import Link from 'next/link';

import type { AppSession, FriendMatch, FriendsExperience } from '@gns/types';
import { Avatar, Chip } from '@gns/ui';

type FriendsPageClientProps = {
  experience: FriendsExperience;
  session: AppSession;
};

const RECENT_MEMBERS = [
  {
    added: true,
    duration: '1h 32m',
    gameId: 'VALORANT · 플래티넘',
    name: '미아',
  },
  {
    added: false,
    duration: '48m',
    gameId: 'APEX · 랭크',
    name: '히든',
  },
  {
    added: false,
    duration: '24m',
    gameId: 'LOL · 칼바람',
    name: '봄비',
  },
];

const FILTERS = ['전체', '온라인', '최근 함께함', '즐겨찾기'];

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="surface p-3">
      <p className="mono caps text-[9px] tracking-[0.14em] text-ink-3">
        {label}
      </p>
      <p className="display tnum mt-1 text-[24px] font-bold tracking-[-0.02em]">
        {value}
      </p>
    </div>
  );
}

function StatusTag({ online }: { online: boolean }) {
  return (
    <span
      className={[
        'mono inline-flex items-center gap-1 px-2 py-1 text-[10px] font-semibold tracking-[0.08em]',
        online
          ? 'bg-[color-mix(in_srgb,var(--success)_12%,transparent)] text-success'
          : 'bg-paper-2 text-ink-3',
      ].join(' ')}
    >
      <span
        className={['size-1.5', online ? 'bg-success pulse' : 'bg-ink-4'].join(
          ' ',
        )}
      />
      {online ? 'ONLINE' : 'LATER'}
    </span>
  );
}

function FriendRow({ index, person }: { index: number; person: FriendMatch }) {
  const online = person.presence === 'on';

  return (
    <article className="flex items-center gap-3 border-b border-line-3 p-3 last:border-b-0">
      <span className="mono w-6 shrink-0 text-[10px] text-ink-3">
        {String(index + 1).padStart(2, '0')}
      </span>
      <Avatar
        nickname={person.nickname}
        presence={person.presence}
        size={40}
        userId={person.nickname}
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate text-sm font-semibold text-ink">
            {person.nickname}
          </p>
          <StatusTag online={online} />
        </div>
        <p className="mono mt-1 text-[10px] uppercase tracking-[0.06em] text-ink-3">
          {person.game} · 최근 매칭 적합도 {online ? '94' : '72'}%
        </p>
      </div>
      <div className="hidden shrink-0 gap-2 sm:flex">
        <button className="gns-btn ghost" type="button">
          프로필 →
        </button>
        <button
          className={online ? 'gns-btn primary' : 'gns-btn ghost'}
          type="button"
        >
          {online ? '초대' : '나중에 핑'}
        </button>
      </div>
    </article>
  );
}

function RecentMemberRow({
  index,
  member,
}: {
  index: number;
  member: (typeof RECENT_MEMBERS)[number];
}) {
  return (
    <div className="flex items-center gap-3 border-b border-line-3 p-3 last:border-b-0">
      <Avatar nickname={member.name} size={36} userId={member.name} />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-semibold">{member.name}</p>
        <p className="mono mt-0.5 text-[10px] tracking-[0.02em] text-ink-3">
          {member.gameId} · {member.duration}
        </p>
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
      <span className="mono hidden w-5 text-right text-[10px] text-ink-3 md:inline">
        {String(index + 1).padStart(2, '0')}
      </span>
    </div>
  );
}

export function FriendsPageClient({
  experience,
  session,
}: FriendsPageClientProps) {
  const allPeople = experience.groups.flatMap((group) => group.people);
  const onlineCount = allPeople.filter(
    (person) => person.presence === 'on',
  ).length;
  const primaryGame = session.user.favoriteGames[0] ?? 'VALORANT';

  return (
    <div className="min-h-[calc(100vh-60px)] bg-bg px-page py-7 text-ink">
      <div className="mx-auto grid max-w-[1180px] gap-5">
        <section className="surface relative overflow-hidden p-5 md:p-6">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--line-3)_1px,transparent_1px),linear-gradient(90deg,var(--line-3)_1px,transparent_1px)] bg-[size:32px_32px] opacity-70" />
          <div className="relative grid gap-5 lg:grid-cols-[1fr_320px]">
            <div>
              <p className="mono caps text-[11px] tracking-[0.22em] text-ink-3">
                FRIENDS // RADAR
              </p>
              <h1 className="display mt-3 max-w-[680px] text-[34px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[48px]">
                같이 할 사람을
                <br />
                다시 찾는 가장 빠른 곳
              </h1>
              <p className="mt-4 max-w-[620px] text-sm leading-6 text-ink-2">
                {session.user.nickname}님의 최근 방, 즐겨찾는 게임, 온라인
                상태를 묶어 지금 바로 초대할 친구와 나중에 핑할 친구를 나눠
                보여줘요.
              </p>
              <p className="sr-only">{experience.heading}</p>
              <p className="sr-only">{experience.intro}</p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Stat
                label="친구"
                value={String(allPeople.length + 8).padStart(2, '0')}
              />
              <Stat
                label="온라인"
                value={String(onlineCount).padStart(2, '0')}
              />
              <Stat label="최근 방" value="04" />
              <Stat label="새 친구" value="+1" />
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-3 border border-line-2 bg-paper-hi p-3 md:flex-row md:items-center">
          <div className="flex min-h-[40px] flex-1 items-center border border-line-2 bg-paper px-3">
            <span className="mono caps mr-3 text-[9px] tracking-[0.16em] text-ink-3">
              SEARCH
            </span>
            <input
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink-3"
              placeholder="닉네임, 게임, 최근 방으로 찾기"
            />
          </div>
          <div className="flex gap-1 overflow-x-auto">
            {FILTERS.map((filter, index) => (
              <button
                className={[
                  'gns-btn ghost',
                  index === 1 ? 'border-ink bg-ink text-paper' : '',
                ].join(' ')}
                key={filter}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="grid gap-5">
            {experience.groups.map((group, groupIndex) => (
              <section className="surface overflow-hidden" key={group.label}>
                <div className="flex items-start justify-between gap-4 border-b border-line-2 p-4">
                  <div>
                    <p className="mono caps text-[10px] tracking-[0.16em] text-ink-3">
                      {String(groupIndex + 1).padStart(2, '0')} {'//'}{' '}
                      {group.label}
                    </p>
                    <h2 className="display mt-1 text-xl font-bold">
                      {groupIndex === 0
                        ? '지금 초대 가능'
                        : '나중에 다시 만나기'}
                    </h2>
                    <p className="mt-2 max-w-[560px] text-xs leading-5 text-ink-2">
                      {group.summary}
                    </p>
                  </div>
                  <Chip selected={groupIndex === 0} variant="accent">
                    {group.people.length} PLAYERS
                  </Chip>
                </div>

                <div>
                  {group.people.map((person, index) => (
                    <FriendRow
                      index={index}
                      key={person.nickname}
                      person={person}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>

          <aside className="grid content-start gap-5">
            <section className="surface-hi p-4">
              <p className="mono caps text-[10px] tracking-[0.16em] text-ink-3">
                ROOM // 종료됨
              </p>
              <h2 className="display mt-2 text-[26px] font-bold tracking-[-0.02em]">
                잘 만났어요
              </h2>
              <p className="mt-2 text-xs leading-5 text-ink-2">
                방이 종료된 뒤에도 함께한 사람들과 다시 이어질 수 있어요.
              </p>

              <div className="surface mt-4 flex items-center gap-3 p-3">
                <div className="grid size-12 place-items-center bg-ink text-paper">
                  <span className="mono text-[10px] font-bold">
                    {primaryGame.slice(0, 3).toUpperCase()}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {primaryGame} 다시 같이 할 사람
                  </p>
                  <p className="mono mt-1 text-[10px] text-ink-3">
                    5/5 모집 완료 · 1시간 32분 머무름
                  </p>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-1.5">
                <Stat label="함께한 멤버" value="5" />
                <Stat label="메시지" value="247" />
              </div>
            </section>

            <section className="surface overflow-hidden">
              <div className="border-b border-line-2 p-4">
                <p className="mono caps text-[10px] tracking-[0.16em] text-ink-3">
                  함께한 사람들
                </p>
              </div>
              {RECENT_MEMBERS.map((member, index) => (
                <RecentMemberRow
                  index={index}
                  key={member.name}
                  member={member}
                />
              ))}
            </section>

            <section className="surface border-accent p-4">
              <p className="mono caps text-[10px] tracking-[0.16em] text-accent">
                QUICK INVITE
              </p>
              <p className="mt-2 text-sm font-semibold">
                5자리 코드만 알려주면 바로 들어와요.
              </p>
              <div className="mono mt-3 flex items-center justify-between border border-line-2 bg-paper-hi px-3 py-2 text-[18px] font-bold tracking-[0.18em]">
                A3K7Q
                <button className="gns-btn primary" type="button">
                  복사
                </button>
              </div>
              <div className="mt-4 flex gap-2">
                <Link
                  className="gns-btn ghost flex-1 justify-center"
                  href="/lobby"
                >
                  로비로
                </Link>
                <button
                  className="gns-btn primary flex-1 justify-center"
                  type="button"
                >
                  다시 만들기 ↻
                </button>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
