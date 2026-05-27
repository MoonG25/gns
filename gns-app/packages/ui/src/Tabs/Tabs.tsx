'use client';

import { type KeyboardEvent } from 'react';

import { cn } from '../lib/cn';

export type TabsItem = {
  count?: number;
  id: string;
  label: string;
};

export type TabsProps = {
  active: string;
  onChange: (id: string) => void;
  tabs: TabsItem[];
};

export function Tabs({ active, onChange, tabs }: TabsProps) {
  function getTab(index: number): TabsItem | null {
    return tabs[index] ?? null;
  }

  function focusTab(index: number): void {
    if (typeof document === 'undefined') {
      return;
    }

    const target = document.querySelector<HTMLButtonElement>(
      `[data-tabs-index="${index}"]`,
    );
    target?.focus();
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ): void {
    const nextIndex = index === tabs.length - 1 ? 0 : index + 1;
    const previousIndex = index === 0 ? tabs.length - 1 : index - 1;
    const nextTab = getTab(nextIndex);
    const previousTab = getTab(previousIndex);
    const firstTab = getTab(0);
    const lastTab = getTab(tabs.length - 1);

    switch (event.key) {
      case 'ArrowRight':
        if (nextTab) {
          event.preventDefault();
          onChange(nextTab.id);
          focusTab(nextIndex);
        }
        break;
      case 'ArrowLeft':
        if (previousTab) {
          event.preventDefault();
          onChange(previousTab.id);
          focusTab(previousIndex);
        }
        break;
      case 'Home':
        if (firstTab) {
          event.preventDefault();
          onChange(firstTab.id);
          focusTab(0);
        }
        break;
      case 'End':
        if (lastTab) {
          event.preventDefault();
          onChange(lastTab.id);
          focusTab(tabs.length - 1);
        }
        break;
      default:
        break;
    }
  }

  return (
    <div
      aria-label="Tabs"
      className="flex gap-2 overflow-x-auto rounded-card border border-line-2 bg-paper p-2"
      role="tablist"
    >
      {tabs.map((tab, index) => {
        const isActive = tab.id === active;

        return (
          <button
            key={tab.id}
            aria-selected={isActive}
            className={cn(
              'inline-flex min-h-touch-md items-center gap-2 rounded-card border px-4 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/20',
              isActive
                ? 'border-line bg-ink text-paper'
                : 'border-transparent bg-transparent text-ink-2 hover:border-line-2 hover:bg-paper-hi hover:text-ink',
            )}
            data-tabs-index={index}
            id={`tab-${tab.id}`}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            role="tab"
            tabIndex={isActive ? 0 : -1}
            type="button"
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' ? (
              <span
                className={cn(
                  'font-mono text-xs',
                  isActive ? 'text-paper/80' : 'text-ink-3',
                )}
              >
                {tab.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
