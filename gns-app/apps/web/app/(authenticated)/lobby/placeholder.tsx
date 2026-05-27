'use client';

import { useState } from 'react';

import { Avatar, Banner, Button, Chip, Tabs } from '@gns/ui';

const ROOMS = [
  {
    game: 'Valorant',
    host: 'NovaHost',
    id: 'room-1',
    members: '3 / 5',
    title: 'Ranked grind after dinner',
  },
  {
    game: 'LoL',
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

export function LobbyPlaceholder() {
  const [activeTab, setActiveTab] = useState('discover');
  const [selectedFilters, setSelectedFilters] = useState<string[]>(['ranked']);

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
                Lobby placeholder inside the new app shell
              </h1>
              <p className="max-w-2xl text-sm leading-6 text-ink-2 md:text-base">
                Real room data, search, and create-room flows land in the next
                batch. For now this page proves layout, navigation, and
                responsive shell behavior.
              </p>
            </div>
          </div>
          <Button variant="primary">Create room</Button>
        </div>
      </div>

      <Banner id="lobby-placeholder" title="Shell skeleton is live">
        Mobile now has a 56px top bar with left and right drawers, while desktop
        gets the 72px top bar and profile / notification affordances.
      </Banner>

      <Tabs
        active={activeTab}
        onChange={setActiveTab}
        tabs={[
          { count: 18, id: 'discover', label: 'Discover' },
          { count: 5, id: 'saved', label: 'Saved' },
          { count: 3, id: 'hosting', label: 'Hosting' },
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
        {ROOMS.map((room) => (
          <article
            className="rounded-card border border-line-2 bg-paper p-5 shadow-card"
            key={room.id}
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
              {room.game}
            </p>
            <h2 className="mt-3 font-display text-2xl">{room.title}</h2>
            <div className="mt-4 flex items-center gap-3">
              <Avatar nickname={room.host} presence="on" userId={room.id} />
              <div>
                <p className="text-sm text-ink">{room.host}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-ink-3">
                  {room.members}
                </p>
              </div>
            </div>
            <Button className="mt-5" fullWidth variant="ghost">
              Enter room
            </Button>
          </article>
        ))}
      </div>
    </div>
  );
}
