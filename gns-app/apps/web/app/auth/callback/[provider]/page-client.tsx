'use client';

import { exchangeDemoProvider } from '@gns/api-client';
import { DEMO_AUTH_OUTCOMES } from '@gns/types';
import type { AuthProvider, DemoAuthScenario } from '@gns/types';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type CallbackFlowProps = {
  provider: string;
  redirectTo?: string;
  scenario: DemoAuthScenario;
};

const REDIRECT_DELAY_MS = 2200;

export function CallbackFlow({
  provider,
  redirectTo,
  scenario,
}: CallbackFlowProps) {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const outcome = DEMO_AUTH_OUTCOMES[scenario];

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const finishFlow = async () => {
        try {
          const exchange = await exchangeDemoProvider({
            provider: provider as AuthProvider,
            redirectTo,
            scenario,
          });

          if (
            exchange.outcome.createsSession &&
            (!exchange.sessionResponse.session ||
              !exchange.sessionResponse.experience)
          ) {
            throw new Error('Demo sign-in did not return a session payload.');
          }

          router.replace(exchange.nextHref);
        } catch (error) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : 'Unable to finish demo sign-in.',
          );
        }
      };

      void finishFlow();
    }, REDIRECT_DELAY_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [provider, redirectTo, router, scenario]);

  return (
    <main className="min-h-screen px-page py-8 text-ink">
      <section className="mx-auto flex max-w-lg flex-col gap-6 rounded-card border border-line bg-paper p-6 shadow-panel md:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-3">
          OAuth callback
        </p>
        <div className="space-y-3">
          <h1 className="font-display text-display-sm leading-none">
            Connecting {provider}
          </h1>
          <p className="text-sm leading-6 text-ink-2">
            {outcome.callbackDescription}
          </p>
        </div>
        <div className="flex items-center gap-4 rounded-card border border-line-2 bg-paper-hi p-4">
          <span
            aria-hidden="true"
            className="inline-block size-5 animate-spin rounded-full border-2 border-current border-r-transparent text-accent"
          />
          <div>
            <p className="text-sm text-ink">{outcome.callbackLabel}</p>
            <p className="text-xs uppercase tracking-[0.14em] text-ink-3">
              waiting for provider exchange
            </p>
          </div>
        </div>
        {errorMessage ? (
          <p className="rounded-card border border-danger bg-paper p-4 text-sm text-danger">
            {errorMessage}
          </p>
        ) : null}
      </section>
    </main>
  );
}
