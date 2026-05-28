'use client';

import type { AppSession, LobbyExperience } from '@gns/types';
import { useState } from 'react';

import { Avatar, Banner, Button, Chip, Tabs } from '@gns/ui';

type LobbyPlaceholderProps = {
  experience: LobbyExperience;
  session: AppSession;
};

export function LobbyPlaceholder({
  experience,
  session,
}: LobbyPlaceholderProps) {
  const [activeTab, setActiveTab] = useState('discover');
  const initialFilters = experience.filters
    .filter((filter) => filter.selected)
    .map((filter) => filter.id);
  const [selectedFilters, setSelectedFilters] =
    useState<string[]>(initialFilters);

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
                {experience.heading}
              </h1>
              <p className="max-w-2xl text-sm leading-6 text-ink-2 md:text-base">
                {experience.intro}
              </p>
            </div>
          </div>
          <Button variant="primary">{experience.ctaLabel}</Button>
        </div>
      </div>

      <Banner id="lobby-placeholder" title={experience.bannerTitle}>
        {experience.bannerDescription}
      </Banner>

      <Tabs active={activeTab} onChange={setActiveTab} tabs={experience.tabs} />

      <div className="flex gap-3 overflow-x-auto pb-2">
        {experience.filters.map((filter) => {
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
        {experience.rooms.map((room) => (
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
                presence={room.isHostedByUser ? 'on' : 'off'}
                role={room.isHostedByUser ? session.user.role : null}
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
              {room.isHostedByUser ? 'Open room' : 'Enter room'}
            </Button>
          </article>
        ))}
      </div>
    </div>
  );
}
