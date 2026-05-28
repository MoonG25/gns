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

type StepState = 'active' | 'done' | 'pending';

const REDIRECT_DELAY_MS = 2200;

const PROVIDERS = {
  discord: { color: '#5865F2', initial: 'D', name: 'Discord' },
  google: { color: '#fafafa', initial: 'G', name: 'Google' },
  steam: { color: '#1b2838', initial: 'S', name: 'Steam' },
};

function ProviderTile({ color, initial }: { color: string; initial: string }) {
  return (
    <div
      className="relative mx-auto mb-6 grid size-[84px] place-items-center font-display text-[40px] font-bold shadow-[0_12px_40px_rgba(0,0,0,0.4)]"
      style={{
        background: color,
        color: initial === 'G' ? '#1a1a1a' : 'var(--paper)',
      }}
    >
      {initial}
      <span className="oauth-pulse absolute -inset-1.5 border border-white/30" />
    </div>
  );
}

function StepMark({ index, state }: { index: number; state: StepState }) {
  return (
    <span
      className={[
        'mono grid size-[18px] place-items-center text-[9px] font-semibold',
        state === 'done'
          ? 'bg-paper text-ink'
          : state === 'active'
            ? 'bg-accent text-paper'
            : 'border border-white/30 text-paper',
      ].join(' ')}
    >
      {state === 'done' ? '✓' : index}
    </span>
  );
}

export function CallbackFlow({
  provider,
  redirectTo,
  scenario,
}: CallbackFlowProps) {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [visualStep, setVisualStep] = useState<2 | 3>(2);
  const outcome = DEMO_AUTH_OUTCOMES[scenario];
  const providerMeta =
    PROVIDERS[provider as keyof typeof PROVIDERS] ?? PROVIDERS.discord;

  useEffect(() => {
    const progressTimeoutId = window.setTimeout(() => {
      setVisualStep(3);
    }, 1000);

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
      window.clearTimeout(progressTimeoutId);
      window.clearTimeout(timeoutId);
    };
  }, [provider, redirectTo, router, scenario]);

  const steps: Array<{ index: number; state: StepState; title: string }> = [
    { index: 1, state: 'done', title: '인증 토큰 받기' },
    {
      index: 2,
      state: visualStep >= 3 ? 'done' : 'active',
      title: '프로필 정보 가져오기',
    },
    {
      index: 3,
      state: visualStep >= 3 ? 'active' : 'pending',
      title: 'GNS 세션 만들기',
    },
  ];

  return (
    <main
      className="relative grid min-h-screen place-items-center overflow-hidden p-10 text-paper"
      style={{
        background: 'color-mix(in srgb, var(--ink) 95%, var(--accent))',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, rgba(255,255,255,0.6) 0 1px, transparent 1px 32px)',
        }}
      />

      <section className="relative z-10 w-full max-w-[380px] text-center">
        <p className="mono caps mb-6 text-[10px] tracking-[0.2em] text-accent">
          08-A // OAUTH CALLBACK
        </p>

        <ProviderTile
          color={providerMeta.color}
          initial={providerMeta.initial}
        />

        <h1 className="display mb-1.5 text-[28px] font-bold tracking-[-0.01em]">
          {providerMeta.name}로 들어가는 중...
        </h1>
        <p className="mb-8 text-xs text-paper/55">
          잠시만 기다려주세요 · 보통 2~3초 걸려요
        </p>

        <div className="border border-white/15 bg-black/25 p-3.5 text-left">
          {steps.map((step, index) => (
            <div
              className={[
                'flex items-center gap-3 py-2',
                index < steps.length - 1 ? 'border-b border-white/10' : '',
                step.state === 'pending' ? 'opacity-40' : 'opacity-100',
              ].join(' ')}
              key={step.index}
            >
              <StepMark index={step.index} state={step.state} />
              <span className="flex-1 text-xs">{step.title}</span>
              {step.state === 'active' ? (
                <span className="mono text-[9px] tracking-[0.08em] text-accent">
                  ● 진행 중
                </span>
              ) : null}
              {step.state === 'done' ? (
                <span className="mono text-[9px] tracking-[0.08em] text-paper/50">
                  0.4s
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <p className="sr-only">{outcome.callbackLabel}</p>
        <p className="sr-only">{outcome.callbackDescription}</p>

        {errorMessage ? (
          <p className="mt-4 border border-danger bg-black/30 p-4 text-sm text-danger">
            {errorMessage}
          </p>
        ) : null}

        <div className="mt-8 flex flex-col items-center gap-2">
          <span className="mono text-[10px] tracking-[0.06em] text-paper/40">
            10초 이상 걸리면 자동으로 취소합니다
          </span>
          <button
            className="gns-btn ghost border-white/20 text-paper/70 hover:border-white/40 hover:bg-white/10 hover:text-paper"
            onClick={() => router.push('/')}
            type="button"
          >
            취소
          </button>
        </div>
      </section>
    </main>
  );
}
