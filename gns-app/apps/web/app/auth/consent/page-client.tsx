'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Button } from '@gns/ui';

import { normalizeRedirectTarget } from '../../../lib/auth/session';

type ConsentPageProps = {
  provider: string;
  redirectTo?: string;
};

const PROVIDERS = {
  discord: {
    color: '#5865F2',
    email: 'leo.gns@example.com',
    initial: 'D',
    name: 'leo_gns#4421',
    provider: 'DISCORD',
  },
  google: {
    color: '#fafafa',
    email: 'queuekeeper@example.com',
    initial: 'G',
    name: 'QueueKeeper',
    provider: 'GOOGLE',
  },
  steam: {
    color: '#1b2838',
    email: 'steam_76561198xxxxxxxxx',
    initial: 'S',
    name: 'PatchScout',
    provider: 'STEAM',
  },
};

const REQUIRED_ITEMS = [
  {
    desc: 'GNS 서비스 이용에 관한 기본 규칙',
    id: 'terms',
    label: 'I agree to the terms of service.',
    link: '전문 보기 →',
    title: '이용약관 동의',
    version: 'v1.0',
  },
  {
    desc: '닉네임, 이메일, 게임 ID, 접속 로그를 1년 보관',
    id: 'privacy',
    label: 'I agree to the privacy policy.',
    link: '전문 보기 →',
    title: '개인정보 수집·이용 동의',
    version: 'v1.0',
  },
  {
    desc: '국내법상 14세 미만은 GNS를 이용할 수 없어요',
    id: 'age',
    label: 'I confirm I am old enough to use GNS.',
    link: null,
    title: '만 14세 이상입니다',
    version: null,
  },
] as const;

function MiniLogo() {
  return (
    <div className="grid size-8 shrink-0 place-items-center bg-ink font-display text-sm font-bold text-paper">
      G
    </div>
  );
}

function AgreementMark({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={[
        'grid size-[18px] shrink-0 place-items-center border text-[11px] leading-none transition',
        checked
          ? 'border-ink bg-ink text-paper'
          : 'border-ink-3 bg-transparent text-transparent',
      ].join(' ')}
    >
      ✓
    </span>
  );
}

export function ConsentPage({ provider, redirectTo }: ConsentPageProps) {
  const router = useRouter();
  const [requiredAge, setRequiredAge] = useState(false);
  const [requiredTerms, setRequiredTerms] = useState(true);
  const [requiredPrivacy, setRequiredPrivacy] = useState(true);
  const [optionalMarketing, setOptionalMarketing] = useState(false);
  const canContinue = requiredAge && requiredTerms && requiredPrivacy;
  const safeRedirectTarget = normalizeRedirectTarget(redirectTo);
  const identity =
    PROVIDERS[provider as keyof typeof PROVIDERS] ?? PROVIDERS.discord;
  const allAgreed =
    requiredAge && requiredTerms && requiredPrivacy && optionalMarketing;

  const agreementState = {
    age: requiredAge,
    marketing: optionalMarketing,
    privacy: requiredPrivacy,
    terms: requiredTerms,
  };

  function setAgreement(
    id: keyof typeof agreementState,
    checked: boolean,
  ): void {
    if (id === 'age') {
      setRequiredAge(checked);
    }

    if (id === 'terms') {
      setRequiredTerms(checked);
    }

    if (id === 'privacy') {
      setRequiredPrivacy(checked);
    }

    if (id === 'marketing') {
      setOptionalMarketing(checked);
    }
  }

  return (
    <main className="min-h-screen bg-bg bg-[linear-gradient(var(--line-3)_1px,transparent_1px),linear-gradient(90deg,var(--line-3)_1px,transparent_1px)] bg-[size:32px_32px] px-page py-14 text-ink">
      <section className="mx-auto w-full max-w-[560px]">
        <div className="mb-8 flex items-center gap-3">
          <MiniLogo />
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-3">
              08 // CONSENT
            </p>
            <p className="mt-0.5 text-xs text-ink-2">마지막 단계예요</p>
          </div>
          <p className="font-mono text-[10px] tracking-[0.08em] text-ink-3">
            3 / 3
          </p>
        </div>

        <h1 className="mb-2 font-display text-[36px] font-bold leading-[1.15] tracking-[-0.02em]">
          시작 전에
          <br />몇 가지만 확인할게요
        </h1>
        <p className="mb-7 text-[13px] leading-[1.6] text-ink-2">
          소셜 로그인은 끝났어요. 아래 항목에 동의하면 즉시 GNS를 사용할 수
          있어요. 동의 내역은 언제든 프로필 → 계정에서 다시 확인할 수 있어요.
        </p>

        <div className="mb-5 flex items-center gap-3 border border-line-2 bg-paper-hi p-3.5">
          <div
            className="grid size-10 shrink-0 place-items-center font-display text-lg font-bold"
            style={{
              background: identity.color,
              color: identity.initial === 'G' ? '#1a1a1a' : 'var(--paper)',
            }}
          >
            {identity.initial}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold">{identity.name}</p>
            <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.04em] text-ink-3">
              {identity.provider} · {identity.email}
            </p>
          </div>
          <button
            className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3 transition hover:text-ink"
            onClick={() =>
              router.push(
                safeRedirectTarget
                  ? `/?redirectTo=${encodeURIComponent(safeRedirectTarget)}`
                  : '/',
              )
            }
            type="button"
          >
            다른 계정으로 →
          </button>
        </div>

        <button
          aria-checked={allAgreed}
          className="mb-1.5 flex w-full cursor-pointer items-center gap-3 border border-ink bg-paper-hi px-4 py-3.5 text-left"
          onClick={() => {
            const nextValue = !allAgreed;
            setRequiredTerms(nextValue);
            setRequiredPrivacy(nextValue);
            setRequiredAge(nextValue);
            setOptionalMarketing(nextValue);
          }}
          role="switch"
          type="button"
        >
          <AgreementMark checked={allAgreed} />
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] font-semibold">전체 동의</span>
            <span className="block text-[11px] text-ink-3">
              아래 모든 항목 (선택 포함)
            </span>
          </span>
        </button>

        <div className="border border-line-2 border-t-0 bg-paper">
          {REQUIRED_ITEMS.map((item, index) => {
            const checked = agreementState[item.id];

            return (
              <button
                aria-checked={checked}
                aria-label={item.label}
                className={[
                  'flex w-full cursor-pointer items-start gap-3 px-4 py-3.5 text-left transition',
                  index < REQUIRED_ITEMS.length - 1
                    ? 'border-b border-line-3'
                    : '',
                  checked ? 'bg-paper-hi' : 'bg-transparent',
                ].join(' ')}
                key={item.id}
                onClick={() => setAgreement(item.id, !checked)}
                role="switch"
                type="button"
              >
                <AgreementMark checked={checked} />
                <span className="min-w-0 flex-1">
                  <span className="mb-0.5 flex flex-wrap items-center gap-1.5">
                    <span className="text-[13px] font-semibold">
                      {item.title}
                    </span>
                    <span className="border border-danger px-1 py-0.5 font-mono text-[9px] uppercase tracking-[0.06em] text-danger">
                      필수
                    </span>
                    {item.version ? (
                      <span className="font-mono text-[9px] uppercase tracking-[0.06em] text-ink-3">
                        {item.version}
                      </span>
                    ) : null}
                  </span>
                  <span className="block text-[11px] leading-5 text-ink-2">
                    {item.desc}
                  </span>
                </span>
                {item.link ? (
                  <span className="mt-0.5 shrink-0 font-mono text-[10px] tracking-[0.06em] text-ink-3">
                    {item.link}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <p className="mb-1.5 mt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-3">
          선택 항목
        </p>
        <button
          aria-checked={optionalMarketing}
          aria-label="I want optional event and marketing updates."
          className="flex w-full cursor-pointer items-start gap-3 border border-line-2 bg-paper px-4 py-3.5 text-left"
          onClick={() => setOptionalMarketing((currentValue) => !currentValue)}
          role="switch"
          type="button"
        >
          <AgreementMark checked={optionalMarketing} />
          <span className="min-w-0 flex-1">
            <span className="mb-0.5 block text-[13px] font-semibold">
              마케팅 정보 수신
            </span>
            <span className="block text-[11px] leading-5 text-ink-2">
              신규 게임 매칭 · 이벤트 · 운영 공지를 이메일로
            </span>
          </span>
        </button>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <p className="flex-1 font-mono text-[10px] leading-5 tracking-[0.06em] text-ink-3">
            나가면 가입이 취소돼요
            <br />
            이미 가입했다면 → 로그인
          </p>
          <div className="flex gap-2">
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
              취소
            </Button>
            <Button
              aria-label="Continue to onboarding"
              disabled={!canContinue}
              onClick={() =>
                router.push(
                  safeRedirectTarget
                    ? `/onboarding?provider=${provider}&redirectTo=${encodeURIComponent(safeRedirectTarget)}`
                    : `/onboarding?provider=${provider}`,
                )
              }
              size="lg"
              variant="primary"
            >
              동의하고 시작 →
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
