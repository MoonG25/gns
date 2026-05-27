'use client';

import { useId, useRef, type CSSProperties, type ReactNode } from 'react';

import { Button } from '../Button';
import { cn } from '../lib/cn';
import {
  useBodyScrollLock,
  useEscapeToClose,
  useFocusTrap,
  useIsMobileViewport,
} from '../lib/overlay';
import { Sheet } from '../Sheet';

export type ModalVariant = 'auto' | 'dialog' | 'sheet';

export type ModalProps = {
  children: ReactNode;
  className?: string;
  dismissible?: boolean;
  footer?: ReactNode;
  onClose: () => void;
  open: boolean;
  title: string;
  variant?: ModalVariant;
};

const NOTCH_STYLE: CSSProperties = {
  clipPath:
    'polygon(0 14px, 14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%)',
};

export function Modal({
  children,
  className,
  dismissible = true,
  footer,
  onClose,
  open,
  title,
  variant = 'auto',
}: ModalProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobileViewport();
  const resolvedVariant =
    variant === 'auto' ? (isMobile ? 'sheet' : 'dialog') : variant;
  const { handleKeyDown } = useFocusTrap(open, panelRef);
  const isDialogVariant = resolvedVariant === 'dialog';

  useBodyScrollLock(open && isDialogVariant);
  useEscapeToClose(open && isDialogVariant, dismissible, onClose);

  if (!open) {
    return null;
  }

  if (resolvedVariant === 'sheet') {
    return (
      <Sheet
        dismissible={dismissible}
        onClose={onClose}
        open={open}
        title={title}
      >
        <div className={cn('space-y-4', className)}>
          {children}
          {footer ? <div className="pt-2">{footer}</div> : null}
        </div>
      </Sheet>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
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
          'relative z-10 flex w-full max-w-xl flex-col gap-5 border border-line bg-paper p-5 shadow-panel sm:p-6',
          className,
        )}
        onKeyDown={handleKeyDown}
        ref={panelRef}
        role="dialog"
        style={NOTCH_STYLE}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-label uppercase tracking-[0.18em] text-ink-3">
              Modal
            </p>
            <h2 className="font-display text-xl text-ink" id={titleId}>
              {title}
            </h2>
          </div>
          {dismissible ? (
            <Button
              aria-label="Close modal"
              icon={<span aria-hidden="true">×</span>}
              iconOnly
              onClick={onClose}
              size="sm"
              variant="ghost"
            />
          ) : null}
        </div>
        <div className="space-y-4 text-body text-ink-2">{children}</div>
        {footer ? (
          <div className="flex flex-col gap-3 border-t border-line-2 pt-4 sm:flex-row sm:justify-end">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
