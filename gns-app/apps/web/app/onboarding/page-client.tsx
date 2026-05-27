'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Button, Chip, Input, Toggle } from '@gns/ui';

type OnboardingPageProps = {
  provider: string;
};

const STEPS = ['Nickname', 'Games', 'Notifications'] as const;
const GAME_OPTIONS = ['Valorant', 'LoL', 'Apex', 'Overwatch', 'TFT'];

export function OnboardingPage({ provider }: OnboardingPageProps) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [nickname, setNickname] = useState('NovaHost');
  const [favoriteGames, setFavoriteGames] = useState<string[]>(['Valorant']);
  const [notificationsOn, setNotificationsOn] = useState(true);

  const canContinue =
    (step === 0 && nickname.trim().length >= 3) ||
    (step === 1 && favoriteGames.length > 0) ||
    step === 2;

  function finishOnboarding(): void {
    document.cookie = 'gns_session=active; Path=/; Max-Age=86400; SameSite=Lax';
    router.push('/lobby');
  }

  return (
    <main className="min-h-screen px-page py-8 text-ink">
      <section className="mx-auto flex max-w-2xl flex-col gap-6 rounded-card border border-line bg-paper p-6 shadow-panel md:p-8">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-3">
            Onboarding
          </p>
          <h1 className="font-display text-display-sm leading-none">
            Finish your starter profile
          </h1>
          <p className="text-sm leading-6 text-ink-2">
            Provider: {provider}. The real onboarding flow becomes a mobile
            multi-step sheet later, but the step order and validation intent are
            already reflected here.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {STEPS.map((label, index) => {
            const isActive = index === step;
            const isDone = index < step;

            return (
              <div
                className={[
                  'rounded-card border px-4 py-3 text-sm',
                  isActive
                    ? 'border-line bg-ink text-paper'
                    : isDone
                      ? 'border-accent bg-accent text-accent-on'
                      : 'border-line-2 bg-paper-hi text-ink-2',
                ].join(' ')}
                key={label}
              >
                {index + 1}. {label}
              </div>
            );
          })}
        </div>

        {step === 0 ? (
          <Input
            helper="Nickname checks and banned-word states plug into the API batch."
            label="Nickname"
            maxLength={16}
            onChange={(event) => setNickname(event.target.value)}
            status={nickname.trim().length >= 3 ? 'success' : 'checking'}
            value={nickname}
          />
        ) : null}

        {step === 1 ? (
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
              Pick a few games
            </p>
            <div className="flex flex-wrap gap-3">
              {GAME_OPTIONS.map((game) => {
                const isSelected = favoriteGames.includes(game);

                return (
                  <Chip
                    key={game}
                    onClick={() => {
                      setFavoriteGames((currentGames) =>
                        isSelected
                          ? currentGames.filter((item) => item !== game)
                          : [...currentGames, game],
                      );
                    }}
                    selected={isSelected}
                    variant={isSelected ? 'accent' : 'default'}
                  >
                    {game}
                  </Chip>
                );
              })}
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="rounded-card border border-line-2 bg-paper-hi p-4">
            <Toggle
              checked={notificationsOn}
              label="Let GNS send room invites and session reminders."
              onCheckedChange={setNotificationsOn}
            />
          </div>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button
            disabled={step === 0}
            onClick={() =>
              setStep((currentStep) => Math.max(0, currentStep - 1))
            }
            variant="ghost"
          >
            Back
          </Button>
          {step === STEPS.length - 1 ? (
            <Button onClick={finishOnboarding} variant="primary">
              Enter lobby
            </Button>
          ) : (
            <Button
              disabled={!canContinue}
              onClick={() => setStep((currentStep) => currentStep + 1)}
              variant="primary"
            >
              Next step
            </Button>
          )}
        </div>
      </section>
    </main>
  );
}
