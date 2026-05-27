'use client';

import { type KeyboardEvent } from 'react';

import { Tabs, type TabsItem } from '../Tabs';
import { cn } from '../lib/cn';

export type SegmentedControlOption = TabsItem;

export type SegmentedControlProps = {
  fullWidth?: boolean;
  onChange: (id: string) => void;
  options: SegmentedControlOption[];
  value: string;
};

export function SegmentedControl({
  fullWidth = true,
  onChange,
  options,
  value,
}: SegmentedControlProps) {
  function getOption(index: number): SegmentedControlOption | null {
    return options[index] ?? null;
  }

  function focusOption(index: number): void {
    if (typeof document === 'undefined') {
      return;
    }

    const target = document.querySelector<HTMLButtonElement>(
      `[data-segmented-index="${index}"]`,
    );
    target?.focus();
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ): void {
    const nextIndex = index === options.length - 1 ? 0 : index + 1;
    const previousIndex = index === 0 ? options.length - 1 : index - 1;
    const nextOption = getOption(nextIndex);
    const previousOption = getOption(previousIndex);
    const firstOption = getOption(0);
    const lastOption = getOption(options.length - 1);

    switch (event.key) {
      case 'ArrowRight':
        if (nextOption) {
          event.preventDefault();
          onChange(nextOption.id);
          focusOption(nextIndex);
        }
        break;
      case 'ArrowLeft':
        if (previousOption) {
          event.preventDefault();
          onChange(previousOption.id);
          focusOption(previousIndex);
        }
        break;
      case 'Home':
        if (firstOption) {
          event.preventDefault();
          onChange(firstOption.id);
          focusOption(0);
        }
        break;
      case 'End':
        if (lastOption) {
          event.preventDefault();
          onChange(lastOption.id);
          focusOption(options.length - 1);
        }
        break;
      default:
        break;
    }
  }

  if (options.length >= 5) {
    return <Tabs active={value} onChange={onChange} tabs={options} />;
  }

  return (
    <div
      aria-label="Segmented control"
      className={cn(
        'grid gap-2 rounded-card border border-line-2 bg-paper-hi p-2',
        fullWidth
          ? 'w-full grid-cols-[repeat(auto-fit,minmax(0,1fr))]'
          : 'inline-grid grid-flow-col',
      )}
      role="tablist"
    >
      {options.map((option, index) => {
        const isActive = option.id === value;

        return (
          <button
            key={option.id}
            aria-selected={isActive}
            className={cn(
              'inline-flex min-h-touch-md items-center justify-center gap-2 rounded-card border px-3 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/20',
              isActive
                ? 'border-line bg-ink text-paper'
                : 'border-transparent bg-transparent text-ink-2 hover:border-line-2 hover:bg-paper hover:text-ink',
            )}
            data-segmented-index={index}
            onClick={() => onChange(option.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            role="tab"
            tabIndex={isActive ? 0 : -1}
            type="button"
          >
            <span>{option.label}</span>
            {typeof option.count === 'number' ? (
              <span
                className={cn(
                  'font-mono text-xs',
                  isActive ? 'text-paper/80' : 'text-ink-3',
                )}
              >
                {option.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
