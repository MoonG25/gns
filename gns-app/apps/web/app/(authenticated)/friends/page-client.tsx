'use client';

import type { AppSession, FriendsExperience } from '@gns/types';
import { Avatar, Button, Chip } from '@gns/ui';

type FriendsPageClientProps = {
  experience: FriendsExperience;
  session: AppSession;
};

export function FriendsPageClient({
  experience,
  session,
}: FriendsPageClientProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-card border border-line bg-paper p-6 shadow-panel">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
          Friends
        </p>
        <h1 className="mt-3 font-display text-3xl">{experience.heading}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-2">
          {experience.intro}
        </p>
      </section>

      {experience.groups.map((group) => (
        <section
          className="rounded-card border border-line-2 bg-paper p-5 shadow-card"
          key={group.label}
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
                {group.label}
              </p>
              <p className="mt-2 text-sm text-ink-2">{group.summary}</p>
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
