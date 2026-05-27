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
  useIsMobileViewport,
} from '../lib/overlay';

export type SheetSnapPoint = 'auto' | number | string;

export type SheetProps = {
  children: ReactNode;
  className?: string;
  desktopFallback?: 'dialog' | 'sheet';
  dismissible?: boolean;
  dragHandle?: boolean;
  onClose: () => void;
  open: boolean;
  snapPoints?: SheetSnapPoint[];
  title: string;
};

function resolveMaxHeight(snapPoints: SheetSnapPoint[]): string {
  const primaryPoint = snapPoints[0] ?? 'auto';
  if (typeof primaryPoint === 'number') {
    return `${primaryPoint}px`;
  }

  if (primaryPoint === 'auto') {
    return 'min(82vh, 42rem)';
  }

  return primaryPoint;
}

export function Sheet({
  children,
  className,
  desktopFallback = 'dialog',
  dismissible = true,
  dragHandle = true,
  onClose,
  open,
  snapPoints = ['auto'],
  title,
}: SheetProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobileViewport();
  const isDialogFallback = !isMobile && desktopFallback === 'dialog';
  const [touchStartY, setTouchStartY] = useState<number | null>(null);
  const { handleKeyDown } = useFocusTrap(open, panelRef);

  useBodyScrollLock(open);
  useEscapeToClose(open, dismissible, onClose);

  if (!open) {
    return null;
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>): void {
    setTouchStartY(event.touches[0]?.clientY ?? null);
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>): void {
    if (!dismissible || touchStartY === null) {
      return;
    }

    const endPoint = event.changedTouches[0]?.clientY ?? touchStartY;
    if (endPoint - touchStartY > 56) {
      onClose();
    }
  }

  const panelClassName = isDialogFallback
    ? 'w-full max-w-xl rounded-card border border-line bg-paper p-5 shadow-panel sm:p-6'
    : 'w-full rounded-t-[1.75rem] border border-line bg-paper px-4 pb-4 pt-3 shadow-panel sm:px-5';

  const wrapperClassName = isDialogFallback
    ? 'fixed inset-0 z-50 flex items-center justify-center p-4'
    : 'fixed inset-0 z-50 flex items-end justify-center';

  const panelStyle: CSSProperties = isDialogFallback
    ? {}
    : {
        maxHeight: resolveMaxHeight(snapPoints),
        paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))',
      };

  return (
    <div className={wrapperClassName}>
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
          'relative z-10 flex flex-col gap-4 text-left',
          panelClassName,
          className,
        )}
        onKeyDown={handleKeyDown}
        ref={panelRef}
        role="dialog"
        style={panelStyle}
      >
        <div
          className="space-y-3"
          onTouchEnd={handleTouchEnd}
          onTouchStart={handleTouchStart}
        >
          {dragHandle && !isDialogFallback ? (
            <div className="flex justify-center">
              <span
                aria-hidden="true"
                className="block h-1.5 w-14 rounded-full bg-line-2"
              />
            </div>
          ) : null}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-label uppercase tracking-[0.18em] text-ink-3">
                Sheet
              </p>
              <h2 className="font-display text-xl text-ink" id={titleId}>
                {title}
              </h2>
            </div>
            {dismissible ? (
              <Button
                aria-label="Close sheet"
                icon={<span aria-hidden="true">×</span>}
                iconOnly
                onClick={onClose}
                size="sm"
                variant="ghost"
              />
            ) : null}
          </div>
        </div>
        <div className="overflow-y-auto text-body text-ink-2">{children}</div>
      </div>
    </div>
  );
}
