export default function ProfilePage() {
  return (
    <div className="rounded-card border border-line-2 bg-paper p-6 shadow-card">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">
        Profile
      </p>
      <h1 className="mt-3 font-display text-3xl">Profile placeholder</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-2">
        The eventual profile screen will swap between tabs on desktop and a
        segmented / stacked layout on mobile. This stub keeps the app shell
        route wiring stable for now.
      </p>
    </div>
  );
}
