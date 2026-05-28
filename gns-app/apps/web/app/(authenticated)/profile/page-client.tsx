'use client';

import type { AppSession, ProfileExperience } from '@gns/types';
import { Avatar, Chip } from '@gns/ui';

type ProfilePageClientProps = {
  experience: ProfileExperience;
  session: AppSession;
};

export function ProfilePageClient({
  experience,
  session,
}: ProfilePageClientProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-card border border-line bg-paper p-6 shadow-panel">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Avatar
              nickname={session.user.nickname}
              presence={session.user.presence === 'on' ? 'on' : 'off'}
              role={session.user.role}
              size={56}
              userId={session.user.id}
            />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
                Profile
              </p>
              <h1 className="mt-2 font-display text-3xl">
                {experience.heading}
              </h1>
              <p className="mt-2 text-sm text-ink-2">
                Provider: {session.user.provider} · Presence:{' '}
                {session.user.presence}
              </p>
            </div>
          </div>
          <Chip selected variant="accent">
            {session.user.role}
          </Chip>
        </div>
      </section>

      <section className="rounded-card border border-line-2 bg-paper p-5 shadow-card">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
          {experience.favoriteGamesHeading}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {session.user.favoriteGames.map((game) => (
            <Chip key={game} selected variant="accent">
              {game}
            </Chip>
          ))}
        </div>
      </section>

      <section className="rounded-card border border-line-2 bg-paper p-5 shadow-card">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
          {experience.notificationHeading}
        </p>
        <div className="mt-4 rounded-card border border-line-2 bg-paper-hi p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-ink">
                {experience.notificationHeading}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ink-3">
                {experience.notificationDescription}
              </p>
            </div>
            <Chip selected={session.user.notificationsEnabled} variant="accent">
              {session.user.notificationsEnabled ? 'Enabled' : 'Muted'}
            </Chip>
          </div>
        </div>
      </section>
    </div>
  );
}
