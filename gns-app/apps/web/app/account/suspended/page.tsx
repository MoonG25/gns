import Link from 'next/link';
import { DEMO_AUTH_OUTCOMES } from '@gns/types';

export default function SuspendedAccountPage() {
  const outcome = DEMO_AUTH_OUTCOMES.suspended;

  return (
    <main className="min-h-screen px-page py-8 text-ink">
      <section className="mx-auto flex max-w-2xl flex-col gap-6 rounded-card border border-danger bg-paper p-6 shadow-panel md:p-8">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-danger">
            {outcome.statusLabel}
          </p>
          <h1 className="font-display text-display-sm leading-none">
            This account is temporarily suspended
          </h1>
          <p className="text-sm leading-6 text-ink-2">
            Reason: repeated harassment reports. Ends at: 2026-06-03 18:00 KST.
            The real API batch will hydrate this from auth callback responses.
          </p>
        </div>

        <div className="rounded-card border border-line-2 bg-paper-hi p-4 text-sm leading-6 text-ink-2">
          If you believe this was a mistake, use the appeal route below so the
          later support flow has a stable target.
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Link
            className="inline-flex min-h-touch-md items-center justify-center rounded-card border border-line-2 bg-paper-hi px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-ink transition hover:border-line hover:bg-paper"
            href="/"
          >
            Back to landing
          </Link>
          <a
            className="inline-flex min-h-touch-md items-center justify-center rounded-card border border-danger bg-paper px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-danger transition hover:bg-danger hover:text-paper"
            href="mailto:support@example.com?subject=GNS%20suspension%20appeal"
          >
            Appeal by email
          </a>
        </div>
      </section>
    </main>
  );
}
