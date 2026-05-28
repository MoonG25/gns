import Link from 'next/link';
import { DEMO_AUTH_OUTCOMES } from '@gns/types';

import { normalizeRedirectTarget } from '../lib/auth/session';
import { ThemeToggle } from './theme-toggle';

const AUTH_SCENARIOS = [
  DEMO_AUTH_OUTCOMES.new,
  DEMO_AUTH_OUTCOMES.existing,
  DEMO_AUTH_OUTCOMES.suspended,
  DEMO_AUTH_OUTCOMES.failed,
];

type HomePageProps = {
  searchParams: Promise<{
    redirectTo?: string;
  }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const { redirectTo } = await searchParams;
  const safeRedirectTarget = normalizeRedirectTarget(redirectTo);

  return (
    <main className="min-h-screen px-page py-8 text-ink">
      <section className="mx-auto flex max-w-container-desktop flex-col gap-6">
        <div className="rounded-card border border-line bg-paper p-6 shadow-panel md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em] text-ink-3">
                <span className="font-mono">M2 Kickoff</span>
                <span className="rounded-full border border-line-2 px-3 py-1">
                  Auth + AppShell
                </span>
              </div>
              <div className="space-y-3">
                <h1 className="font-display text-display-sm leading-none md:text-display-lg">
                  Find your next squad in one calm flow
                </h1>
                <p className="max-w-2xl text-sm leading-6 text-ink-2 md:text-base">
                  This landing page now anchors the auth skeleton. The next step
                  is wiring the real API and guards, but the route flow and
                  responsive shell are already in place.
                </p>
                {safeRedirectTarget ? (
                  <p className="max-w-2xl rounded-card border border-accent/30 bg-paper-hi px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-accent">
                    Sign in to continue to {safeRedirectTarget}
                  </p>
                ) : null}
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                className="inline-flex min-h-touch-md items-center justify-center rounded-card border border-line-2 bg-paper-hi px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-ink transition hover:border-line hover:bg-paper"
                href="/ui"
              >
                Open UI showcase
              </Link>
              <ThemeToggle />
            </div>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-4 md:grid-cols-3">
            {AUTH_SCENARIOS.map((scenario) => (
              <article
                className="rounded-card border border-line-2 bg-paper p-5 shadow-card"
                key={scenario.scenario}
              >
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
                  {scenario.statusLabel}
                </p>
                <h2 className="mt-3 font-display text-2xl">
                  {scenario.landingLabel}
                </h2>
                <p className="mt-3 text-sm leading-6 text-ink-2">
                  {scenario.landingDescription}
                </p>
                <Link
                  aria-label={scenario.landingLabel}
                  className="mt-5 inline-flex min-h-touch-md items-center justify-center rounded-card border border-accent bg-accent px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-accent-on transition hover:brightness-95"
                  href={
                    safeRedirectTarget
                      ? `/auth/callback/${scenario.defaultProvider}?scenario=${scenario.scenario}&redirectTo=${encodeURIComponent(safeRedirectTarget)}`
                      : `/auth/callback/${scenario.defaultProvider}?scenario=${scenario.scenario}`
                  }
                >
                  Start flow
                </Link>
              </article>
            ))}
          </div>

          <aside className="rounded-card border border-line-2 bg-paper p-5 shadow-card">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
              Skeleton scope
            </p>
            <div className="mt-4 space-y-4 text-sm leading-6 text-ink-2">
              <p>
                Includes landing, callback, consent, onboarding, suspended, and
                a responsive authenticated shell with mobile drawers.
              </p>
              <p>
                Uses a demo cookie to mimic session state so the lobby shell can
                be exercised before MSW and middleware land.
              </p>
              <Link
                className="inline-flex min-h-touch-md items-center justify-center rounded-card border border-line-2 bg-paper-hi px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-ink transition hover:border-line hover:bg-paper"
                href="/auth/signin-failed"
              >
                Open failure state
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
