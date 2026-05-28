'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, useTransition, type ReactNode } from 'react';

import { deleteSession } from '@gns/api-client';
import type { AppSession } from '@gns/types';

type AppShellProps = {
  children: ReactNode;
  session: AppSession;
};

const NAV_ITEMS = [
  { href: '/lobby', ix: '01', label: '로비' },
  { href: '/room', ix: '02', label: '내 방 ● LIVE' },
  { href: '/friends', ix: '03', label: '친구' },
];

const NOTIFICATIONS = [
  '팀 초대가 도착했습니다.',
  '랭크 스쿼드 모집이 시작되었습니다.',
  '신고 처리 상태가 업데이트되었습니다.',
];

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span
        className="relative grid size-7 place-items-center bg-ink text-paper"
        style={{
          clipPath:
            'polygon(0 4px, 4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%)',
        }}
      >
        <span className="mono text-sm font-bold leading-none">G</span>
        <span className="absolute bottom-px right-0.5 size-1 bg-accent" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="display text-sm font-bold tracking-[0.04em]">GNS</span>
        <span className="mono mt-0.5 text-[8px] tracking-[0.16em] text-ink-3">
          NET.SVC v1.0
        </span>
      </span>
    </span>
  );
}

function UserAvatar({ name, size = 24 }: { name: string; size?: number }) {
  return (
    <span
      className="gns-avatar"
      style={{ fontSize: size * 0.4, height: size, width: size }}
    >
      {name[0] ?? '?'}
    </span>
  );
}

export function AppShell({ children, session }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [code, setCode] = useState('');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isLoggingOut, startLogoutTransition] = useTransition();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  async function handleLogout(): Promise<void> {
    await deleteSession();
    startLogoutTransition(() => {
      router.push('/');
      router.refresh();
    });
  }

  function submitCode(): void {
    if (code.trim().length < 4) {
      return;
    }

    setCode('');
    router.push('/room');
  }

  return (
    <div className="min-h-screen text-ink">
      <header
        className="sticky top-0 z-50 flex h-[60px] items-center border-b border-line-2 px-3 backdrop-blur-xl md:px-5"
        style={{
          background: 'color-mix(in srgb, var(--bg) 80%, transparent)',
        }}
      >
        <Link aria-label="GNS" className="shrink-0" href="/lobby">
          <Logo />
        </Link>
        <div className="ml-3 mr-1 h-7 w-px bg-line-2 md:ml-5" />

        <nav className="flex min-w-0 items-center overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.ix === '01' && pathname.startsWith('/lobby')) ||
              (item.ix === '02' && pathname.startsWith('/room')) ||
              (item.ix === '03' && pathname.startsWith('/friends'));

            return (
              <Link
                className={[
                  'flex h-[60px] items-center gap-1.5 border-b-2 px-2.5 transition md:gap-2 md:px-3.5',
                  isActive
                    ? 'border-accent text-ink'
                    : 'border-transparent text-ink-3 hover:text-ink-2',
                ].join(' ')}
                href={item.href}
                key={`${item.ix}-${item.label}`}
              >
                <span className="mono caps text-[9px] opacity-60">
                  {item.ix}
                </span>
                <span className="caps text-[11px] md:text-xs">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2.5">
          <div className="hidden h-[34px] items-center border border-line-2 bg-paper-hi pl-2.5 md:flex">
            <span className="mono caps text-[9px] tracking-[0.16em] text-ink-3">
              CODE
            </span>
            <input
              aria-label="Join room code"
              className="mono h-8 w-[90px] bg-transparent px-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-ink outline-none placeholder:text-ink-3"
              maxLength={6}
              onChange={(event) => setCode(event.target.value.toUpperCase())}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  submitCode();
                }
              }}
              placeholder="A3K7QM"
              value={code}
            />
            <button
              aria-label="Submit room code"
              className={[
                'grid size-8 place-items-center border-l border-line-2 transition',
                code.length >= 4
                  ? 'bg-accent text-accent-on'
                  : 'bg-transparent text-ink-3',
              ].join(' ')}
              onClick={submitCode}
              type="button"
            >
              →
            </button>
          </div>

          <button
            aria-label="Open notifications"
            className="gns-btn icon ghost relative hidden rounded-none sm:inline-flex"
            onClick={() => {
              setProfileOpen(false);
              setNotificationsOpen((currentValue) => !currentValue);
            }}
            type="button"
          >
            <svg
              fill="none"
              height="14"
              viewBox="0 0 14 14"
              width="14"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 5a4 4 0 0 1 8 0v3l1.5 2H1.5L3 8V5zM6 11.5c.3.5.7.5 1 .5s.7 0 1-.5"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
            {session.notificationCount > 0 ? (
              <span className="absolute right-1 top-1 size-1.5 bg-accent" />
            ) : null}
          </button>

          <button
            className="flex h-[34px] items-center gap-1.5 border border-line-2 bg-paper-hi py-0 pl-2 pr-1.5 md:gap-2 md:pl-2.5"
            onClick={() => {
              setNotificationsOpen(false);
              setProfileOpen((currentValue) => !currentValue);
            }}
            type="button"
          >
            <span className="caps text-[11px] font-semibold">나</span>
            <UserAvatar name={session.user.nickname} />
          </button>

          {notificationsOpen ? (
            <div className="surface absolute right-16 top-[72px] z-50 w-[22rem] p-4 shadow-panel">
              <div className="mb-4 flex items-center gap-2">
                <span className="pulse" />
                <span className="mono caps text-[10px] tracking-[0.16em]">
                  LIVE FEED
                </span>
                <span className="mono ml-auto text-[10px] text-ink-3">
                  지난 5분
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {NOTIFICATIONS.map((item, index) => (
                  <div
                    className="mono flex gap-2 text-[11px] text-ink-2"
                    key={item}
                  >
                    <span className="w-9 shrink-0 text-ink-3">
                      0:{String(34 + index * 18).padStart(2, '0')}
                    </span>
                    <span className="mt-1 size-1.5 shrink-0 bg-accent" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {profileOpen ? (
            <div className="surface absolute right-5 top-[72px] z-50 w-72 p-4 shadow-panel">
              <div className="flex items-center gap-3">
                <UserAvatar name={session.user.nickname} size={32} />
                <div>
                  <p className="mono caps text-[10px] text-ink-3">PROFILE</p>
                  <p className="text-sm font-semibold text-ink">
                    {session.user.nickname}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <Link className="gns-btn ghost justify-center" href="/profile">
                  프로필 보기
                </Link>
                <button
                  className="gns-btn ghost justify-center"
                  disabled={isLoggingOut}
                  onClick={() => {
                    void handleLogout();
                  }}
                  type="button"
                >
                  {isLoggingOut ? '로그아웃 중…' : '로그아웃'}
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}
