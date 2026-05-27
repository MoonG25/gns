'use client';

import {
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type TouchEvent,
} from 'react';

import { Button } from '../Button';
import { cn } from '../lib/cn';
import {
  useBodyScrollLock,
  useEscapeToClose,
  useFocusTrap,
} from '../lib/overlay';

export type DrawerSide = 'left' | 'right';

export type DrawerProps = {
  children: ReactNode;
  className?: string;
  dismissible?: boolean;
  onClose: () => void;
  open: boolean;
  side?: DrawerSide;
  title: string;
  width?: number | string;
};

function resolveWidth(width: number | string): string {
  return typeof width === 'number' ? `${width}px` : width;
}

export function Drawer({
  children,
  className,
  dismissible = true,
  onClose,
  open,
  side = 'left',
  title,
  width = 'min(85vw, 350px)',
}: DrawerProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const { handleKeyDown } = useFocusTrap(open, panelRef);

  useBodyScrollLock(open);
  useEscapeToClose(open, dismissible, onClose);

  if (!open) {
    return null;
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>): void {
    setTouchStartX(event.touches[0]?.clientX ?? null);
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>): void {
    if (!dismissible || touchStartX === null) {
      return;
    }

    const endPoint = event.changedTouches[0]?.clientX ?? touchStartX;
    const delta = endPoint - touchStartX;
    const shouldClose = side === 'left' ? delta < -56 : delta > 56;

    if (shouldClose) {
      onClose();
    }
  }

  const panelStyle: CSSProperties = {
    width: resolveWidth(width),
    paddingLeft:
      side === 'left' ? 'calc(1rem + env(safe-area-inset-left))' : '1rem',
    paddingRight:
      side === 'right' ? 'calc(1rem + env(safe-area-inset-right))' : '1rem',
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <button
        aria-hidden="true"
        className="absolute inset-0 bg-ink/60"
        onClick={() => {
          if (dismissible) {
            onClose();
          }
        }}
        type="button"
      />
      <div
        aria-labelledby={titleId}
        aria-modal="true"
        className={cn(
          'relative z-10 flex h-full flex-col gap-4 border-line bg-paper py-4 shadow-panel',
          side === 'left'
            ? 'border-r sm:rounded-r-card'
            : 'ml-auto border-l sm:rounded-l-card',
          className,
        )}
        onKeyDown={handleKeyDown}
        onTouchEnd={handleTouchEnd}
        onTouchStart={handleTouchStart}
        ref={panelRef}
        role="dialog"
        style={panelStyle}
      >
        <div className="flex items-start justify-between gap-4 pr-1">
          <div className="space-y-1">
            <p className="text-label uppercase tracking-[0.18em] text-ink-3">
              Drawer
            </p>
            <h2 className="font-display text-xl text-ink" id={titleId}>
              {title}
            </h2>
          </div>
          {dismissible ? (
            <Button
              aria-label="Close drawer"
              icon={<span aria-hidden="true">×</span>}
              iconOnly
              onClick={onClose}
              size="sm"
              variant="ghost"
            />
          ) : null}
        </div>
        <div className="overflow-y-auto pr-1 text-body text-ink-2">
          {children}
        </div>
      </div>
    </div>
  );
}
