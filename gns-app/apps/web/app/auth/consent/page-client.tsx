'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Banner, Button, Toggle } from '@gns/ui';

import { normalizeRedirectTarget } from '../../../lib/auth/session';

type ConsentPageProps = {
  provider: string;
  redirectTo?: string;
};

export function ConsentPage({ provider, redirectTo }: ConsentPageProps) {
  const router = useRouter();
  const [requiredAge, setRequiredAge] = useState(false);
  const [requiredTerms, setRequiredTerms] = useState(false);
  const [requiredPrivacy, setRequiredPrivacy] = useState(false);
  const [optionalMarketing, setOptionalMarketing] = useState(false);
  const canContinue = requiredAge && requiredTerms && requiredPrivacy;
  const safeRedirectTarget = normalizeRedirectTarget(redirectTo);

  return (
    <main className="min-h-screen px-page py-8 text-ink">
      <section className="mx-auto flex max-w-2xl flex-col gap-6 rounded-card border border-line bg-paper p-6 shadow-panel md:p-8">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-3">
            Consent
          </p>
          <h1 className="font-display text-display-sm leading-none">
            Review the terms before continuing
          </h1>
          <p className="text-sm leading-6 text-ink-2">
            Provider: {provider}. The real flow will load server-backed consent
            metadata and error handling, but the required gate is already
            enforced here.
          </p>
        </div>

        {!canContinue ? (
          <Banner
            id="consent-blocked"
            severity="warn"
            title="Required agreements missing"
          >
            필수 3개 항목에 모두 동의해야 다음 단계로 이동할 수 있습니다.
          </Banner>
        ) : null}

        <div className="grid gap-4">
          <div className="rounded-card border border-line-2 bg-paper-hi p-4">
            <Toggle
              checked={requiredAge}
              label="I confirm I am old enough to use GNS."
              onCheckedChange={setRequiredAge}
            />
          </div>
          <div className="rounded-card border border-line-2 bg-paper-hi p-4">
            <Toggle
              checked={requiredTerms}
              label="I agree to the terms of service."
              onCheckedChange={setRequiredTerms}
            />
          </div>
          <div className="rounded-card border border-line-2 bg-paper-hi p-4">
            <Toggle
              checked={requiredPrivacy}
              label="I agree to the privacy policy."
              onCheckedChange={setRequiredPrivacy}
            />
          </div>
          <div className="rounded-card border border-line-2 bg-paper-hi p-4">
            <Toggle
              checked={optionalMarketing}
              label="I want optional event and marketing updates."
              onCheckedChange={setOptionalMarketing}
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button
            onClick={() =>
              router.push(
                safeRedirectTarget
                  ? `/?redirectTo=${encodeURIComponent(safeRedirectTarget)}`
                  : '/',
              )
            }
            variant="ghost"
          >
            Back to landing
          </Button>
          <Button
            disabled={!canContinue}
            onClick={() =>
              router.push(
                safeRedirectTarget
                  ? `/onboarding?provider=${provider}&redirectTo=${encodeURIComponent(safeRedirectTarget)}`
                  : `/onboarding?provider=${provider}`,
              )
            }
            variant="primary"
          >
            Continue to onboarding
          </Button>
        </div>
      </section>
    </main>
  );
}
