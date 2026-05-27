'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo, useState, useTransition, type ReactNode } from 'react';

import { deleteSession } from '@gns/api-client';
import type { AppSession } from '@gns/types';
import { Avatar, Button, Drawer, Input, useIsMobileViewport } from '@gns/ui';

import { ThemeToggle } from '../../theme-toggle';

type AppShellProps = {
  children: ReactNode;
  session: AppSession;
};

const NAV_ITEMS = [
  { href: '/lobby', label: 'Lobby' },
  { href: '/friends', label: 'Friends' },
  { href: '/profile', label: 'Profile' },
];

const NOTIFICATIONS = [
  '팀 초대가 도착했습니다.',
  '랭크 스쿼드 모집이 시작되었습니다.',
  '신고 처리 상태가 업데이트되었습니다.',
];

function getAvatarPresence(presence: AppSession['user']['presence']) {
  return presence === 'on' ? 'on' : 'off';
}

function getPageTitle(pathname: string): string {
  if (pathname.startsWith('/lobby')) {
    return 'Lobby';
  }

  if (pathname.startsWith('/friends')) {
    return 'Friends';
  }

  if (pathname.startsWith('/profile')) {
    return 'Profile';
  }

  return 'App';
}

export function AppShell({ children, session }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isMobile = useIsMobileViewport();
  const [navOpen, setNavOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isLoggingOut, startLogoutTransition] = useTransition();
  const pageTitle = getPageTitle(pathname);
  const activeNavHref = useMemo(() => {
    return (
      NAV_ITEMS.find((item) =>
        pathname === item.href ? true : pathname.startsWith(`${item.href}/`),
      )?.href ?? '/lobby'
    );
  }, [pathname]);

  async function handleLogout(): Promise<void> {
    await deleteSession();
    startLogoutTransition(() => {
      router.push('/');
      router.refresh();
    });
  }

  return (
    <>
      <div className="min-h-screen text-ink">
        <header className="sticky top-0 z-40 border-b border-line-2 bg-paper/95 backdrop-blur">
          <div className="mx-auto flex max-w-container-desktop items-center gap-3 px-page py-3 md:min-h-[72px] md:py-4">
            <div className="flex min-w-0 flex-1 items-center gap-3 md:gap-5">
              <Button
                aria-label="Open navigation"
                className="md:hidden"
                icon={<span aria-hidden="true">☰</span>}
                iconOnly
                onClick={() => setNavOpen(true)}
                variant="ghost"
              />
              <Link
                className="shrink-0 font-display text-xl uppercase tracking-[0.18em] text-ink"
                href="/lobby"
              >
                GNS
              </Link>
              <div className="hidden min-w-0 max-w-sm flex-1 md:block">
                <Input
                  aria-label="Search rooms"
                  helper="Search and filter hooks land in the next batch."
                  prefix={<span aria-hidden="true">⌕</span>}
                  readOnly
                  value="Search rooms, hosts, or codes"
                />
              </div>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = item.href === activeNavHref;

                return (
                  <Link
                    className={[
                      'inline-flex min-h-touch-md items-center rounded-card border px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] transition',
                      isActive
                        ? 'border-line bg-ink text-paper'
                        : 'border-transparent bg-transparent text-ink-2 hover:border-line-2 hover:bg-paper-hi hover:text-ink',
                    ].join(' ')}
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="relative flex items-center gap-2">
              <ThemeToggle />
              <Button
                aria-label="Open notifications"
                icon={<span aria-hidden="true">🔔</span>}
                iconOnly
                onClick={() => {
                  if (isMobile) {
                    setNotificationsOpen(true);
                  } else {
                    setProfileOpen(false);
                    setNotificationsOpen((currentValue) => !currentValue);
                  }
                }}
                variant="ghost"
              />
              <button
                className="hidden items-center gap-3 rounded-card border border-line-2 bg-paper-hi px-3 py-2 text-left md:inline-flex"
                onClick={() => {
                  setNotificationsOpen(false);
                  setProfileOpen((currentValue) => !currentValue);
                }}
                type="button"
              >
                <Avatar
                  nickname={session.user.nickname}
                  presence={getAvatarPresence(session.user.presence)}
                  role={session.user.role}
                  userId={session.user.id}
                />
                <span className="space-y-0.5">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">
                    Signed in
                  </span>
                  <span className="block text-sm text-ink">
                    {session.user.nickname}
                  </span>
                </span>
              </button>

              {notificationsOpen && !isMobile ? (
                <div className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[22rem] rounded-card border border-line bg-paper p-4 shadow-panel">
                  <div className="space-y-1">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
                      Notifications
                    </p>
                    <p className="text-sm text-ink-2">
                      {session.notificationCount} live updates are waiting in
                      the mock session.
                    </p>
                  </div>
                  <div className="mt-4 space-y-3">
                    {NOTIFICATIONS.map((item) => (
                      <div
                        className="rounded-card border border-line-2 bg-paper-hi p-3 text-sm text-ink-2"
                        key={item}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {profileOpen ? (
                <div className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[18rem] rounded-card border border-line bg-paper p-4 shadow-panel">
                  <div className="flex items-center gap-3">
                    <Avatar
                      nickname={session.user.nickname}
                      presence={getAvatarPresence(session.user.presence)}
                      role={session.user.role}
                      userId={session.user.id}
                    />
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
                        Profile
                      </p>
                      <p className="text-sm text-ink">
                        {session.user.nickname}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-col gap-2">
                    <Link
                      className="rounded-card border border-line-2 bg-paper-hi px-4 py-3 text-sm text-ink transition hover:border-line hover:bg-paper"
                      href="/profile"
                    >
                      View profile
                    </Link>
                    <button
                      className="rounded-card border border-line-2 bg-paper-hi px-4 py-3 text-left text-sm text-ink transition hover:border-line hover:bg-paper"
                      disabled={isLoggingOut}
                      onClick={() => {
                        void handleLogout();
                      }}
                      type="button"
                    >
                      {isLoggingOut ? 'Signing out…' : 'Sign out demo'}
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
          <div className="border-t border-line-3 bg-paper md:hidden">
            <div className="mx-auto flex max-w-container-desktop items-center justify-between px-page py-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
                  App shell
                </p>
                <p className="text-sm text-ink">{pageTitle}</p>
              </div>
              <Button
                aria-label="Open notifications drawer"
                icon={<span aria-hidden="true">🔔</span>}
                iconOnly
                onClick={() => setNotificationsOpen(true)}
                variant="ghost"
              />
            </div>
          </div>
        </header>

        <main className="mx-auto flex max-w-container-desktop flex-col gap-6 px-page py-6">
          {children}
        </main>
      </div>

      <Drawer
        onClose={() => setNavOpen(false)}
        open={navOpen}
        title="Navigation"
      >
        <div className="space-y-5">
          <div className="flex items-center gap-3 rounded-card border border-line-2 bg-paper-hi p-3">
            <Avatar
              nickname={session.user.nickname}
              presence={getAvatarPresence(session.user.presence)}
              role={session.user.role}
              userId={session.user.id}
            />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
                Profile
              </p>
              <p className="text-sm text-ink">{session.user.nickname}</p>
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = item.href === activeNavHref;

              return (
                <Link
                  className={[
                    'rounded-card border px-4 py-3 text-sm transition',
                    isActive
                      ? 'border-line bg-ink text-paper'
                      : 'border-line-2 bg-paper-hi text-ink hover:border-line hover:bg-paper',
                  ].join(' ')}
                  href={item.href}
                  key={item.href}
                  onClick={() => setNavOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Button
            disabled={isLoggingOut}
            onClick={() => {
              void handleLogout();
            }}
            variant="ghost"
          >
            {isLoggingOut ? 'Signing out…' : 'Sign out demo'}
          </Button>
        </div>
      </Drawer>

      <Drawer
        onClose={() => setNotificationsOpen(false)}
        open={notificationsOpen && isMobile}
        side="right"
        title="Notifications"
      >
        <div className="space-y-3">
          {NOTIFICATIONS.map((item) => (
            <div
              className="rounded-card border border-line-2 bg-paper-hi p-3 text-sm text-ink-2"
              key={item}
            >
              {item}
            </div>
          ))}
        </div>
      </Drawer>
    </>
  );
}
