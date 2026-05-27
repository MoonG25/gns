import Link from 'next/link';

export default function SignInFailedPage() {
  return (
    <main className="min-h-screen px-page py-8 text-ink">
      <section className="mx-auto flex max-w-lg flex-col gap-6 rounded-card border border-danger bg-paper p-6 shadow-panel md:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-danger">
          Sign-in failed
        </p>
        <div className="space-y-3">
          <h1 className="font-display text-display-sm leading-none">
            We could not finish the provider sign-in
          </h1>
          <p className="text-sm leading-6 text-ink-2">
            The real flow will map API error codes into this screen. For now it
            acts as a dedicated failure placeholder.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Link
            className="inline-flex min-h-touch-md items-center justify-center rounded-card border border-line-2 bg-paper-hi px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-ink transition hover:border-line hover:bg-paper"
            href="/"
          >
            Back to landing
          </Link>
          <Link
            className="inline-flex min-h-touch-md items-center justify-center rounded-card border border-accent bg-accent px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-accent-on transition hover:brightness-95"
            href="/auth/callback/discord?scenario=new"
          >
            Retry demo
          </Link>
        </div>
      </section>
    </main>
  );
}
