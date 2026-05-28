import Link from 'next/link';
import { DEMO_AUTH_OUTCOMES } from '@gns/types';

const REASONS = [
  {
    desc: '소셜 로그인 창에서 "거부"를 눌렀거나, 권한 범위가 부족해요',
    index: '01',
    title: '인증 제공자(Discord)에서 권한 거부',
  },
  {
    desc: '다시 시도하면 새로 발급돼요',
    index: '02',
    title: '인증 토큰이 만료됐어요',
  },
  {
    desc: '운영정책 위반 이력이 있다면 사유와 함께 안내해드릴게요',
    index: '03',
    title: '계정이 차단됐어요',
  },
];

export default function SignInFailedPage() {
  const outcome = DEMO_AUTH_OUTCOMES.failed;

  return (
    <main className="min-h-screen bg-bg bg-[linear-gradient(var(--line-3)_1px,transparent_1px),linear-gradient(90deg,var(--line-3)_1px,transparent_1px)] bg-[size:32px_32px] px-page py-[60px] text-ink">
      <section className="mx-auto flex min-h-[calc(100vh-120px)] max-w-[560px] flex-col items-center justify-center gap-[18px] text-center">
        <p className="mono caps text-[11px] tracking-[0.2em] text-ink-3">
          SIGN-IN // FAILED
        </p>

        <div className="relative grid size-[200px] place-items-center">
          <div
            className="absolute inset-8 border-2 border-accent"
            style={{
              clipPath: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)',
            }}
          />
          <div
            className="absolute inset-12 border border-line-2"
            style={{
              clipPath: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)',
            }}
          />
          <div className="display mono tnum text-[80px] font-bold leading-none text-ink">
            !
          </div>
          <div className="display mono tnum absolute inset-0 grid place-items-center text-[56px] font-bold tracking-[-0.04em] text-ink opacity-85 mix-blend-difference">
            !
          </div>
        </div>

        <h1 className="display m-0 text-[30px] font-bold tracking-[-0.02em]">
          로그인할 수 없어요
        </h1>
        <p className="max-w-[460px] text-[13px] leading-[1.6] text-ink-2">
          인증을 마쳤지만 GNS 세션을 만들지 못했어요. 다음 중 하나일 수 있어요.
        </p>

        <p className="sr-only">{outcome.callbackLabel}</p>
        <p className="sr-only">{outcome.callbackDescription}</p>

        <div className="w-full max-w-[480px] border border-line-2 bg-paper text-left">
          {REASONS.map((reason, index) => (
            <div
              className={[
                'flex gap-3 px-3.5 py-3',
                index < REASONS.length - 1 ? 'border-b border-line-3' : '',
              ].join(' ')}
              key={reason.index}
            >
              <span className="mono min-w-[22px] pt-0.5 text-[10px] tracking-[0.1em] text-ink-3">
                {reason.index}
              </span>
              <div className="flex-1">
                <div className="text-xs font-semibold text-ink">
                  {reason.title}
                </div>
                <div className="mt-0.5 text-[11px] leading-[1.5] text-ink-3">
                  {reason.desc}
                </div>
              </div>
            </div>
          ))}
          <div className="bg-paper-2 p-2.5 text-center">
            <span className="mono text-[10px] tracking-[0.06em] text-ink-3">
              오류 코드 GNS-AUTH-0420 · 문의 시 함께 알려주세요
            </span>
          </div>
        </div>

        <div className="mt-1 flex gap-2">
          <Link className="gns-btn ghost" href="/">
            다른 방법으로 →
          </Link>
          <Link
            className="gns-btn primary"
            href="/auth/callback/discord?scenario=new"
          >
            다시 시도
          </Link>
        </div>
      </section>
    </main>
  );
}
