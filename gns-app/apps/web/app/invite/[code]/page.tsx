import { cookies } from 'next/headers';
import Link from 'next/link';

import { readAuthSession } from '../../../lib/auth/service';

type InvitePageProps = {
  params: Promise<{
    code: string;
  }>;
};

function GameCover() {
  return (
    <div className="relative grid size-[72px] shrink-0 place-items-center overflow-hidden bg-[linear-gradient(135deg,hsl(350,45%,35%),hsl(350,25%,18%))] text-white">
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.3)_0_1px,transparent_1px_6px)] opacity-[0.18]" />
      <span className="mono relative text-xs font-bold tracking-[0.18em]">
        VAL
      </span>
      <span className="absolute right-2 top-2 size-4 border-r border-t border-white/70" />
    </div>
  );
}

function Logo() {
  return (
    <Link className="inline-flex items-center gap-3" href="/">
      <span
        className="grid size-9 place-items-center bg-ink text-paper"
        style={{
          clipPath:
            'polygon(0 6px,6px 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%)',
        }}
      >
        <span className="mono text-base font-bold">G</span>
      </span>
      <span className="leading-none">
        <span className="display block text-base font-bold tracking-[0.04em]">
          GNS
        </span>
        <span className="mono mt-1 block text-[8px] tracking-[0.16em] text-ink-3">
          GAME NETWORK SERVICE
        </span>
      </span>
    </Link>
  );
}

export default async function InvitePage({ params }: InvitePageProps) {
  const { code } = await params;
  const normalizedCode = code.toUpperCase();
  const { session } = readAuthSession(await cookies());
  const acceptHref = session
    ? '/room'
    : `/auth/callback/discord?scenario=new&redirectTo=${encodeURIComponent('/room')}`;

  return (
    <main className="relative grid min-h-screen place-items-center bg-bg bg-[linear-gradient(var(--line-3)_1px,transparent_1px),linear-gradient(90deg,var(--line-3)_1px,transparent_1px)] bg-[size:32px_32px] px-page py-10 text-ink">
      <Link className="gns-btn ghost absolute left-4 top-4" href="/lobby">
        ← 로비로
      </Link>

      <section className="w-full max-w-[480px]">
        <div className="mb-4 text-center">
          <Logo />
        </div>

        <div className="surface notch p-7 shadow-panel">
          <div className="mono caps mb-1 flex items-center gap-2 text-[10px] tracking-[0.18em] text-accent">
            <span className="pulse" />
            <span>INVITE RECEIVED</span>
          </div>
          <h1 className="display mb-4 mt-1 text-2xl font-bold tracking-[-0.01em]">
            방에 초대받았어요
          </h1>

          <div className="mb-4 flex gap-3.5 border border-line-2 bg-paper-hi p-3.5">
            <GameCover />
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex gap-1">
                <span className="mono bg-paper-2 px-2 py-1 text-[10px] font-semibold tracking-[0.08em] text-ink-2">
                  🔒 PRIVATE
                </span>
              </div>
              <h2 className="truncate text-[15px] font-semibold">
                발로 듀오 구해요
              </h2>
              <p className="mono mt-1 text-[10px] text-ink-3">
                VALORANT · HOST: 레오
              </p>
              <div className="mono mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-ink-2">
                <span>👥 3/5</span>
                <span>⏱ 모집 47:23</span>
                <span>📆 방 22h 남음</span>
              </div>
            </div>
          </div>

          <div
            className="mb-3.5 bg-ink px-4 py-3.5 text-center text-paper"
            style={{
              clipPath:
                'polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px))',
            }}
          >
            <div className="mono caps mb-1 text-[9px] tracking-[0.18em] opacity-50">
              ENTRY CODE
            </div>
            <div className="mono tnum text-[32px] font-bold tracking-[0.24em]">
              {normalizedCode}
            </div>
          </div>

          <Link
            className="gns-btn primary lg w-full justify-center"
            href={acceptHref}
          >
            {session ? '방 입장하기 →' : '로그인하고 입장하기 →'}
          </Link>
          <p className="mono mt-3 text-center text-[10px] tracking-[0.06em] text-ink-3">
            STEAM · DISCORD · GOOGLE 중 하나로 로그인
          </p>
        </div>
      </section>
    </main>
  );
}
