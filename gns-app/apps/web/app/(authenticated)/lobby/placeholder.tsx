'use client';

import type { AppSession } from '@gns/types';
import { useState } from 'react';

import { Avatar, Banner, Button, Chip, Tabs } from '@gns/ui';

type LobbyPlaceholderProps = {
  session: AppSession;
};

export function LobbyPlaceholder({ session }: LobbyPlaceholderProps) {
  const [activeTab, setActiveTab] = useState('discover');
  const initialFilters = [
    'ranked',
    session.user.notificationsEnabled ? 'voice' : null,
  ].filter((value): value is string => value !== null);
  const [selectedFilters, setSelectedFilters] =
    useState<string[]>(initialFilters);
  const personalizedRooms = [
    {
      game: session.user.favoriteGames[0] ?? 'Valorant',
      host: session.user.nickname,
      id: 'room-hosting',
      members: '4 / 5',
      title: `${session.user.nickname}'s next ${session.user.favoriteGames[0] ?? 'ranked'} push`,
    },
    {
      game: session.user.favoriteGames[1] ?? 'LoL',
      host: 'LunaSupport',
      id: 'room-2',
      members: '2 / 5',
      title: 'Chill normals with voice',
    },
    {
      game: 'Apex',
      host: 'PixelTank',
      id: 'room-3',
      members: '1 / 3',
      title: 'Looking for one more carry',
    },
  ];

  const filters = [
    { id: 'ranked', label: 'Ranked' },
    { id: 'voice', label: 'Voice chat' },
    { id: 'newbie', label: 'Newbie friendly' },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-card border border-line bg-paper p-6 shadow-panel">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-3">
              Authenticated shell
            </p>
            <div className="space-y-2">
              <h1 className="font-display text-display-sm leading-none md:text-display-lg">
                Welcome back, {session.user.nickname}
              </h1>
              <p className="max-w-2xl text-sm leading-6 text-ink-2 md:text-base">
                Your {session.user.provider} session is live. Favorite games,
                notification preference, and role now feed directly into the
                lobby shell so the next batch can swap mock data for the real
                API without changing the layout contract.
              </p>
            </div>
          </div>
          <Button variant="primary">
            {session.user.role === 'host' ? 'Host room' : 'Join with code'}
          </Button>
        </div>
      </div>

      <Banner
        id="lobby-placeholder"
        title={`${session.notificationCount} session updates are waiting`}
      >
        Mobile now has a 56px top bar with left and right drawers, while desktop
        gets the 72px top bar and profile / notification affordances. Redirect
        recovery and session hydration are both active in this batch.
      </Banner>

      <Tabs
        active={activeTab}
        onChange={setActiveTab}
        tabs={[
          {
            count: 12 + session.user.favoriteGames.length,
            id: 'discover',
            label: 'Discover',
          },
          {
            count: session.user.favoriteGames.length + 2,
            id: 'saved',
            label: 'Saved',
          },
          {
            count: session.user.role === 'host' ? 3 : 1,
            id: 'hosting',
            label: 'Hosting',
          },
        ]}
      />

      <div className="flex gap-3 overflow-x-auto pb-2">
        {filters.map((filter) => {
          const isSelected = selectedFilters.includes(filter.id);

          return (
            <Chip
              key={filter.id}
              onClick={() => {
                setSelectedFilters((currentFilters) =>
                  isSelected
                    ? currentFilters.filter((item) => item !== filter.id)
                    : [...currentFilters, filter.id],
                );
              }}
              selected={isSelected}
              variant={filter.id === 'voice' ? 'accent' : 'default'}
            >
              {filter.label}
            </Chip>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {personalizedRooms.map((room) => (
          <article
            className="rounded-card border border-line-2 bg-paper p-5 shadow-card"
            key={room.id}
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
              {room.game}
            </p>
            <h2 className="mt-3 font-display text-2xl">{room.title}</h2>
            <div className="mt-4 flex items-center gap-3">
              <Avatar
                nickname={room.host}
                presence={room.host === session.user.nickname ? 'on' : 'off'}
                role={
                  room.host === session.user.nickname ? session.user.role : null
                }
                userId={room.id}
              />
              <div>
                <p className="text-sm text-ink">{room.host}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-ink-3">
                  {room.members}
                </p>
              </div>
            </div>
            <Button className="mt-5" fullWidth variant="ghost">
              {room.host === session.user.nickname ? 'Open room' : 'Enter room'}
            </Button>
          </article>
        ))}
      </div>
    </div>
  );
}
