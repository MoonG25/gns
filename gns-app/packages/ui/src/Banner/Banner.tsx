'use client';

import { useEffect, useState, type ReactNode } from 'react';

import { Button } from '../Button';
import { cn } from '../lib/cn';

type BannerSeverity = 'info' | 'warn' | 'critical';

type BannerAction = {
  label: string;
  onClick: () => void;
};

export type BannerProps = {
  action?: BannerAction;
  children: ReactNode;
  dismissible?: boolean;
  id: string;
  severity?: BannerSeverity;
  title: string;
};

const BANNER_STORAGE_PREFIX = 'gns-banner-dismissed:';
const BANNER_DURATION_MS = 24 * 60 * 60 * 1000;

const BANNER_STYLES: Record<BannerSeverity, string> = {
  info: 'border-line-2 bg-paper text-ink',
  warn: 'border-warn bg-paper text-ink',
  critical: 'border-danger bg-paper text-ink',
};

export function Banner({
  action,
  children,
  dismissible = false,
  id,
  severity = 'info',
  title,
}: BannerProps) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!dismissible) {
      return;
    }

    const stored = window.localStorage.getItem(`${BANNER_STORAGE_PREFIX}${id}`);
    if (!stored) {
      return;
    }

    const expiresAt = Number(stored);
    if (Number.isFinite(expiresAt) && expiresAt > Date.now()) {
      setDismissed(true);
    } else {
      window.localStorage.removeItem(`${BANNER_STORAGE_PREFIX}${id}`);
    }
  }, [dismissible, id]);

  if (dismissed) {
    return null;
  }

  return (
    <section
      className={cn(
        'flex flex-col gap-4 rounded-card border p-4 shadow-card md:flex-row md:items-center md:justify-between',
        BANNER_STYLES[severity],
      )}
      role={severity === 'info' ? 'status' : 'alert'}
    >
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
          {title}
        </p>
        <div className="text-sm leading-6 text-ink-2">{children}</div>
      </div>
      <div className="flex items-center gap-3">
        {action ? (
          <Button
            onClick={action.onClick}
            size="sm"
            variant={severity === 'critical' ? 'danger' : 'ghost'}
          >
            {action.label}
          </Button>
        ) : null}
        {dismissible ? (
          <button
            aria-label="Dismiss banner"
            className="inline-flex min-h-touch-md min-w-touch-md items-center justify-center rounded-card border border-line-2 bg-paper-hi text-ink outline-none focus-visible:ring-4 focus-visible:ring-accent/20"
            onClick={() => {
              window.localStorage.setItem(
                `${BANNER_STORAGE_PREFIX}${id}`,
                String(Date.now() + BANNER_DURATION_MS),
              );
              setDismissed(true);
            }}
            type="button"
          >
            ×
          </button>
        ) : null}
      </div>
    </section>
  );
}
