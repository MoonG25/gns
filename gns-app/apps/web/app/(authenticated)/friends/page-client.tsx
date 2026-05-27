'use client';

import type { AppSession } from '@gns/types';
import { Avatar, Button, Chip } from '@gns/ui';

const FRIEND_GROUPS = [
  {
    label: 'Ready now',
    people: [
      { game: 'Valorant', nickname: 'LunaSupport', presence: 'on' as const },
      { game: 'TFT', nickname: 'DraftFox', presence: 'on' as const },
    ],
  },
  {
    label: 'Follow up later',
    people: [
      { game: 'LoL', nickname: 'QueueMint', presence: 'off' as const },
      { game: 'Apex', nickname: 'PatchScout', presence: 'off' as const },
    ],
  },
];

type FriendsPageClientProps = {
  session: AppSession;
};

export function FriendsPageClient({ session }: FriendsPageClientProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-card border border-line bg-paper p-6 shadow-panel">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
          Friends
        </p>
        <h1 className="mt-3 font-display text-3xl">
          {session.user.nickname}&apos;s squad radar
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-2">
          Friends now reflect the active session persona. The next API batch can
          replace these cards with live relationship edges and invite status.
        </p>
      </section>

      {FRIEND_GROUPS.map((group) => (
        <section
          className="rounded-card border border-line-2 bg-paper p-5 shadow-card"
          key={group.label}
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
                {group.label}
              </p>
              <p className="mt-2 text-sm text-ink-2">
                Best matches for {session.user.favoriteGames.join(' / ')}
              </p>
            </div>
            <Chip selected variant="accent">
              {group.people.length} players
            </Chip>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {group.people.map((person) => (
              <article
                className="rounded-card border border-line-2 bg-paper-hi p-4"
                key={person.nickname}
              >
                <div className="flex items-center gap-3">
                  <Avatar
                    nickname={person.nickname}
                    presence={person.presence}
                    userId={person.nickname}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-ink">{person.nickname}</p>
                    <p className="text-xs uppercase tracking-[0.14em] text-ink-3">
                      {person.game}
                    </p>
                  </div>
                  <Button variant="ghost">
                    {person.presence === 'on' ? 'Invite' : 'Ping later'}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
