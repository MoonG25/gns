import {
  forwardRef,
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';

import { cn } from '../lib/cn';

export type ChipVariant = 'default' | 'accent' | 'danger';

export type ChipProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> & {
  children: ReactNode;
  onRemove?: () => void;
  removableLabel?: string;
  selected?: boolean;
  variant?: ChipVariant;
};

const CHIP_VARIANTS: Record<ChipVariant, string> = {
  default:
    'border-line-2 bg-paper-hi text-ink-2 hover:border-line hover:text-ink',
  accent: 'border-accent bg-accent text-accent-on hover:brightness-95',
  danger: 'border-danger bg-danger text-paper hover:brightness-95',
};

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  {
    children,
    className,
    onClick,
    onKeyDown,
    onRemove,
    removableLabel = 'Remove item',
    selected = false,
    type = 'button',
    variant = 'default',
    ...props
  },
  ref,
) {
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>): void {
    onKeyDown?.(event);
    if (!event.defaultPrevented && onRemove && event.key === 'Backspace') {
      event.preventDefault();
      onRemove();
    }
  }

  return (
    <span
      className={cn(
        'inline-flex min-h-touch-sm items-center gap-2 rounded-full border px-3 py-2 text-xs font-mono uppercase tracking-[0.14em] transition',
        selected ? 'border-line bg-ink text-paper' : CHIP_VARIANTS[variant],
        className,
      )}
    >
      <button
        {...props}
        ref={ref}
        aria-pressed={selected}
        className="rounded-full bg-transparent p-0 text-inherit outline-none focus-visible:ring-4 focus-visible:ring-accent/20"
        onClick={onClick}
        onKeyDown={handleKeyDown}
        role="button"
        type={type}
      >
        {children}
      </button>
      {onRemove ? (
        <button
          aria-label={removableLabel}
          className="inline-flex min-h-6 min-w-6 items-center justify-center rounded-full border border-current/20 bg-transparent p-0 text-[10px] outline-none focus-visible:ring-4 focus-visible:ring-accent/20"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onRemove();
          }}
          type="button"
        >
          ×
        </button>
      ) : null}
    </span>
  );
});
