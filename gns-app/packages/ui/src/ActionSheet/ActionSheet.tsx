'use client';

import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react';

import { Button } from '../Button';
import { cn } from '../lib/cn';
import {
  getFocusableElements,
  useBodyScrollLock,
  useEscapeToClose,
  useFocusTrap,
  useIsMobileViewport,
} from '../lib/overlay';

export type ActionSheetTone = 'default' | 'danger';

export type ActionSheetItem = {
  description?: string;
  disabled?: boolean;
  icon?: ReactNode;
  id: string;
  label: string;
  onSelect?: () => void;
  tone?: ActionSheetTone;
};

export type ActionSheetProps = {
  actions: ActionSheetItem[];
  cancelLabel?: string;
  onClose: () => void;
  open: boolean;
  title?: string;
};

function hasDangerSeparator(
  actions: ActionSheetItem[],
  index: number,
): boolean {
  return (
    actions[index]?.tone === 'danger' && actions[index - 1]?.tone !== 'danger'
  );
}

export function ActionSheet({
  actions,
  cancelLabel = '취소',
  onClose,
  open,
  title,
}: ActionSheetProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobileViewport();
  const { handleKeyDown: handlePanelKeyDown } = useFocusTrap(open, panelRef);

  useBodyScrollLock(open);
  useEscapeToClose(open, true, onClose);

  if (!open) {
    return null;
  }

  function focusByOffset(currentTarget: HTMLElement, offset: number): void {
    const container = panelRef.current;
    if (!container) {
      return;
    }

    const menuItems = getFocusableElements(container).filter(
      (element) => element.getAttribute('role') === 'menuitem',
    );
    const currentIndex = menuItems.findIndex(
      (element) => element === currentTarget,
    );
    const nextItem = menuItems[currentIndex + offset];

    nextItem?.focus();
  }

  function handleMenuKeyDown(event: KeyboardEvent<HTMLButtonElement>): void {
    if (!(event.currentTarget instanceof HTMLElement)) {
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        focusByOffset(event.currentTarget, 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        focusByOffset(event.currentTarget, -1);
        break;
      default:
        break;
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-start sm:justify-end sm:p-6">
      <button
        aria-hidden="true"
        className="absolute inset-0 bg-ink/60"
        onClick={onClose}
        type="button"
      />
      <div
        aria-labelledby={title ? titleId : undefined}
        className={cn(
          'relative z-10 flex w-full flex-col gap-3 border border-line bg-paper shadow-panel',
          isMobile
            ? 'rounded-t-[1.75rem] p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]'
            : 'm-4 max-w-sm rounded-card p-4 sm:mt-16',
        )}
        onKeyDown={handlePanelKeyDown}
        ref={panelRef}
      >
        {title ? (
          <div className="space-y-1">
            <p className="text-label uppercase tracking-[0.18em] text-ink-3">
              Action Sheet
            </p>
            <h2 className="font-display text-lg text-ink" id={titleId}>
              {title}
            </h2>
          </div>
        ) : null}
        <div className="space-y-2" role="menu">
          {actions.map((action, index) => (
            <button
              key={action.id}
              className={cn(
                'flex min-h-touch-md w-full items-start gap-3 rounded-card border px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/20',
                hasDangerSeparator(actions, index) &&
                  'mt-4 border-t border-line-2 pt-5',
                action.disabled
                  ? 'cursor-not-allowed border-line-2 bg-paper-hi text-ink-3 opacity-60'
                  : action.tone === 'danger'
                    ? 'border-danger/20 bg-paper text-danger hover:bg-danger hover:text-paper'
                    : 'border-line-2 bg-paper-hi text-ink hover:border-line hover:bg-paper',
              )}
              disabled={action.disabled}
              onClick={() => {
                action.onSelect?.();
                onClose();
              }}
              onKeyDown={handleMenuKeyDown}
              role="menuitem"
              type="button"
            >
              {action.icon ? (
                <span aria-hidden="true" className="pt-0.5">
                  {action.icon}
                </span>
              ) : null}
              <span className="space-y-1">
                <span className="block font-mono text-xs uppercase tracking-[0.14em]">
                  {action.label}
                </span>
                {action.description ? (
                  <span className="block text-body text-current/75">
                    {action.description}
                  </span>
                ) : null}
              </span>
            </button>
          ))}
        </div>
        <Button onClick={onClose} variant="ghost">
          {cancelLabel}
        </Button>
      </div>
    </div>
  );
}
