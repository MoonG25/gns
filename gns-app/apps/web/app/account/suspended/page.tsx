import Link from 'next/link';
import { DEMO_AUTH_OUTCOMES } from '@gns/types';

const DETAILS = [
  {
    label: '사유',
    value: '도배 · 외부 거래 권유 (운영정책 §4.2)',
  },
  {
    danger: true,
    label: '기간',
    value: '7일 · 2026-06-02 09:00 해제 예정',
  },
  {
    label: '접수 신고',
    value: '3건 · 신고자 익명 처리',
  },
  {
    label: '검토일',
    value: '2026-05-26 14:22 KST',
  },
];

export default function SuspendedAccountPage() {
  const outcome = DEMO_AUTH_OUTCOMES.suspended;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink px-page py-[60px] text-center text-paper">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:32px_32px]" />

      <section className="relative z-10 flex w-full max-w-[620px] flex-col items-center gap-4">
        <p className="mono caps text-[11px] tracking-[0.22em] text-danger">
          ACCOUNT // SUSPENDED
        </p>

        <div className="display my-2 grid size-[84px] place-items-center border-2 border-danger text-[44px] font-bold text-danger">
          !
        </div>

        <h1 className="display m-0 max-w-[620px] text-[36px] font-bold tracking-[-0.02em]">
          이 계정은 일시 정지됐어요
        </h1>

        <p className="max-w-[460px] text-[13px] leading-[1.6] text-paper/60">
          운영정책 위반이 확인되어 GNS 사용이 잠시 제한됐어요.
          <br />
          정지 사유와 기간은 아래와 같으며, 이의가 있다면 이의신청을 통해
          검토받을 수 있어요.
        </p>

        <p className="sr-only">{outcome.callbackLabel}</p>
        <p className="sr-only">{outcome.callbackDescription}</p>

        <div className="mt-3 w-full max-w-[480px] border border-white/15 text-left">
          {DETAILS.map((detail, index) => (
            <div
              className={[
                'grid grid-cols-[120px_1fr]',
                index < DETAILS.length - 1 ? 'border-b border-white/10' : '',
              ].join(' ')}
              key={detail.label}
            >
              <div className="mono caps bg-white/[0.03] px-3.5 py-3 text-[10px] tracking-[0.14em] text-paper/50">
                {detail.label}
              </div>
              <div
                className={[
                  'px-3.5 py-3 text-xs',
                  detail.danger
                    ? 'font-semibold text-danger'
                    : 'font-semibold text-paper',
                ].join(' ')}
              >
                {detail.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2 w-full max-w-[480px] border border-danger bg-[color-mix(in_srgb,var(--danger)_12%,var(--ink))] p-3.5 text-left">
          <div className="mono caps mb-1.5 text-[10px] tracking-[0.14em] text-danger">
            중복 위반 안내
          </div>
          <p className="text-xs leading-[1.5] text-paper/85">
            정지 기간 중 같은 위반이 다시 확인되면 <b>영구 정지</b>로 전환될 수
            있어요. 자세한 기준은 운영정책 §4를 확인해주세요.
          </p>
        </div>

        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <Link
            className="gns-btn ghost border-white/20 text-paper/70 hover:border-white/40 hover:bg-white/10 hover:text-paper"
            href="/"
          >
            운영정책 읽기
          </Link>
          <Link
            className="gns-btn ghost border-white/20 text-paper/70 hover:border-white/40 hover:bg-white/10 hover:text-paper"
            href="/"
          >
            로그아웃
          </Link>
          <a
            className="gns-btn primary"
            href="mailto:support@example.com?subject=GNS%20suspension%20appeal"
          >
            이의신청 →
          </a>
        </div>
      </section>
    </main>
  );
}
