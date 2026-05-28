import Link from 'next/link';
import { DEMO_AUTH_OUTCOMES, type DemoAuthOutcome } from '@gns/types';

import { normalizeRedirectTarget } from '../lib/auth/session';

const SIGN_IN_OPTIONS = [
  {
    eyebrow: '추천',
    label: 'STEAM으로 계속',
    outcome: DEMO_AUTH_OUTCOMES.new,
    provider: 'steam',
  },
  {
    eyebrow: null,
    label: 'DISCORD로 계속',
    outcome: DEMO_AUTH_OUTCOMES.new,
    provider: 'discord',
  },
  {
    eyebrow: null,
    label: 'GOOGLE로 계속',
    outcome: DEMO_AUTH_OUTCOMES.existing,
    provider: 'google',
  },
] as const;

const DEMO_SHORTCUTS = [
  DEMO_AUTH_OUTCOMES.suspended,
  DEMO_AUTH_OUTCOMES.failed,
];

type HomePageProps = {
  searchParams: Promise<{
    redirectTo?: string;
  }>;
};

function authHref(
  outcome: DemoAuthOutcome,
  provider: string,
  redirectTo: string | null,
): string {
  const params = new URLSearchParams({
    scenario: outcome.scenario,
  });

  if (redirectTo) {
    params.set('redirectTo', redirectTo);
  }

  return `/auth/callback/${provider}?${params.toString()}`;
}

function Stat({
  accent = false,
  label,
  value,
}: {
  accent?: boolean;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div
        className={[
          'display tnum text-[28px] font-bold leading-none',
          accent ? 'text-accent' : 'text-ink',
        ].join(' ')}
      >
        {value}
      </div>
      <div className="mono caps mt-1 text-[9px] tracking-[0.18em] text-ink-3">
        {label}
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div className="inline-flex items-center gap-3">
      <span
        className="grid size-10 place-items-center bg-ink text-paper"
        style={{
          clipPath:
            'polygon(0 6px, 6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%)',
        }}
      >
        <span className="mono text-lg font-bold">G</span>
      </span>
      <span className="leading-none">
        <span className="display block text-lg font-bold tracking-[0.04em]">
          GNS
        </span>
        <span className="mono mt-1 block text-[9px] tracking-[0.16em] text-ink-3">
          GAME NETWORK SERVICE
        </span>
      </span>
    </div>
  );
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const { redirectTo } = await searchParams;
  const safeRedirectTarget = normalizeRedirectTarget(redirectTo);

  return (
    <main className="grid min-h-screen bg-bg text-ink lg:grid-cols-[minmax(0,1.15fr)_minmax(420px,1fr)]">
      <section className="relative flex min-h-[58vh] flex-col justify-between overflow-hidden px-page py-10 md:px-16 md:py-14 lg:min-h-screen">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--ink)_1px,transparent_1px),linear-gradient(90deg,var(--ink)_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.06]" />

        <div className="relative">
          <Logo />
        </div>

        <div className="relative my-14 md:my-20">
          <div className="mono caps mb-3 flex items-center gap-2 text-xs tracking-[0.18em] text-ink-3">
            <span className="pulse" />
            <span>NOW MATCHING · 248 LIVE</span>
          </div>

          <h1 className="display m-0 max-w-[760px] text-[54px] font-bold leading-[0.96] tracking-[-0.04em] md:text-[76px]">
            지금 이 게임,
            <br />
            <span className="relative inline-block">
              같이 할 사람
              <span className="absolute inset-x-0 bottom-2 -z-10 h-4 bg-accent/50 md:bottom-3 md:h-5" />
            </span>
            <br />
            <span className="text-ink-3">찾고 있어요?</span>
          </h1>

          <p className="mt-6 max-w-[520px] text-base leading-7 text-ink-2">
            가입 없이, 1시간 안에 팀을 꿰는 임시 게임방.
            <br className="hidden sm:block" />
            모집 끝나도 24시간까지 교신하고 Steam으로 이어가세요.
          </p>

          {safeRedirectTarget ? (
            <div className="mono mt-5 inline-flex border border-accent bg-paper-hi px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-accent">
              계속하려면 로그인해 주세요: {safeRedirectTarget}
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-7">
            <Stat label="LIVE ROOMS" value="248" />
            <Stat label="ONLINE" value="1,283" />
            <Stat accent label="GAMES" value="158K+" />
          </div>
        </div>

        <div className="mono relative text-[10px] tracking-[0.18em] text-ink-3">
          GNS · GAME NETWORK SERVICE · v1.0
        </div>
      </section>

      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[color-mix(in_srgb,var(--ink)_95%,var(--accent))] px-page py-12 text-paper md:px-16">
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <div className="absolute left-[10%] top-[12%] size-2 bg-paper" />
          <div className="absolute left-[62%] top-[20%] size-1.5 bg-accent" />
          <div className="absolute left-[24%] top-[62%] size-1 bg-paper" />
          <div className="absolute right-[16%] bottom-[18%] size-2 bg-paper" />
          <div className="absolute inset-x-[14%] top-[22%] h-px rotate-12 bg-paper/25" />
          <div className="absolute inset-x-[18%] bottom-[28%] h-px -rotate-12 bg-accent/30" />
          <div className="absolute left-[28%] top-[14%] h-[58%] w-px rotate-[28deg] bg-paper/20" />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_center,color-mix(in_srgb,var(--ink)_92%,transparent)_0%,transparent_80%)]" />

        <div className="relative z-10 w-full max-w-[380px]">
          <div className="mono caps mb-1.5 text-[10px] tracking-[0.18em] text-accent">
            00 {'//'} SIGN IN
          </div>
          <h2 className="display m-0 text-[28px] font-bold tracking-[-0.01em]">
            3초 안에 시작
          </h2>
          <p className="mb-7 mt-1.5 text-xs text-paper/60">
            소셜 계정으로 즉시 로그인. 가입 폼 없음.
          </p>

          <div className="flex flex-col gap-2">
            {SIGN_IN_OPTIONS.map((option, index) => (
              <Link
                aria-label={option.outcome.landingLabel}
                className={[
                  'gns-btn lg w-full justify-between',
                  index === 0
                    ? 'primary'
                    : 'border-paper/20 bg-transparent text-paper hover:border-paper/40 hover:bg-paper/10 hover:text-paper',
                ].join(' ')}
                href={authHref(
                  option.outcome,
                  option.provider,
                  safeRedirectTarget,
                )}
                key={option.label}
              >
                <span>{option.label}</span>
                {option.eyebrow ? (
                  <span className="mono text-[9px]">{option.eyebrow}</span>
                ) : null}
              </Link>
            ))}
          </div>

          <div className="my-6 flex items-center gap-3 text-paper/40">
            <span className="h-px flex-1 bg-current" />
            <span className="mono text-[10px] tracking-[0.16em]">OR</span>
            <span className="h-px flex-1 bg-current" />
          </div>

          <Link
            className="gns-btn ghost lg w-full justify-center border-paper/20 text-paper/70 hover:border-paper/40 hover:bg-paper/10 hover:text-paper"
            href={authHref(DEMO_AUTH_OUTCOMES.existing, 'google', '/lobby')}
          >
            로그인 없이 로비 둘러보기 →
          </Link>

          <div className="mt-5 grid gap-2">
            {DEMO_SHORTCUTS.map((scenario) => (
              <Link
                className="mono flex items-center justify-between border border-paper/15 px-3 py-2 text-[10px] uppercase tracking-[0.12em] text-paper/55 transition hover:border-paper/35 hover:text-paper"
                href={authHref(
                  scenario,
                  scenario.defaultProvider,
                  safeRedirectTarget,
                )}
                key={scenario.scenario}
              >
                <span>{scenario.landingLabel}</span>
                <span>→</span>
              </Link>
            ))}
          </div>

          <p className="mono mt-5 text-center text-[10px] leading-5 text-paper/40">
            계속 시 이용약관 · 개인정보처리방침 동의
            <br />
            닉네임 외 정보는 외부에 공개되지 않습니다
          </p>

          <Link
            aria-label="Open UI showcase"
            className="mono mt-5 block text-center text-[10px] uppercase tracking-[0.14em] text-paper/35 hover:text-paper/70"
            href="/ui"
          >
            UI showcase
          </Link>
        </div>
      </section>
    </main>
  );
}
