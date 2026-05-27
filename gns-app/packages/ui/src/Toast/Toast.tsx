'use client';

import {
  useCallback,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';

import { Button } from '../Button';
import { cn } from '../lib/cn';

export type ToastKind = 'neutral' | 'info' | 'success' | 'warn' | 'danger';

export type ToastInput = {
  description?: string;
  duration?: number;
  id?: string;
  kind?: ToastKind;
  title: string;
};

type ToastRecord = Required<Pick<ToastInput, 'title'>> &
  Omit<ToastInput, 'id' | 'title'> & {
    id: string;
  };

type ToastContextValue = {
  dismissToast: (id: string) => void;
  pushToast: (toast: ToastInput) => string;
};

const TOAST_ACCENT: Record<ToastKind, string> = {
  neutral: 'border-line bg-paper text-ink',
  info: 'border-accent/30 bg-paper text-ink',
  success: 'border-success/30 bg-paper text-ink',
  warn: 'border-warn/40 bg-paper text-ink',
  danger: 'border-danger/30 bg-paper text-ink',
};

const TOAST_MARKER: Record<ToastKind, string> = {
  neutral: 'bg-ink-4',
  info: 'bg-accent',
  success: 'bg-success',
  warn: 'bg-warn',
  danger: 'bg-danger',
};

const ToastContext = createContext<ToastContextValue | null>(null);

function getLiveRole(kind: ToastKind): 'alert' | 'status' {
  return kind === 'warn' || kind === 'danger' ? 'alert' : 'status';
}

type ToastCardProps = {
  onDismiss: () => void;
  toast: ToastRecord;
};

function ToastCard({ onDismiss, toast }: ToastCardProps) {
  const remainingRef = useRef(toast.duration ?? 2600);
  const timeoutRef = useRef<number | null>(null);
  const startedAtRef = useRef(0);

  const clearTimer = useCallback((): void => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const startTimer = useCallback((): void => {
    clearTimer();
    startedAtRef.current = window.performance.now();
    timeoutRef.current = window.setTimeout(() => {
      onDismiss();
    }, remainingRef.current);
  }, [clearTimer, onDismiss]);

  useEffect(() => {
    startTimer();
    return clearTimer;
  }, [clearTimer, startTimer]);

  function handlePointerEnter(): void {
    if (timeoutRef.current === null) {
      return;
    }

    const elapsed = window.performance.now() - startedAtRef.current;
    remainingRef.current = Math.max(200, remainingRef.current - elapsed);
    clearTimer();
  }

  function handlePointerLeave(): void {
    startTimer();
  }

  function handleDismiss(event: MouseEvent<HTMLButtonElement>): void {
    event.preventDefault();
    clearTimer();
    onDismiss();
  }

  return (
    <li
      aria-atomic="true"
      className={cn(
        'pointer-events-auto flex w-full items-start gap-3 border p-4 shadow-card',
        TOAST_ACCENT[toast.kind ?? 'neutral'],
      )}
      onMouseEnter={handlePointerEnter}
      onMouseLeave={handlePointerLeave}
      role={getLiveRole(toast.kind ?? 'neutral')}
      style={{
        clipPath:
          'polygon(0 10px, 10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
      }}
    >
      <span
        aria-hidden="true"
        className={cn(
          'mt-1 inline-block size-2.5 rounded-full',
          TOAST_MARKER[toast.kind ?? 'neutral'],
        )}
      />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
          {toast.kind ?? 'neutral'}
        </p>
        <p className="text-sm text-ink">{toast.title}</p>
        {toast.description ? (
          <p className="text-body text-ink-2">{toast.description}</p>
        ) : null}
      </div>
      <Button
        aria-label="Dismiss toast"
        icon={<span aria-hidden="true">×</span>}
        iconOnly
        onClick={handleDismiss}
        size="sm"
        variant="ghost"
      />
    </li>
  );
}

export type ToastProviderProps = {
  children: ReactNode;
};

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const counterRef = useRef(0);

  const value = useMemo<ToastContextValue>(() => {
    return {
      dismissToast(id) {
        setToasts((currentToasts) =>
          currentToasts.filter((toast) => toast.id !== id),
        );
      },
      pushToast(toast) {
        const id = toast.id ?? `toast-${counterRef.current++}`;
        const nextToast: ToastRecord = {
          ...toast,
          id,
          kind: toast.kind ?? 'neutral',
        };

        setToasts((currentToasts) => [...currentToasts, nextToast].slice(-3));

        return id;
      },
    };
  }, []);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 top-4 z-[60] sm:inset-x-auto sm:bottom-4 sm:right-4 sm:top-auto sm:w-[22rem]"
        style={{ top: 'calc(1rem + env(safe-area-inset-top))' }}
      >
        <ul className="space-y-3">
          {toasts.map((toast) => (
            <ToastCard
              key={toast.id}
              onDismiss={() => {
                value.dismissToast(toast.id);
              }}
              toast={toast}
            />
          ))}
        </ul>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used inside ToastProvider');
  }

  return context;
}
