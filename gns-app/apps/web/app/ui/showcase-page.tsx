'use client';

import Link from 'next/link';
import { useMemo, useState, type ReactNode } from 'react';

import {
  ActionSheet,
  Avatar,
  Banner,
  Button,
  Chip,
  Drawer,
  Input,
  Modal,
  SegmentedControl,
  Sheet,
  Tabs,
  ToastProvider,
  Toggle,
  useToast,
} from '@gns/ui';

import { ThemeToggle } from '../theme-toggle';

type DemoSectionProps = {
  children: ReactNode;
  description: string;
  title: string;
};

function DemoSection({ children, description, title }: DemoSectionProps) {
  return (
    <section className="rounded-card border border-line-2 bg-paper p-5 shadow-card md:p-6">
      <div className="mb-5 space-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-3">
          {title}
        </p>
        <p className="max-w-3xl text-sm leading-6 text-ink-2">{description}</p>
      </div>
      {children}
    </section>
  );
}

function ShowcaseContent() {
  const [nickname, setNickname] = useState('NovaHost');
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [selectedChips, setSelectedChips] = useState<string[]>(['ranked']);
  const [activeTab, setActiveTab] = useState('lobby');
  const [activeSegment, setActiveSegment] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [leftDrawerOpen, setLeftDrawerOpen] = useState(false);
  const [rightDrawerOpen, setRightDrawerOpen] = useState(false);
  const [actionSheetOpen, setActionSheetOpen] = useState(false);
  const { pushToast } = useToast();

  const actionItems = useMemo(
    () => [
      {
        description: '초대 링크를 즉시 복사합니다.',
        id: 'copy',
        label: 'Copy invite',
        onSelect: () => {
          pushToast({
            description:
              '링크를 클립보드에 복사했다고 가정한 데모 토스트입니다.',
            kind: 'success',
            title: 'Invite copied',
          });
        },
      },
      {
        description: '채팅 영역만 남기고 정보를 숨깁니다.',
        id: 'focus',
        label: 'Focus chat',
        onSelect: () => {
          pushToast({
            description: '모바일 채팅 집중 모드와 연결될 자리입니다.',
            kind: 'info',
            title: 'Focus mode',
          });
        },
      },
      {
        description: '운영자에게 신고 플로우를 여는 위험 액션입니다.',
        id: 'report',
        label: 'Report room',
        onSelect: () => {
          pushToast({
            description: 'danger tone과 alert role을 확인하는 용도입니다.',
            kind: 'danger',
            title: 'Report started',
          });
        },
        tone: 'danger' as const,
      },
    ],
    [pushToast],
  );

  const filterChips = [
    { id: 'ranked', label: 'Ranked' },
    { id: 'voice', label: 'Voice chat' },
    { id: 'beginner', label: 'Beginner friendly' },
  ];

  return (
    <>
      <main className="min-h-screen px-page py-8 text-ink">
        <section className="mx-auto flex max-w-container-desktop flex-col gap-6">
          <div className="rounded-card border border-line bg-paper p-6 shadow-panel md:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em] text-ink-3">
                  <span className="font-mono">M1 Closeout</span>
                  <span className="rounded-full border border-line-2 px-3 py-1">
                    UI Showcase
                  </span>
                </div>
                <div className="space-y-3">
                  <h1 className="font-display text-display-sm leading-none md:text-display-lg">
                    GNS primitives in one responsive surface
                  </h1>
                  <p className="max-w-2xl text-sm leading-6 text-ink-2 md:text-base">
                    Buttons, inputs, overlays, toast, and mobile substitutions
                    can now be checked in one route before real feature screens
                    land.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  className="inline-flex min-h-touch-md items-center justify-center rounded-card border border-line-2 bg-paper-hi px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-ink transition hover:border-line hover:bg-paper"
                  href="/"
                >
                  Back home
                </Link>
                <ThemeToggle />
              </div>
            </div>
          </div>

          <Banner
            action={{
              label: 'Push toast',
              onClick: () =>
                pushToast({
                  description: '배너 액션에서 직접 토스트를 띄우는 흐름입니다.',
                  kind: 'success',
                  title: 'Banner action',
                }),
            }}
            dismissible
            id="ui-showcase-banner"
            title="Showcase route is ready"
          >
            Storybook 전 단계에서 primitive 동작과 모바일 대체 규칙을 한 번에
            확인할 수 있도록 만든 중간 검증 화면입니다.
          </Banner>

          <DemoSection
            description="폼, 선택, identity primitive를 실제 상태 변화와 함께 볼 수 있습니다."
            title="Inputs and selection"
          >
            <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Input
                    helper="닉네임은 공개 프로필에 바로 반영됩니다."
                    label="Nickname"
                    maxLength={16}
                    onChange={(event) => setNickname(event.target.value)}
                    prefix="@"
                    status={nickname.length >= 4 ? 'success' : 'checking'}
                    value={nickname}
                  />
                  <div className="rounded-card border border-line-2 bg-paper-hi p-4">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
                      Toggle
                    </p>
                    <div className="mt-4">
                      <Toggle
                        checked={notificationsOn}
                        label="Room notifications"
                        onCheckedChange={setNotificationsOn}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
                    Filter chips
                  </p>
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {filterChips.map((chip) => {
                      const isSelected = selectedChips.includes(chip.id);

                      return (
                        <Chip
                          key={chip.id}
                          onClick={() => {
                            setSelectedChips((currentValue) =>
                              isSelected
                                ? currentValue.filter(
                                    (item) => item !== chip.id,
                                  )
                                : [...currentValue, chip.id],
                            );
                          }}
                          onRemove={
                            isSelected
                              ? () =>
                                  setSelectedChips((currentValue) =>
                                    currentValue.filter(
                                      (item) => item !== chip.id,
                                    ),
                                  )
                              : undefined
                          }
                          removableLabel={`${chip.label} filter remove`}
                          selected={isSelected}
                          variant={chip.id === 'voice' ? 'accent' : 'default'}
                        >
                          {chip.label}
                        </Chip>
                      );
                    })}
                  </div>
                </div>

                <Tabs
                  active={activeTab}
                  onChange={setActiveTab}
                  tabs={[
                    { count: 12, id: 'lobby', label: 'Lobby' },
                    { count: 4, id: 'rooms', label: 'Rooms' },
                    { count: 2, id: 'friends', label: 'Friends' },
                    { count: 7, id: 'events', label: 'Events' },
                  ]}
                />

                <SegmentedControl
                  onChange={setActiveSegment}
                  options={[
                    { count: 18, id: 'all', label: 'All' },
                    { count: 5, id: 'mine', label: 'Mine' },
                    { count: 3, id: 'saved', label: 'Saved' },
                  ]}
                  value={activeSegment}
                />
              </div>

              <div className="space-y-5">
                <div className="rounded-card border border-line-2 bg-paper-hi p-4">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
                    Avatar states
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <Avatar
                      nickname={nickname || '??'}
                      presence="on"
                      role="host"
                      userId="host-1"
                    />
                    <Avatar nickname="Luna" presence="off" userId="guest-2" />
                    <Avatar
                      avatarUrl="https://example.com/avatar.png"
                      nickname="Pixel"
                      presence="on"
                      userId="guest-3"
                    />
                  </div>
                </div>

                <div className="rounded-card border border-line-2 bg-paper-hi p-4">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
                    Button variants
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button variant="primary">Primary</Button>
                    <Button>Default</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="danger">Danger</Button>
                  </div>
                </div>
              </div>
            </div>
          </DemoSection>

          <DemoSection
            description="Overlay primitives와 toast를 실제 트리거 버튼으로 연결했습니다. 모바일 프로젝트에선 auto modal이 sheet로 보입니다."
            title="Overlays and feedback"
          >
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <button
                className="rounded-card border border-line-2 bg-paper-hi p-5 text-left transition hover:border-line hover:bg-paper"
                onClick={() => setModalOpen(true)}
                type="button"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
                  Modal
                </p>
                <h2 className="mt-3 font-display text-2xl">
                  Auto dialog / sheet
                </h2>
                <p className="mt-3 text-sm leading-6 text-ink-2">
                  same API로 desktop dialog와 mobile sheet를 함께 검증합니다.
                </p>
              </button>

              <button
                className="rounded-card border border-line-2 bg-paper-hi p-5 text-left transition hover:border-line hover:bg-paper"
                onClick={() => setSheetOpen(true)}
                type="button"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
                  Sheet
                </p>
                <h2 className="mt-3 font-display text-2xl">
                  Bottom info panel
                </h2>
                <p className="mt-3 text-sm leading-6 text-ink-2">
                  member list, game info, multi-step create flow의 바닥이 되는
                  component 입니다.
                </p>
              </button>

              <button
                className="rounded-card border border-line-2 bg-paper-hi p-5 text-left transition hover:border-line hover:bg-paper"
                onClick={() => setActionSheetOpen(true)}
                type="button"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
                  ActionSheet
                </p>
                <h2 className="mt-3 font-display text-2xl">Message actions</h2>
                <p className="mt-3 text-sm leading-6 text-ink-2">
                  hover 기반 메뉴를 모바일에서 대체하는 메뉴 구조입니다.
                </p>
              </button>

              <button
                className="rounded-card border border-line-2 bg-paper-hi p-5 text-left transition hover:border-line hover:bg-paper"
                onClick={() => setLeftDrawerOpen(true)}
                type="button"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
                  Left drawer
                </p>
                <h2 className="mt-3 font-display text-2xl">Navigation</h2>
                <p className="mt-3 text-sm leading-6 text-ink-2">
                  모바일 앱쉘의 햄버거 메뉴 베이스입니다.
                </p>
              </button>

              <button
                className="rounded-card border border-line-2 bg-paper-hi p-5 text-left transition hover:border-line hover:bg-paper"
                onClick={() => setRightDrawerOpen(true)}
                type="button"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
                  Right drawer
                </p>
                <h2 className="mt-3 font-display text-2xl">Notifications</h2>
                <p className="mt-3 text-sm leading-6 text-ink-2">
                  종 아이콘에서 열리는 알림 패널 용도로 같은 primitive를
                  재사용합니다.
                </p>
              </button>

              <button
                className="rounded-card border border-line-2 bg-paper-hi p-5 text-left transition hover:border-line hover:bg-paper"
                onClick={() =>
                  pushToast({
                    description:
                      '모바일에선 상단, 데스크탑에선 우하단으로 stack 됩니다.',
                    kind: 'warn',
                    title: 'Viewport aware toast',
                  })
                }
                type="button"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-3">
                  Toast
                </p>
                <h2 className="mt-3 font-display text-2xl">Push feedback</h2>
                <p className="mt-3 text-sm leading-6 text-ink-2">
                  stack max 3, aria-live, hover pause의 QA 표면입니다.
                </p>
              </button>
            </div>
          </DemoSection>
        </section>
      </main>

      <Modal
        footer={
          <>
            <Button onClick={() => setModalOpen(false)} variant="ghost">
              Cancel
            </Button>
            <Button
              onClick={() => {
                setModalOpen(false);
                pushToast({
                  description: 'modal footer action이 연결된 상태입니다.',
                  kind: 'success',
                  title: 'Room joined',
                });
              }}
              variant="primary"
            >
              Join room
            </Button>
          </>
        }
        onClose={() => setModalOpen(false)}
        open={modalOpen}
        title="Join ranked squad"
      >
        <p>
          auto variant는 desktop에서는 dialog, mobile에서는 sheet로 바뀝니다.
        </p>
      </Modal>

      <Sheet
        onClose={() => setSheetOpen(false)}
        open={sheetOpen}
        title="Room members"
      >
        <div className="space-y-3">
          <p>NovaHost · host</p>
          <p>LunaSupport · voice on</p>
          <p>PixelTank · ready check complete</p>
        </div>
      </Sheet>

      <Drawer
        onClose={() => setLeftDrawerOpen(false)}
        open={leftDrawerOpen}
        title="Navigation"
      >
        <nav className="space-y-3">
          <p>Lobby</p>
          <p>Rooms</p>
          <p>Friends</p>
          <p>Profile</p>
        </nav>
      </Drawer>

      <Drawer
        onClose={() => setRightDrawerOpen(false)}
        open={rightDrawerOpen}
        side="right"
        title="Notifications"
      >
        <div className="space-y-4">
          <p>팀 초대가 도착했습니다.</p>
          <p>신고 처리 상태가 업데이트되었습니다.</p>
        </div>
      </Drawer>

      <ActionSheet
        actions={actionItems}
        onClose={() => setActionSheetOpen(false)}
        open={actionSheetOpen}
        title="Message actions"
      />
    </>
  );
}

export function ShowcasePage() {
  return (
    <ToastProvider>
      <ShowcaseContent />
    </ToastProvider>
  );
}
