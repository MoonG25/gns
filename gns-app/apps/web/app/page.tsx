import Link from 'next/link';

import { ThemeToggle } from './theme-toggle';

export default function HomePage() {
  return (
    <main className="min-h-screen px-page py-8 text-ink">
      <section className="mx-auto flex max-w-container-desktop flex-col gap-8">
        <div className="flex flex-col gap-6 rounded-card border border-line-2 bg-paper p-6 shadow-card backdrop-blur md:p-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-3">
              M0 Foundation
            </p>
            <h1 className="mt-3 font-display text-display-sm leading-none md:text-display-lg">
              GNS web placeholder
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-ink-2 md:text-base">
              User app baseline for mobile, tablet, and desktop. This screen
              proves the token system, responsive layout, and theme switching
              before feature work begins.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              className="inline-flex min-h-touch-md items-center justify-center rounded-card border border-accent bg-accent px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-accent-on transition hover:brightness-95"
              href="/ui"
            >
              Open UI showcase
            </Link>
            <ThemeToggle />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <article className="rounded-card border border-line-2 bg-paper p-5 shadow-card">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-3">
              Viewport
            </p>
            <h2 className="mt-3 font-display text-2xl">Responsive 3-tier</h2>
            <p className="mt-3 text-sm leading-6 text-ink-2">
              `mobile 320+`, `tablet 768+`, `desktop 1280+` 기준으로
              placeholder가 한 열에서 세 열까지 자연스럽게 재배치됩니다.
            </p>
          </article>
          <article className="rounded-card border border-line-2 bg-paper p-5 shadow-card">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-3">
              Tokens
            </p>
            <h2 className="mt-3 font-display text-2xl">Shared foundation</h2>
            <p className="mt-3 text-sm leading-6 text-ink-2">
              색상, 폰트, 간격, 그림자, safe-area, hit target을 `@gns/tokens`
              에서 생성해 두 앱이 함께 사용합니다.
            </p>
          </article>
          <article className="rounded-card border border-line-2 bg-paper p-5 shadow-card md:col-span-2 xl:col-span-1">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-3">
              Next step
            </p>
            <h2 className="mt-3 font-display text-2xl">UI primitives</h2>
            <p className="mt-3 text-sm leading-6 text-ink-2">
              다음 마일스톤에서 Button, Modal, Toast, Input 등 핵심 primitive를
              실제 showcase와 Storybook 기준으로 검증할 준비가 되었습니다.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
