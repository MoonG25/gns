import { ThemeToggle } from './theme-toggle';

export default function HomePage() {
  return (
    <main className="min-h-screen px-page py-8 text-ink">
      <section className="mx-auto flex max-w-container-wide flex-col gap-6 rounded-card border border-line-2 bg-paper p-8 shadow-panel backdrop-blur">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-3">
              M0 Foundation
            </p>
            <h1 className="mt-3 font-display text-display-sm leading-none lg:text-display-lg">
              GNS ops placeholder
            </h1>
            <p className="mt-4 text-sm leading-6 text-ink-2 md:text-base">
              Desktop-only operations workspace with the same token foundation,
              but without the web app viewport-fit mobile behavior.
            </p>
          </div>
          <ThemeToggle />
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <article className="rounded-card border border-line-2 bg-paper-hi p-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-3">
              Surface
            </p>
            <h2 className="mt-2 font-display text-2xl">ops.gns.gg</h2>
            <p className="mt-3 text-sm leading-6 text-ink-2">
              운영자 전용 앱은 데스크탑 기준으로만 설계하고, 반응형 범위에서
              제외합니다.
            </p>
          </article>
          <article className="rounded-card border border-line-2 bg-paper-hi p-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-3">
              Isolation
            </p>
            <h2 className="mt-2 font-display text-2xl">Cookie split</h2>
            <p className="mt-3 text-sm leading-6 text-ink-2">
              `apps/web` 와 `apps/ops` 는 별도 앱으로 배포해 인증 범위를
              분리하는 전제를 유지합니다.
            </p>
          </article>
          <article className="rounded-card border border-line-2 bg-paper-hi p-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-3">
              Next step
            </p>
            <h2 className="mt-2 font-display text-2xl">M5 console</h2>
            <p className="mt-3 text-sm leading-6 text-ink-2">
              지금은 토큰과 앱 기초만 올리고, 운영 큐와 권한 매트릭스는 M5에서
              붙입니다.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
