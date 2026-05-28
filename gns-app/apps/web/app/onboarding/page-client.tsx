'use client';

import { createDemoSessionResponse } from '@gns/api-client';
import type { AuthProvider } from '@gns/types';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';

import { normalizeRedirectTarget } from '../../lib/auth/session';

type OnboardingPageProps = {
  provider: string;
  redirectTo?: string;
};

type GameOption = {
  code: string;
  hue: number;
  label: string;
};

const GAME_OPTIONS: GameOption[] = [
  { code: 'VAL', hue: 350, label: 'VALORANT' },
  { code: 'LOL', hue: 210, label: 'League of Legends' },
  { code: 'OW2', hue: 18, label: 'Overwatch 2' },
  { code: 'CS2', hue: 30, label: 'Counter-Strike 2' },
  { code: 'APEX', hue: 12, label: 'Apex Legends' },
  { code: 'PUBG', hue: 60, label: 'PUBG' },
  { code: 'POE', hue: 340, label: 'Path of Exile' },
  { code: 'TFT', hue: 230, label: 'Teamfight Tactics' },
  { code: 'DOTA', hue: 200, label: 'Dota 2' },
  { code: 'R6', hue: 50, label: 'Rainbow Six Siege' },
  { code: 'PAL', hue: 130, label: 'Palworld' },
  { code: 'DBD', hue: 280, label: 'Dead by Daylight' },
];

const NOTIFICATION_EXAMPLES = [
  { icon: '👋', title: '미아 님이 방에 들어왔어요', when: '방금' },
  { icon: '⏰', title: '모집 마감 10분 전이에요', when: '실시간' },
  { icon: '🚫', title: '방장이 당신을 강제퇴장했어요', when: '즉시' },
];

function MiniLogo() {
  return (
    <div className="grid size-8 shrink-0 place-items-center bg-ink font-display text-sm font-bold text-paper">
      G
    </div>
  );
}

function ProgressBars({ step }: { step: number }) {
  return (
    <div className="mb-4 flex gap-1.5">
      {[0, 1, 2].map((item) => (
        <span
          className={['h-1 flex-1', item <= step ? 'bg-ink' : 'bg-ink-4'].join(
            ' ',
          )}
          key={item}
        />
      ))}
    </div>
  );
}

function HeaderStrip({
  code,
  meta,
  stepLabel,
}: {
  code: string;
  meta: string;
  stepLabel: string;
}) {
  return (
    <div className="mb-8 flex items-center gap-3">
      <MiniLogo />
      <div className="min-w-0 flex-1">
        <p className="mono caps text-[10px] tracking-[0.18em] text-ink-3">
          {code}
        </p>
        <p className="mt-0.5 text-xs text-ink-2">{meta}</p>
      </div>
      <p className="mono text-[10px] tracking-[0.08em] text-ink-3">
        {stepLabel}
      </p>
    </div>
  );
}

function EmptyAvatar({ nickname }: { nickname: string }) {
  return (
    <div className="relative">
      <div className="gns-avatar empty grid size-[120px] place-items-center text-5xl">
        {nickname.trim()[0] ?? '+'}
      </div>
      <div className="absolute -bottom-1 -right-1 grid size-8 place-items-center bg-ink text-sm text-paper">
        📷
      </div>
    </div>
  );
}

function ToggleMark({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={['gns-toggle', checked ? 'on' : ''].join(' ')}
    />
  );
}

function GameCover({ game }: { game: GameOption }) {
  return (
    <div
      className="relative size-12 overflow-hidden"
      style={{
        background: `linear-gradient(135deg, hsl(${game.hue},45%,35%) 0%, hsl(${game.hue},25%,18%) 100%)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, rgba(255,255,255,0.3) 0 1px, transparent 1px 6px)',
        }}
      />
      <div className="mono absolute bottom-1 left-1.5 text-[9px] font-semibold tracking-[0.12em] text-white/90">
        {game.code}
      </div>
    </div>
  );
}

export function OnboardingPage({ provider, redirectTo }: OnboardingPageProps) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [nickname, setNickname] = useState('레오');
  const [bio, setBio] = useState('발로 플5 / 디코 OK');
  const [steamPublic, setSteamPublic] = useState(false);
  const [favoriteGames, setFavoriteGames] = useState<string[]>(['VAL', 'LOL']);
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isFinishing, startFinishingTransition] = useTransition();
  const safeRedirectTarget = normalizeRedirectTarget(redirectTo);

  const canContinue =
    (step === 0 && nickname.trim().length >= 2) ||
    (step === 1 && favoriteGames.length > 0) ||
    step === 2;

  async function finishOnboarding(
    notificationsEnabled = notificationsOn,
  ): Promise<void> {
    try {
      const response = await createDemoSessionResponse({
        favoriteGames,
        nickname,
        notificationsEnabled,
        provider: provider as AuthProvider,
        scenario: 'new',
      });

      if (!response.session || !response.experience) {
        throw new Error('Demo onboarding did not return a session payload.');
      }

      startFinishingTransition(() => {
        router.push(safeRedirectTarget ?? '/lobby');
        router.refresh();
      });
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to finish onboarding.',
      );
    }
  }

  function toggleGame(code: string): void {
    setFavoriteGames((currentGames) =>
      currentGames.includes(code)
        ? currentGames.filter((item) => item !== code)
        : [...currentGames, code],
    );
  }

  return (
    <main className="min-h-screen bg-bg bg-[linear-gradient(var(--line-3)_1px,transparent_1px),linear-gradient(90deg,var(--line-3)_1px,transparent_1px)] bg-[size:32px_32px] px-page py-14 text-ink">
      {step === 0 ? (
        <section className="mx-auto w-full max-w-[600px]">
          <ProgressBars step={step} />
          <p className="mono caps mb-2 text-[10px] tracking-[0.16em] text-ink-3">
            STEP 2 / 4 // PROFILE SETUP
          </p>
          <h1 className="display mb-2 text-[40px] font-bold leading-none tracking-[-0.02em]">
            닉네임을 정해주세요
          </h1>
          <p className="mb-6 text-[13px] text-ink-2">
            방에서 표시될 이름이에요. 변경은 30일에 한 번 가능합니다.
          </p>

          <div className="surface mb-3.5 grid gap-6 p-6 sm:grid-cols-[120px_1fr]">
            <div>
              <EmptyAvatar nickname={nickname} />
              <button
                className="gns-btn ghost mt-2 w-full justify-center text-[11px]"
                type="button"
              >
                업로드
              </button>
            </div>
            <div>
              <label className="mono caps mb-1.5 block text-[10px] tracking-[0.12em] text-ink-3">
                닉네임 <span className="text-danger">필수</span>
              </label>
              <div className="input flex items-center gap-2">
                <input
                  className="min-w-0 flex-1 border-0 bg-transparent text-sm outline-none"
                  maxLength={16}
                  onChange={(event) => setNickname(event.target.value)}
                  value={nickname}
                />
                <span className="mono text-[10px] text-success">✓</span>
              </div>
              <div className="mt-1 flex justify-between text-[10px] text-ink-3">
                <span>한/영/숫자/_ -</span>
                <span className="mono">{nickname.length}/16</span>
              </div>

              <label className="mono caps mb-1.5 mt-3.5 block text-[10px] tracking-[0.12em] text-ink-3">
                한 줄 소개{' '}
                <span className="text-[10px] text-ink-3">(선택)</span>
              </label>
              <input
                className="input"
                maxLength={80}
                onChange={(event) => setBio(event.target.value)}
                placeholder="발로 플5 / 디코 OK"
                value={bio}
              />
            </div>
          </div>

          <button
            aria-pressed={steamPublic}
            className="surface mb-6 flex w-full items-center gap-3.5 p-[18px] text-left"
            onClick={() => setSteamPublic((currentValue) => !currentValue)}
            type="button"
          >
            <span className="text-xl">🎮</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold">
                Steam ID 공개
              </span>
              <span className="mt-0.5 block text-[11px] text-ink-2">
                같은 방 멤버에게 보임 · 기본값 비공개 (옵트인)
              </span>
            </span>
            <ToggleMark checked={steamPublic} />
          </button>

          <div className="flex items-center justify-between gap-3">
            <button className="gns-btn ghost" type="button">
              건너뛰기
            </button>
            <button
              aria-label="Next step"
              className="gns-btn primary lg"
              disabled={!canContinue}
              onClick={() => setStep(1)}
              type="button"
            >
              다음 // 관심 게임 →
            </button>
          </div>
        </section>
      ) : null}

      {step === 1 ? (
        <section className="mx-auto w-full max-w-[640px]">
          <HeaderStrip
            code="01 // ONBOARDING · STEP 3"
            meta="취향을 알려주세요"
            stepLabel="3 / 4"
          />
          <h1 className="display mb-2.5 text-[32px] font-bold leading-[1.2] tracking-[-0.02em]">
            주로 어떤 게임 하세요?
          </h1>
          <p className="mb-6 text-[13px] leading-[1.6] text-ink-2">
            관심 게임을 골라두면 로비에서{' '}
            <b className="text-ink">그 게임 방을 먼저</b> 보여드려요. 여러 개
            선택 가능 · 언제든 변경 가능.
          </p>

          <div className="mb-7 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {GAME_OPTIONS.map((game) => {
              const selected = favoriteGames.includes(game.code);

              return (
                <button
                  className={[
                    'relative flex cursor-pointer flex-col items-center gap-2 border p-3.5',
                    selected
                      ? 'border-ink bg-paper-hi'
                      : 'border-line-2 bg-paper',
                  ].join(' ')}
                  key={game.code}
                  onClick={() => toggleGame(game.code)}
                  type="button"
                >
                  <GameCover game={game} />
                  <span
                    className={[
                      'mono caps text-[10px] tracking-[0.12em]',
                      selected ? 'font-semibold text-ink' : 'text-ink-3',
                    ].join(' ')}
                  >
                    {game.code}
                  </span>
                  {selected ? (
                    <span className="absolute right-1.5 top-1.5 grid size-4 place-items-center bg-accent text-[10px] font-bold text-paper">
                      ✓
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="mono flex-1 text-[10px] tracking-[0.06em] text-ink-3">
              <b className="text-ink">{favoriteGames.length}개 선택됨</b> ·
              검색해서 다른 게임도 추가 가능
            </span>
            <button
              className="gns-btn ghost"
              onClick={() => setStep(2)}
              type="button"
            >
              건너뛰기
            </button>
            <button
              aria-label="Next step"
              className="gns-btn primary lg"
              disabled={!canContinue}
              onClick={() => setStep(2)}
              type="button"
            >
              다음 // 알림 설정 →
            </button>
          </div>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="mx-auto w-full max-w-[520px]">
          <HeaderStrip
            code="01 // ONBOARDING · STEP 4"
            meta="거의 다 왔어요"
            stepLabel="4 / 4"
          />
          <h1 className="display mb-2.5 text-[32px] font-bold leading-[1.2] tracking-[-0.02em]">
            새로 들어왔을 때
            <br />
            바로 알려드릴게요
          </h1>
          <p className="mb-7 text-[13px] leading-[1.6] text-ink-2">
            GNS는 1시간 안에 빠르게 매칭되기 때문에,{' '}
            <b className="text-ink">
              방 입장 · 마감 임박 · 강퇴 같은 핵심 알림
            </b>
            은 브라우저 푸시로 받는 게 좋아요. 언제든 끌 수 있어요.
          </p>

          <div className="mb-5 border border-line-2 bg-paper">
            {NOTIFICATION_EXAMPLES.map((example, index) => (
              <div
                className={[
                  'flex items-center gap-3 px-3.5 py-3',
                  index < NOTIFICATION_EXAMPLES.length - 1
                    ? 'border-b border-line-3'
                    : '',
                ].join(' ')}
                key={example.title}
              >
                <div className="grid size-8 place-items-center border border-line-2 bg-paper-hi text-base">
                  {example.icon}
                </div>
                <span className="flex-1 text-[13px]">{example.title}</span>
                <span className="mono text-[10px] tracking-[0.06em] text-ink-3">
                  {example.when}
                </span>
              </div>
            ))}
          </div>

          <div className="mb-6 flex gap-3 bg-paper-2 p-3.5">
            <span className="text-base text-ink-3">💡</span>
            <p className="text-xs leading-[1.5] text-ink-2">
              거부해도 됩니다. 사이트 내 알림과 이메일 요약(주간 1회)만으로도
              충분해요. 나중에 마이페이지 → 알림에서 켤 수 있어요.
            </p>
          </div>

          {errorMessage ? (
            <p className="mb-4 border border-danger bg-paper p-4 text-sm text-danger">
              {errorMessage}
            </p>
          ) : null}

          <div className="flex gap-2">
            <button
              className="gns-btn ghost flex-1 justify-center"
              onClick={() => {
                setNotificationsOn(false);
                void finishOnboarding(false);
              }}
              type="button"
            >
              나중에 → 건너뛰기
            </button>
            <button
              aria-label="Enter lobby"
              className="gns-btn primary lg flex-[1.4] justify-center"
              disabled={isFinishing}
              onClick={() => {
                setNotificationsOn(true);
                void finishOnboarding(true);
              }}
              type="button"
            >
              {isFinishing ? '입장 중…' : 'GNS 시작 →'}
            </button>
          </div>
          <div className="mono mt-3 text-center text-[10px] leading-[1.6] tracking-[0.04em] text-ink-3">
            허용을 누르면 브라우저가 한 번 더 물어봐요
            <br />
            거부하면 이메일로만 안내드릴게요
          </div>
        </section>
      ) : null}
    </main>
  );
}
