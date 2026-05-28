'use client';

import { useState } from 'react';

import type { AppSession, ProfileExperience } from '@gns/types';
import { Avatar, Chip } from '@gns/ui';

type ProfilePageClientProps = {
  experience: ProfileExperience;
  session: AppSession;
};

type ProfileTabId =
  | 'profile'
  | 'account'
  | 'notif'
  | 'block'
  | 'reports'
  | 'activity'
  | 'help';

type ProfileNavItem = {
  count?: number;
  id: ProfileTabId;
  ix: string;
  label: string;
};

const NAV_ITEMS: ProfileNavItem[] = [
  { id: 'profile', ix: '01', label: '내 프로필' },
  { id: 'account', ix: '02', label: '계정 / 로그인' },
  { id: 'notif', ix: '03', label: '알림' },
  { count: 3, id: 'block', ix: '04', label: '차단 관리' },
  { id: 'reports', ix: '05', label: '신고 내역' },
  { id: 'activity', ix: '06', label: '활동 내역' },
  { id: 'help', ix: '07', label: '약관 · 도움말' },
];

const BLOCKED_USERS = [
  { name: '냥냥펀치99', reason: '도배', when: '3일 전' },
  { name: 'OP_PRO', reason: '사기 시도', when: '1주 전' },
  { name: 'rage_quitter', reason: '욕설', when: '2주 전' },
];

const REPORTS = [
  {
    date: '2026-05-27',
    status: '검토 완료',
    target: 'OP_PRO',
    type: '도배/광고',
  },
  {
    date: '2026-05-21',
    status: '처리 중',
    target: 'hidden_duo',
    type: '욕설/비매너',
  },
];

const ACTIVITIES = [
  { meta: 'VALORANT · 5/5', time: '오늘 20:14', title: '방 참여' },
  { meta: 'Discord signup demo', time: '어제 22:10', title: '프로필 수정' },
  { meta: 'Apex · 2/3', time: '3일 전', title: '방 생성' },
];

const FAQS = [
  '왜 방이 1시간만 모집되나요?',
  'Steam ID는 누구에게 보이나요?',
  '차단된 사람과 다시 만날 수 있나요?',
];

function SectionTitle({
  ix,
  meta,
  title,
}: {
  ix: string;
  meta?: string;
  title: string;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <p className="mono caps text-[10px] tracking-[0.16em] text-ink-3">
          {ix} {'//'}
        </p>
        <h2 className="display mt-1 text-[22px] font-bold tracking-[-0.01em] text-ink">
          {title}
        </h2>
      </div>
      {meta ? (
        <p className="mono text-[10px] uppercase tracking-[0.12em] text-ink-3">
          {meta}
        </p>
      ) : null}
    </div>
  );
}

function Label({ children }: { children: string }) {
  return (
    <div className="mono caps mb-1.5 text-[10px] tracking-[0.14em] text-ink-3">
      {children}
    </div>
  );
}

function Toggle({
  defaultOn,
  disabled = false,
}: {
  defaultOn: boolean;
  disabled?: boolean;
}) {
  const [enabled, setEnabled] = useState(defaultOn);

  return (
    <button
      aria-checked={enabled}
      className={[
        'gns-toggle',
        enabled ? 'on' : '',
        disabled ? 'cursor-not-allowed opacity-50' : '',
      ].join(' ')}
      disabled={disabled}
      onClick={() => setEnabled((currentValue) => !currentValue)}
      role="switch"
      type="button"
    />
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="surface p-4">
      <div className="mono caps text-[10px] tracking-[0.14em] text-ink-3">
        {label}
      </div>
      <div className="display mono tnum mt-1 text-[36px] font-bold leading-none">
        {value}
      </div>
    </div>
  );
}

function ToggleRow({
  defaultOn,
  disabled,
  meta,
  title,
}: {
  defaultOn: boolean;
  disabled?: boolean;
  meta?: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-4 border-b border-line-3 py-3 last:border-b-0">
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-medium text-ink">{title}</p>
        {meta ? (
          <p className="mono mt-1 text-[10px] tracking-[0.04em] text-ink-3">
            {meta}
          </p>
        ) : null}
      </div>
      <Toggle defaultOn={defaultOn} disabled={disabled} />
    </div>
  );
}

function EmptyPanel({
  cta,
  icon,
  subtitle,
  title,
}: {
  cta: string;
  icon: string;
  subtitle: string;
  title: string;
}) {
  return (
    <div className="surface flex min-h-[240px] flex-col items-center justify-center gap-3 p-8 text-center">
      <div className="grid size-16 place-items-center border-2 border-dashed border-ink-4 text-[28px] text-ink-4">
        {icon}
      </div>
      <h3 className="display text-base font-bold">{title}</h3>
      <p className="max-w-[280px] text-xs leading-6 text-ink-2">{subtitle}</p>
      <button className="gns-btn ghost mt-1" type="button">
        {cta}
      </button>
    </div>
  );
}

export function ProfilePageClient({
  experience,
  session,
}: ProfilePageClientProps) {
  const [activeTab, setActiveTab] = useState<ProfileTabId>('profile');
  const joinedAt = '2026-05-12';
  const provider = session.user.provider.toUpperCase();
  const roleLabel = session.user.role === 'host' ? 'HOST' : 'MEMBER';

  return (
    <div className="min-h-[calc(100vh-60px)] bg-bg text-ink md:grid md:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="border-b border-line-2 bg-paper/70 p-4 md:border-b-0 md:border-r md:p-5">
        <div className="mono caps mb-3 text-[10px] tracking-[0.16em] text-ink-3">
          마이 // 설정
        </div>

        <nav className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
          {NAV_ITEMS.map((item) => {
            const selected = activeTab === item.id;

            return (
              <button
                className={[
                  'flex shrink-0 items-center gap-2 px-3 py-2 text-left transition md:w-full',
                  selected ? 'bg-ink text-paper' : 'text-ink hover:bg-paper-hi',
                ].join(' ')}
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                type="button"
              >
                <span className="mono text-[9px] tracking-[0.1em] opacity-60">
                  {item.ix}
                </span>
                <span className="text-[13px]">{item.label}</span>
                {item.count ? (
                  <span className="mono ml-auto text-[10px] opacity-70">
                    {item.count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="mt-7 hidden border border-dashed border-ink-4 p-3 md:block">
          <div className="mono caps mb-1 text-[9px] text-ink-3">BUILD</div>
          <div className="mono text-[10px] leading-5 text-ink-2">
            v1.0.0 (MVP)
            <br />
            2026-05-19
          </div>
        </div>
      </aside>

      <main className="w-full max-w-[920px] px-page py-7 md:px-9">
        {activeTab === 'profile' ? (
          <div>
            <SectionTitle ix="01" meta="공개 정보" title="내 프로필" />

            <section className="surface mb-4 grid gap-6 p-5 md:grid-cols-[120px_1fr] md:p-6">
              <div>
                <Avatar
                  nickname={session.user.nickname}
                  presence={session.user.presence === 'on' ? 'on' : 'off'}
                  role={session.user.role}
                  size={120}
                  userId={session.user.id}
                />
                <button
                  className="gns-btn ghost mt-2 w-full justify-center"
                  type="button"
                >
                  사진 변경
                </button>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <Label>닉네임</Label>
                  <div className="flex min-h-[42px] items-center justify-between border border-line-2 bg-paper-hi px-3 text-sm">
                    <h1 className="font-semibold">{experience.heading}</h1>
                    <span className="mono text-[10px] text-success">
                      ✓ 사용 가능
                    </span>
                  </div>
                  <p className="mt-1 flex justify-between text-[11px] text-ink-3">
                    <span>다음 변경 가능: 28일 후</span>
                    <span>2~16자</span>
                  </p>
                </div>

                <div>
                  <Label>가입</Label>
                  <div className="mono min-h-[42px] border border-transparent py-3 text-[13px] text-ink-2">
                    {joinedAt} · via {provider}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <Label>한 줄 소개</Label>
                  <input
                    className="min-h-[42px] w-full border border-line-2 bg-paper-hi px-3 text-sm text-ink outline-none focus:border-ink"
                    defaultValue="발로 플레5 / 디코 OK / 친절"
                    maxLength={80}
                  />
                </div>
              </div>
            </section>

            <section className="surface mb-4 p-5">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <div className="mono caps mb-1 text-[11px] tracking-[0.14em]">
                    STEAM 연동
                  </div>
                  <div className="mono text-xs text-ink-2">
                    76561198xxxxxxxxx
                  </div>
                </div>
                <Chip selected variant="accent">
                  ✓ 연결됨
                </Chip>
              </div>

              <div className="surface-hi flex items-center gap-3 p-3">
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold">
                    같은 방 멤버에게 공개
                  </div>
                  <div className="mt-0.5 text-[11px] text-ink-3">
                    OFF면 본인만 열람 가능. 옵트인 정책으로 기본값은 비공개.
                  </div>
                </div>
                <Toggle defaultOn />
              </div>
            </section>

            <div className="grid gap-2 sm:grid-cols-3">
              <StatCard label="참여한 방" value="23" />
              <StatCard
                label="만든 방"
                value={roleLabel === 'HOST' ? '07' : '03'}
              />
              <StatCard label="차단 중" value="03" />
            </div>
          </div>
        ) : null}

        {activeTab === 'account' ? (
          <div>
            <SectionTitle ix="02" meta="로그인 · 세션" title="계정 / 로그인" />
            <section className="surface mb-4 p-5">
              {[
                ['로그인 제공자', provider],
                ['현재 권한', roleLabel],
                ['세션 상태', 'ACTIVE · DEMO'],
              ].map(([label, value]) => (
                <div
                  className="flex items-center border-b border-line-3 py-3 last:border-b-0"
                  key={label}
                >
                  <span className="text-[13px] text-ink-2">{label}</span>
                  <span className="mono ml-auto text-xs font-semibold text-ink">
                    {value}
                  </span>
                </div>
              ))}
            </section>

            <section className="surface border-danger p-5">
              <div className="mono caps mb-2 text-[11px] tracking-[0.14em] text-danger">
                위험 영역
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex-1">
                  <p className="text-[13px] font-semibold">계정 영구 삭제</p>
                  <p className="mt-1 text-[11px] text-ink-2">
                    30일 후 복구 불가. 만든 방과 채팅 로그는 즉시 익명화돼요.
                  </p>
                </div>
                <button
                  className="gns-btn border-danger text-danger"
                  type="button"
                >
                  계정 삭제
                </button>
              </div>
            </section>
          </div>
        ) : null}

        {activeTab === 'notif' ? (
          <div>
            <SectionTitle
              ix="03"
              meta="이벤트 · 채널"
              title={experience.notificationHeading}
            />
            <section className="surface mb-4 p-5">
              <div className="mono caps mb-2 text-[11px] tracking-[0.14em]">
                알림 채널
              </div>
              <ToggleRow
                defaultOn={session.user.notificationsEnabled}
                meta="탭이 닫혀 있어도 알림"
                title="브라우저 푸시"
              />
              <ToggleRow
                defaultOn
                disabled
                meta="항상 켜져있음 · 변경 불가"
                title="인앱 토스트"
              />
              <ToggleRow
                defaultOn={false}
                meta="주 1회 일요일"
                title="이메일 요약"
              />
              <ToggleRow
                defaultOn={false}
                meta="연동 필요"
                title="디스코드 DM"
              />
            </section>

            <section className="surface p-5">
              <div className="mono caps mb-2 text-[11px] tracking-[0.14em]">
                로비
              </div>
              <ToggleRow defaultOn title="내 방에 누가 들어왔을 때" />
              <ToggleRow
                defaultOn={false}
                title="내가 팔로우한 게임의 신규 방"
              />
              <ToggleRow defaultOn title="친구가 만든 방" />
              <p className="mono mt-4 text-[10px] leading-5 text-ink-3">
                {experience.notificationDescription}
              </p>
            </section>
          </div>
        ) : null}

        {activeTab === 'block' ? (
          <div>
            <SectionTitle ix="04" meta="3 BLOCKED" title="차단 관리" />
            <div className="surface mb-4 bg-[color-mix(in_srgb,var(--accent)_5%,var(--paper))] p-4 text-xs leading-6 text-ink-2">
              차단은 양방향으로 적용돼요. 차단한 유저의 방은 로비에서 숨기고,
              상대방에게 차단 사실이 알려지지 않아요.
            </div>

            <section className="surface overflow-hidden">
              {BLOCKED_USERS.map((user) => (
                <div
                  className="flex items-center gap-3 border-b border-line-3 p-4 last:border-b-0"
                  key={user.name}
                >
                  <Avatar nickname={user.name} size={36} userId={user.name} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="mono mt-0.5 text-[10px] uppercase tracking-[0.04em] text-ink-3">
                      BLOCKED {user.when} · REASON: “{user.reason}”
                    </p>
                  </div>
                  <button className="gns-btn ghost" type="button">
                    차단 해제
                  </button>
                </div>
              ))}
            </section>
          </div>
        ) : null}

        {activeTab === 'reports' ? (
          <div>
            <SectionTitle ix="05" meta="운영 검토" title="신고 내역" />
            <section className="surface overflow-hidden">
              {REPORTS.map((report, index) => (
                <div
                  className="grid gap-2 border-b border-line-3 p-4 text-sm last:border-b-0 sm:grid-cols-[40px_1fr_auto]"
                  key={`${report.target}-${report.date}`}
                >
                  <span className="mono text-[10px] text-ink-3">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="font-semibold">
                      {report.target} · {report.type}
                    </p>
                    <p className="mono mt-1 text-[10px] text-ink-3">
                      {report.date}
                    </p>
                  </div>
                  <Chip
                    selected={report.status === '검토 완료'}
                    variant="accent"
                  >
                    {report.status}
                  </Chip>
                </div>
              ))}
            </section>
          </div>
        ) : null}

        {activeTab === 'activity' ? (
          <div>
            <SectionTitle ix="06" meta="최근 7일" title="활동 내역" />
            <section className="surface overflow-hidden">
              {ACTIVITIES.map((activity, index) => (
                <div
                  className="flex gap-4 border-b border-line-3 p-4 last:border-b-0"
                  key={`${activity.title}-${activity.time}`}
                >
                  <span className="mono w-8 text-[10px] text-ink-3">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{activity.title}</p>
                    <p className="mono mt-1 text-[10px] text-ink-3">
                      {activity.meta} · {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </section>
          </div>
        ) : null}

        {activeTab === 'help' ? (
          <div>
            <SectionTitle ix="07" title="약관 · 도움말" />
            <div className="mb-4 grid gap-3 md:grid-cols-3">
              {[
                ['01', '자주 묻는 질문', `${FAQS.length}개 항목`],
                ['02', '문의 보내기', '평균 응답 6시간'],
                ['03', '운영 공지', '최근 7일 · 4건'],
              ].map(([ix, title, sub]) => (
                <button
                  className="surface-hi p-4 text-left"
                  key={ix}
                  type="button"
                >
                  <div className="mono caps text-[9px] tracking-[0.14em] text-ink-3">
                    {ix} {'//'}
                  </div>
                  <div className="mt-1 text-sm font-semibold">{title}</div>
                  <div className="mono mt-1 text-[10px] text-ink-3">
                    {sub} →
                  </div>
                </button>
              ))}
            </div>

            <section className="surface mb-4 p-5">
              <div className="mono caps mb-2 text-[11px] tracking-[0.14em]">
                자주 묻는 질문
              </div>
              {FAQS.map((faq, index) => (
                <details
                  className="border-b border-line-3 py-3 last:border-b-0"
                  key={faq}
                >
                  <summary className="flex cursor-pointer list-none items-center gap-3 text-[13px] font-medium">
                    <span className="mono w-6 text-[11px] text-ink-3">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1">{faq}</span>
                    <span className="text-ink-3">+</span>
                  </summary>
                  <p className="mt-2 pl-9 text-xs leading-6 text-ink-2">
                    GNS는 즉흥 매칭, 개인정보 최소 공개, 방 단위 안전 제어를
                    우선으로 설계되어 있어요.
                  </p>
                </details>
              ))}
            </section>

            <EmptyPanel
              cta="운영정책 보기"
              icon="◇"
              subtitle="문제가 있는 사용자나 메시지를 신고하면 운영팀이 검토합니다."
              title="도움말을 더 준비 중이에요"
            />
          </div>
        ) : null}
      </main>
    </div>
  );
}
