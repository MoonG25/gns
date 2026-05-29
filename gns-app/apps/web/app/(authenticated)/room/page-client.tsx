'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';

import type { AppSession } from '@gns/types';
import { ActionSheet, Avatar, Sheet } from '@gns/ui';

type RoomPageClientProps = {
  session: AppSession;
};

type RoomMember = {
  host?: boolean;
  name: string;
  steamPublic?: boolean;
};

type ChatMessage =
  | {
      system: true;
      text: string;
    }
  | {
      from: string;
      host?: boolean;
      mine?: boolean;
      text: string;
      time: string;
    };

type ProfileAction = 'block' | 'report' | null;

type MessageActionTarget = Extract<ChatMessage, { from: string }>;

const MEMBERS: RoomMember[] = [
  { host: true, name: '레오', steamPublic: true },
  { name: '히든', steamPublic: false },
  { name: '미아', steamPublic: true },
  { name: '주니', steamPublic: false },
];

const STEAM_ROWS = [
  { host: true, name: '레오 (HOST)', status: '↗ STEAM' },
  { name: '히든', status: '↗ STEAM' },
  { name: '미아', status: '↗ STEAM' },
  { muted: true, name: '주니', status: '🔒 비공개' },
];

const REPORT_REASONS = [
  '욕설/비매너',
  '도배/광고',
  '사기 시도',
  '부적절 닉네임',
  '미성년자 대상 위험',
  '기타',
];

function GameCover({ size = 48 }: { size?: number }) {
  return (
    <div
      className="relative grid shrink-0 place-items-center overflow-hidden bg-[linear-gradient(135deg,hsl(350,45%,35%),hsl(350,25%,18%))] text-white"
      style={{ height: size, width: size }}
    >
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.3)_0_1px,transparent_1px_6px)] opacity-[0.18]" />
      <span className="mono relative text-[10px] font-bold tracking-[0.18em]">
        VAL
      </span>
      <span className="absolute right-1 top-1 size-3 border-r border-t border-white/70" />
    </div>
  );
}

function StatusTag({ children }: { children: string }) {
  return (
    <span className="mono inline-flex items-center gap-1 bg-[color-mix(in_srgb,var(--success)_12%,transparent)] px-2 py-1 text-[10px] font-semibold tracking-[0.08em] text-success">
      <span className="pulse size-1.5" />
      {children}
    </span>
  );
}

function fmtTime(minutes: number): string {
  const safeMinutes = Math.max(0, minutes);
  const wholeMinutes = Math.floor(safeMinutes);
  const seconds = Math.floor((safeMinutes % 1) * 60);

  return `${String(wholeMinutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function fmtLife(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = Math.floor(minutes % 60);

  return `${String(hours).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m`;
}

function useIsMobileRoomViewport(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function updateViewport(): void {
      setIsMobile(window.innerWidth < 768);
    }

    updateViewport();
    window.addEventListener('resize', updateViewport);

    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  return isMobile;
}

function RoomHud({
  lifeLeft,
  onCloseRoom,
  onLeaveRoom,
  recruitLeft,
}: {
  lifeLeft: number;
  onCloseRoom: () => void;
  onLeaveRoom: () => void;
  recruitLeft: number;
}) {
  const recruitPct = Math.min(1, Math.max(0, recruitLeft / 60));
  const lifePct = Math.min(1, Math.max(0, lifeLeft / (24 * 60)));

  return (
    <section className="surface flex flex-col gap-4 p-4 lg:flex-row lg:items-center">
      <button
        className="gns-btn ghost w-fit"
        onClick={onLeaveRoom}
        type="button"
      >
        ← 나가기
      </button>

      <div className="hidden h-7 w-px bg-line-2 lg:block" />

      <div className="flex min-w-0 items-center gap-3">
        <GameCover />
        <div className="min-w-0">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <StatusTag>모집 중</StatusTag>
            <span className="mono text-[10px] text-ink-3">VALORANT</span>
          </div>
          <h1 className="truncate text-[15px] font-semibold">
            발로 듀오 구해요 플5 이상
          </h1>
        </div>
      </div>

      <div className="grid w-full min-w-0 flex-1 border border-line bg-paper md:ml-auto md:max-w-[480px] md:grid-cols-[1fr_1px_1fr] lg:min-w-[300px]">
        <div className="flex items-center gap-3 p-3">
          <svg height="36" viewBox="0 0 36 36" width="36">
            <circle
              cx="18"
              cy="18"
              fill="none"
              r="15"
              stroke="var(--paper-2)"
              strokeWidth="2.5"
            />
            <circle
              cx="18"
              cy="18"
              fill="none"
              r="15"
              stroke="var(--accent)"
              strokeDasharray={`${2 * Math.PI * 15 * recruitPct} ${2 * Math.PI * 15}`}
              strokeLinecap="round"
              strokeWidth="2.5"
              transform="rotate(-90 18 18)"
            />
            <text
              className="mono"
              dominantBaseline="middle"
              fill="var(--ink)"
              fontSize="10"
              fontWeight="700"
              textAnchor="middle"
              x="18"
              y="19"
            >
              {Math.floor(recruitLeft)}
            </text>
          </svg>
          <div>
            <div className="mono caps text-[9px] tracking-[0.16em] text-ink-3">
              모집 마감까지
            </div>
            <div className="mono tnum text-[22px] font-bold leading-none">
              {fmtTime(recruitLeft)}
            </div>
          </div>
        </div>

        <div className="hidden bg-line-2 md:block" />

        <div className="bg-paper-2/60 p-3">
          <div className="mono caps text-[9px] tracking-[0.16em] text-ink-3">
            방 폐쇄까지
          </div>
          <div className="mono tnum mt-1 text-base font-semibold text-ink-2">
            {fmtLife(lifeLeft)}
          </div>
          <div className="mt-2 h-1 bg-paper">
            <div
              className="h-full bg-ink-3"
              style={{ width: `${lifePct * 100}%` }}
            />
          </div>
        </div>
      </div>

      <button
        className="gns-btn border-danger text-danger"
        onClick={onCloseRoom}
        type="button"
      >
        방 종료
      </button>
    </section>
  );
}

function MemberRow({
  member,
  me,
  onProfile,
}: {
  me?: boolean;
  member: RoomMember;
  onProfile?: (member: RoomMember) => void;
}) {
  return (
    <div className="flex items-center gap-2.5 border-b border-line-3 px-1 py-2 last:border-b-0">
      <div className="relative">
        <Avatar
          nickname={member.name}
          presence="on"
          role={member.host ? 'host' : null}
          size={32}
          userId={member.name}
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 text-[13px] font-semibold">
          {member.name}
          {me ? (
            <span className="mono text-[9px] tracking-[0.1em] text-accent">
              (YOU)
            </span>
          ) : null}
        </div>
        <div className="mono mt-0.5 flex items-center gap-1.5 text-[10px] text-ink-3">
          {member.host ? 'HOST' : 'MEMBER'}
          {member.steamPublic ? (
            <span className="text-ink-2">· STEAM ↗</span>
          ) : null}
        </div>
      </div>
      {!me ? (
        <button
          aria-label={`멤버 작업 ${member.name}`}
          className="gns-btn ghost px-2 py-1 text-[10px]"
          onClick={() => onProfile?.(member)}
          type="button"
        >
          ⋯
        </button>
      ) : null}
    </div>
  );
}

function ChatBubble({
  message,
  onAction,
}: {
  message: ChatMessage;
  onAction?: (message: MessageActionTarget) => void;
}) {
  if ('system' in message) {
    return (
      <div className="mono self-center bg-paper-2 px-3 py-1 text-[10px] uppercase tracking-[0.06em] text-ink-3">
        {'//'} {message.text}
      </div>
    );
  }

  if (message.mine) {
    return (
      <div className="flex max-w-[84%] flex-col items-end gap-1 self-end md:max-w-[72%]">
        <div className="flex items-start gap-1.5">
          {onAction ? (
            <button
              aria-label={`메시지 작업 ${message.text}`}
              className="grid min-h-9 min-w-9 place-items-center border border-line-2 bg-paper-hi text-ink-3"
              onClick={() => onAction(message)}
              type="button"
            >
              ⋯
            </button>
          ) : null}
          <div
            className="bg-accent px-3 py-2 text-[13px] leading-5 text-accent-on"
            style={{
              clipPath:
                'polygon(0 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%)',
            }}
          >
            {message.text}
          </div>
        </div>
        <span className="mono text-[9px] text-ink-3">{message.time}</span>
      </div>
    );
  }

  return (
    <div className="flex max-w-[90%] gap-2 self-start md:max-w-[72%]">
      <Avatar
        nickname={message.from}
        role={message.host ? 'host' : null}
        size={28}
        userId={message.from}
      />
      <div>
        <div className="mb-1 flex items-baseline gap-1.5">
          <span className="text-[11px] font-semibold">{message.from}</span>
          {message.host ? (
            <span className="mono text-[8px] tracking-[0.1em] text-ink-3">
              HOST
            </span>
          ) : null}
          <span className="mono text-[9px] text-ink-3">{message.time}</span>
        </div>
        <div
          className="border border-line-2 bg-paper-hi px-3 py-2 text-[13px] leading-5"
          style={{
            clipPath:
              'polygon(0 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%)',
          }}
        >
          {message.text}
        </div>
      </div>
      {onAction ? (
        <button
          aria-label={`메시지 작업 ${message.text}`}
          className="grid min-h-9 min-w-9 place-items-center self-start border border-line-2 bg-paper-hi text-ink-3"
          onClick={() => onAction(message)}
          type="button"
        >
          ⋯
        </button>
      ) : null}
    </div>
  );
}

function Stat2({
  color = 'var(--ink)',
  label,
  value,
}: {
  color?: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="mono caps text-[9px] tracking-[0.1em] text-ink-3">
        {label}
      </span>
      <span className="mono tnum text-[13px] font-semibold" style={{ color }}>
        {value}
      </span>
    </div>
  );
}

function ModalShell({
  children,
  onClose,
  width = '440px',
}: {
  children: ReactNode;
  onClose: () => void;
  width?: string;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] grid items-start justify-items-center overflow-y-auto bg-overlay p-4 py-5 backdrop-blur-md sm:place-items-center sm:p-5"
      onClick={onClose}
      role="presentation"
    >
      <section
        className="surface notch max-h-[90vh] max-w-full overflow-auto bg-paper shadow-panel"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        style={{ width }}
      >
        {children}
      </section>
    </div>
  );
}

function ConfirmDialog({
  body,
  danger = false,
  footnote,
  onCancel,
  onConfirm,
  primary,
  secondary = '취소',
  sub,
  title,
}: {
  body: ReactNode;
  danger?: boolean;
  footnote?: string;
  onCancel: () => void;
  onConfirm: () => void;
  primary: string;
  secondary?: string;
  sub: string;
  title: string;
}) {
  return (
    <ModalShell onClose={onCancel}>
      <div className="border-b border-line-2 px-6 pb-4 pt-5">
        <div
          className={[
            'mono caps text-[10px] tracking-[0.16em]',
            danger ? 'text-danger' : 'text-ink-3',
          ].join(' ')}
        >
          {danger ? '⚠ CONFIRM' : '• CONFIRM'}
        </div>
        <h2 className="display mt-1 text-xl font-bold tracking-[-0.01em]">
          {title}
        </h2>
        <p className="mt-1 text-xs text-ink-2">{sub}</p>
      </div>
      <div className="px-6 py-5">{body}</div>
      <div className="flex flex-col gap-3 border-t border-line-2 px-6 py-4 sm:flex-row sm:items-center">
        {footnote ? (
          <p className="mono text-[10px] tracking-[0.04em] text-ink-3">
            {footnote}
          </p>
        ) : null}
        <div className="flex gap-2 sm:ml-auto">
          <button className="gns-btn ghost" onClick={onCancel} type="button">
            {secondary}
          </button>
          <button
            className={
              danger ? 'gns-btn border-danger text-danger' : 'gns-btn primary'
            }
            onClick={onConfirm}
            type="button"
          >
            {primary}
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

function RoomSummaryCard() {
  return (
    <div className="surface-hi flex items-center gap-3 p-3">
      <GameCover size={40} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-semibold">
          발로 듀오 구해요 플5 이상
        </div>
        <div className="mono mt-1 text-[10px] text-ink-3">
          VALORANT · 5/5 · 채팅 로그 삭제 예정
        </div>
      </div>
    </div>
  );
}

function UserProfileModal({
  blocked,
  friendAdded,
  member,
  onAddFriend,
  onBlock,
  onClose,
  onReport,
}: {
  blocked: boolean;
  friendAdded: boolean;
  member: RoomMember;
  onAddFriend: () => void;
  onBlock: () => void;
  onClose: () => void;
  onReport: () => void;
}) {
  return (
    <ModalShell onClose={onClose} width="460px">
      <div className="flex items-start gap-3 border-b border-line-2 px-6 pb-4 pt-5">
        <div className="flex-1">
          <div className="mono caps text-[10px] tracking-[0.16em] text-ink-3">
            USER
          </div>
          <h2 className="display mt-1 text-[22px] font-bold tracking-[-0.01em]">
            {member.name}
          </h2>
          <p className="mt-1 text-xs text-ink-2">발로 플래티넘 / 듀오 환영</p>
        </div>
        <button className="gns-btn icon ghost" onClick={onClose} type="button">
          ×
        </button>
      </div>

      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-center gap-4">
          <Avatar
            nickname={member.name}
            presence="on"
            role={member.host ? 'host' : null}
            size={72}
            userId={member.name}
          />
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap gap-1.5">
              <span className="mono bg-[color-mix(in_srgb,var(--success)_12%,transparent)] px-2 py-1 text-[10px] font-semibold tracking-[0.08em] text-success">
                ● 같은 방
              </span>
              <span className="mono bg-paper-2 px-2 py-1 text-[10px] tracking-[0.08em] text-ink-3">
                {member.host ? 'HOST' : 'MEMBER'}
              </span>
              {blocked ? (
                <span className="mono bg-[color-mix(in_srgb,var(--danger)_12%,transparent)] px-2 py-1 text-[10px] tracking-[0.08em] text-danger">
                  BLOCKED
                </span>
              ) : null}
            </div>
            <div className="mono flex flex-col gap-1 text-[11px] text-ink-3">
              <span>가입 2026-04-08 · via Discord</span>
              <span>14 ROOMS JOINED · 2 HOSTED</span>
            </div>
          </div>
        </div>

        <div className="surface-hi p-3.5">
          <div className="mono caps mb-1.5 text-[10px] tracking-[0.12em] text-ink-3">
            STEAM ID
          </div>
          <div className="flex items-center gap-2 text-xs text-ink-3">
            <span>
              {member.steamPublic ? '76561198xxxxxxxxx' : '🔒 비공개'}
            </span>
            <span className="text-[10px]">
              {member.steamPublic
                ? '같은 방 멤버에게 공개됨'
                : '유저가 프로필에서 가렸어요'}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-2 border-t border-line-2 p-4 sm:grid-cols-3">
        <button
          className={[
            'gns-btn justify-center',
            friendAdded ? 'primary' : 'ghost',
          ].join(' ')}
          onClick={onAddFriend}
          type="button"
        >
          {friendAdded ? '✓ 친구' : '친구 추가'}
        </button>
        <button
          className="gns-btn ghost justify-center"
          onClick={onReport}
          type="button"
        >
          🚩 신고
        </button>
        <button
          className="gns-btn border-danger text-danger"
          disabled={blocked}
          onClick={onBlock}
          type="button"
        >
          {blocked ? '차단됨' : '🚫 차단'}
        </button>
      </div>
    </ModalShell>
  );
}

function ReportFormModal({
  member,
  onCancel,
  onSubmit,
}: {
  member: RoomMember;
  onCancel: () => void;
  onSubmit: (blockAlso: boolean) => void;
}) {
  const [reason, setReason] = useState(REPORT_REASONS[1]);
  const [details, setDetails] = useState('');
  const [blockAlso, setBlockAlso] = useState(true);

  return (
    <ModalShell onClose={onCancel} width="520px">
      <div className="border-b border-line-2 px-6 pb-4 pt-5">
        <div className="mono caps text-[10px] tracking-[0.16em] text-danger">
          REPORT
        </div>
        <h2 className="display mt-1 text-xl font-bold tracking-[-0.01em]">
          유저 신고
        </h2>
        <p className="mt-1 text-xs text-ink-2">
          익명 처리됩니다. 평균 6시간 내 운영진 검토.
        </p>
      </div>

      <div className="flex flex-col gap-4 p-6">
        <div className="surface-hi flex items-center gap-3 p-3">
          <Avatar nickname={member.name} size={36} userId={member.name} />
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-semibold">{member.name}</div>
            <div className="mono mt-1 text-[10px] text-ink-3">
              방: 발로 듀오 구해요 · {member.host ? 'HOST' : 'MEMBER'}
            </div>
          </div>
        </div>

        <div>
          <div className="mono caps mb-2 text-[10px] tracking-[0.12em] text-ink-2">
            신고 사유 <span className="text-danger">*</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {REPORT_REASONS.map((item) => {
              const selected = reason === item;

              return (
                <button
                  className={[
                    'border px-3 py-2 text-left text-xs font-medium',
                    selected
                      ? 'border-ink bg-ink text-paper'
                      : 'border-line-2 bg-paper-hi text-ink',
                  ].join(' ')}
                  key={item}
                  onClick={() => setReason(item)}
                  type="button"
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mono caps mb-2 text-[10px] tracking-[0.12em] text-ink-2">
            상세 설명 <span className="text-[10px] text-ink-3">(선택)</span>
          </div>
          <textarea
            className="min-h-[92px] w-full resize-none border border-line-2 bg-paper-hi px-3 py-2 text-sm outline-none placeholder:text-ink-3 focus:border-ink"
            maxLength={500}
            onChange={(event) => setDetails(event.target.value)}
            placeholder="언제, 어떤 일이 있었는지 적어주세요. 채팅 로그가 자동 첨부됩니다."
            value={details}
          />
          <div className="mt-1 flex justify-between text-[10px] text-ink-3">
            <span>개인정보는 적지 마세요</span>
            <span className="mono">{details.length}/500</span>
          </div>
        </div>

        <label className="surface-hi flex cursor-pointer items-start gap-3 bg-[color-mix(in_srgb,var(--accent)_4%,var(--paper-hi))] p-3">
          <input
            checked={blockAlso}
            className="mt-0.5"
            onChange={(event) => setBlockAlso(event.target.checked)}
            type="checkbox"
          />
          <span className="text-xs leading-5 text-ink-2">
            신고와 동시에 <b className="text-ink">차단</b>합니다 · 권장
          </span>
        </label>
      </div>

      <div className="flex flex-col-reverse justify-end gap-2 border-t border-line-2 px-6 py-4 sm:flex-row">
        <button className="gns-btn ghost" onClick={onCancel} type="button">
          취소
        </button>
        <button
          className="gns-btn border-danger text-danger"
          onClick={() => onSubmit(blockAlso)}
          type="button"
        >
          신고 접수
        </button>
      </div>
    </ModalShell>
  );
}

function ToastNotice({
  message,
  tone = 'success',
}: {
  message: string;
  tone?: 'danger' | 'success';
}) {
  return (
    <div
      className={[
        'mono fixed bottom-5 left-1/2 z-[120] w-[calc(100%-40px)] max-w-md -translate-x-1/2 border px-4 py-3 text-center text-[11px] font-semibold tracking-[0.08em] shadow-panel sm:w-auto',
        tone === 'danger'
          ? 'border-danger bg-[color-mix(in_srgb,var(--danger)_12%,var(--paper))] text-danger'
          : 'border-success bg-[color-mix(in_srgb,var(--success)_10%,var(--paper))] text-success',
      ].join(' ')}
    >
      {message}
    </div>
  );
}

export function RoomPageClient({ session }: RoomPageClientProps) {
  const router = useRouter();
  const isMobile = useIsMobileRoomViewport();
  const [recruitLeft, setRecruitLeft] = useState(47);
  const [lifeLeft, setLifeLeft] = useState(1385);
  const [input, setInput] = useState('');
  const [membersSheetOpen, setMembersSheetOpen] = useState(false);
  const [infoSheetOpen, setInfoSheetOpen] = useState(false);
  const [memberAction, setMemberAction] = useState<RoomMember | null>(null);
  const [messageAction, setMessageAction] =
    useState<MessageActionTarget | null>(null);
  const [confirmType, setConfirmType] = useState<'close' | 'leave' | null>(
    null,
  );
  const [profileMember, setProfileMember] = useState<RoomMember | null>(null);
  const [profileAction, setProfileAction] = useState<ProfileAction>(null);
  const [addedFriends, setAddedFriends] = useState<string[]>([]);
  const [blockedMembers, setBlockedMembers] = useState<string[]>([]);
  const [toast, setToast] = useState<{
    message: string;
    tone?: 'danger' | 'success';
  } | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { system: true, text: '히든 님이 입장했습니다' },
    {
      from: '레오',
      host: true,
      text: '안녕하세요! 발로 듀오 구해요. 라디언트 정도 됩니다.',
      time: '13:01',
    },
    {
      from: '히든',
      text: '저 플래티넘 2인데 괜찮나요?',
      time: '13:02',
    },
    {
      from: '레오',
      host: true,
      text: '넵 환영이에요. 디스코드 있으세요?',
      time: '13:02',
    },
    { system: true, text: '미아 님이 입장했습니다' },
    { from: '미아', text: '안녕하세요!', time: '13:04' },
    { from: '주니', text: '저도 들어왔어요. 곧 켤게요', time: '13:08' },
    {
      from: '나',
      mine: true,
      text: '저 2분만 기다려주세요 켜는 중이에요',
      time: '13:12',
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRecruitLeft((currentValue) => Math.max(0, currentValue - 1 / 60));
      setLifeLeft((currentValue) => Math.max(0, currentValue - 1 / 60));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      behavior: 'smooth',
      top: scrollRef.current.scrollHeight,
    });
  }, [messages.length]);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timer = window.setTimeout(() => setToast(null), 2600);

    return () => window.clearTimeout(timer);
  }, [toast]);

  function send(): void {
    const trimmedInput = input.trim();

    if (!trimmedInput) {
      return;
    }

    const now = new Date();
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        from: '나',
        mine: true,
        text: trimmedInput,
        time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
      },
    ]);
    setInput('');
  }

  function addFriend(member: RoomMember): void {
    setAddedFriends((currentFriends) =>
      currentFriends.includes(member.name)
        ? currentFriends
        : [...currentFriends, member.name],
    );
    setToast({ message: `${member.name} 님을 친구로 추가했어요` });
  }

  function blockMember(member: RoomMember): void {
    setBlockedMembers((currentMembers) =>
      currentMembers.includes(member.name)
        ? currentMembers
        : [...currentMembers, member.name],
    );
    setProfileAction(null);
    setProfileMember(null);
    setToast({ message: `${member.name} 님을 차단했어요`, tone: 'danger' });
  }

  function submitReport(member: RoomMember, blockAlso: boolean): void {
    if (blockAlso) {
      setBlockedMembers((currentMembers) =>
        currentMembers.includes(member.name)
          ? currentMembers
          : [...currentMembers, member.name],
      );
    }

    setProfileAction(null);
    setProfileMember(null);
    setToast({
      message: blockAlso
        ? `${member.name} 님 신고가 접수됐고 차단했어요`
        : `${member.name} 님 신고가 접수됐어요`,
      tone: blockAlso ? 'danger' : 'success',
    });
  }

  if (isMobile) {
    return (
      <div className="flex h-[calc(100dvh-60px)] min-h-[calc(100dvh-60px)] flex-col overflow-hidden bg-paper text-ink">
        <section className="border-b border-line-2 bg-paper px-3 pb-2 pt-[calc(0.75rem+env(safe-area-inset-top))]">
          <div className="flex items-center gap-2">
            <button
              aria-label="방 나가기"
              className="gns-btn icon ghost shrink-0"
              onClick={() => setConfirmType('leave')}
              type="button"
            >
              ←
            </button>
            <button
              className="min-w-0 flex-1 text-left"
              onClick={() => setInfoSheetOpen(true)}
              type="button"
            >
              <div className="mono caps text-[9px] tracking-[0.16em] text-ink-3">
                VALORANT · 모집 중
              </div>
              <h1 className="truncate text-[15px] font-semibold">
                발로 듀오 구해요 플5 이상
              </h1>
            </button>
            <button
              aria-label="멤버 목록 열기"
              className="gns-btn ghost min-h-10 shrink-0 px-2.5 text-[11px]"
              onClick={() => setMembersSheetOpen(true)}
              type="button"
            >
              5/5
            </button>
            <button
              aria-label="방 정보 열기"
              className="gns-btn icon ghost shrink-0"
              onClick={() => setInfoSheetOpen(true)}
              type="button"
            >
              ⋯
            </button>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-2">
            <div className="border border-line-2 bg-paper-hi px-2 py-1.5">
              <div className="mono caps text-[8px] tracking-[0.14em] text-ink-3">
                모집 마감
              </div>
              <div className="mono tnum text-[15px] font-bold">
                {fmtTime(recruitLeft)}
              </div>
            </div>
            <div className="border border-line-2 bg-paper-hi px-2 py-1.5">
              <div className="mono caps text-[8px] tracking-[0.14em] text-ink-3">
                방 폐쇄
              </div>
              <div className="mono tnum text-[15px] font-bold text-ink-2">
                {fmtLife(lifeLeft)}
              </div>
            </div>
          </div>
        </section>

        <section className="flex min-h-0 flex-1 flex-col">
          <div
            className="flex min-h-0 flex-1 flex-col gap-2 overflow-auto px-3 py-4"
            ref={scrollRef}
          >
            {messages.map((message, index) => (
              <ChatBubble
                key={`${index}-${message.text}`}
                message={message}
                onAction={(selectedMessage) =>
                  setMessageAction(selectedMessage)
                }
              />
            ))}
          </div>

          <div className="border-t border-line-2 bg-paper px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2">
            <div className="flex gap-2">
              <input
                className="min-h-11 flex-1 border border-line-2 bg-paper-hi px-3 text-base outline-none placeholder:text-ink-3 focus:border-ink"
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    send();
                  }
                }}
                placeholder="메시지를 입력하세요..."
                value={input}
              />
              <button
                className="gns-btn primary min-h-11"
                disabled={!input.trim()}
                onClick={send}
                type="button"
              >
                전송
              </button>
            </div>
            <div className="mono mt-1 flex justify-between text-[9px] tracking-[0.06em] text-ink-3">
              <span>최대 500자 · 초당 3건</span>
              <span>로그는 방 종료 시 삭제</span>
            </div>
          </div>
        </section>

        <Sheet
          onClose={() => setMembersSheetOpen(false)}
          open={membersSheetOpen}
          snapPoints={['82vh']}
          title="멤버 5/5"
        >
          <div className="flex flex-col gap-3">
            <div className="surface-hi p-3">
              <div className="mono caps mb-1.5 text-[9px] tracking-[0.16em] text-ink-3">
                방 설명
              </div>
              <p className="text-[12px] leading-5 text-ink-2">
                플래티넘 이상 환영. 디스코드 음성 필수. 모집 1시간, 방은 최대
                24시간 유지돼요.
              </p>
            </div>
            <div className="surface p-3">
              {MEMBERS.map((member) => (
                <MemberRow
                  key={member.name}
                  member={member}
                  onProfile={(selectedMember) => {
                    setMemberAction(selectedMember);
                  }}
                />
              ))}
              <MemberRow
                me
                member={{
                  name: session.user.nickname,
                  steamPublic: true,
                }}
              />
            </div>
          </div>
        </Sheet>

        <Sheet
          onClose={() => setInfoSheetOpen(false)}
          open={infoSheetOpen}
          snapPoints={['88vh']}
          title="방 정보"
        >
          <div className="grid gap-3">
            <section className="surface-hi flex items-center gap-3 p-3">
              <GameCover size={44} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-semibold">
                  발로 듀오 구해요 플5 이상
                </div>
                <div className="mono mt-1 text-[10px] text-ink-3">
                  VALORANT · 5/5 · HOST 레오
                </div>
              </div>
            </section>

            <section className="surface p-3.5">
              <div className="mono caps mb-2 text-[10px] tracking-[0.16em] text-ink-3">
                INVITE
              </div>
              <div className="bg-ink px-3 py-4 text-center text-paper">
                <div className="mono caps mb-1 text-[9px] tracking-[0.16em] opacity-50">
                  ENTRY CODE
                </div>
                <div className="mono tnum text-[28px] font-bold tracking-[0.2em]">
                  A3K7QM
                </div>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <button className="gns-btn ghost justify-center" type="button">
                  코드
                </button>
                <Link
                  className="gns-btn ghost justify-center"
                  href="/invite/A3K7QM"
                >
                  링크
                </Link>
              </div>
            </section>

            <section className="surface p-3.5">
              <div className="mono caps mb-2 text-[10px] tracking-[0.16em] text-ink-3">
                STEAM // 같이 시작
              </div>
              <div className="grid gap-1.5">
                {STEAM_ROWS.map((row) => (
                  <div
                    className={[
                      'flex min-h-10 items-center gap-2 border px-2 py-1.5',
                      row.muted
                        ? 'border-dashed border-ink-4 bg-paper-2 text-ink-3'
                        : 'border-line-2 bg-paper-hi',
                    ].join(' ')}
                    key={row.name}
                  >
                    <Avatar
                      nickname={row.name}
                      role={row.host ? 'host' : null}
                      size={22}
                      userId={row.name}
                    />
                    <span className="min-w-0 flex-1 truncate text-[11px]">
                      {row.name}
                    </span>
                    <span className="mono text-[9px] text-accent">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="surface p-3.5">
              <div className="mono caps mb-2 text-[10px] tracking-[0.16em] text-ink-3">
                방 수명 // TIMELINE
              </div>
              <div className="grid gap-1">
                <Stat2 label="모집 마감까지" value={fmtTime(recruitLeft)} />
                <Stat2
                  color="var(--ink-2)"
                  label="방 폐쇄까지"
                  value={fmtLife(lifeLeft)}
                />
              </div>
              <p className="mono mt-2 text-[9px] leading-4 tracking-[0.06em] text-ink-3">
                ※ 방장이 나가면 즉시 폐쇄됩니다
                <br />※ 모집 마감 후 기존 멤버 대화는 계속
              </p>
            </section>

            <div className="grid grid-cols-2 gap-2">
              <button
                className="gns-btn ghost justify-center"
                onClick={() => {
                  setInfoSheetOpen(false);
                  setConfirmType('leave');
                }}
                type="button"
              >
                나가기
              </button>
              <button
                className="gns-btn border-danger text-danger"
                onClick={() => {
                  setInfoSheetOpen(false);
                  setConfirmType('close');
                }}
                type="button"
              >
                방 종료
              </button>
            </div>
          </div>
        </Sheet>

        <ActionSheet
          actions={
            memberAction
              ? [
                  {
                    description:
                      '같은 방 멤버 프로필과 Steam 공개 상태를 봅니다.',
                    id: 'profile',
                    label: '프로필 보기',
                    onSelect: () => {
                      setMembersSheetOpen(false);
                      setProfileMember(memberAction);
                      setProfileAction(null);
                    },
                  },
                  {
                    description: addedFriends.includes(memberAction.name)
                      ? '이미 친구 목록에 추가된 멤버입니다.'
                      : '방이 끝난 뒤에도 다시 찾을 수 있게 저장합니다.',
                    disabled: addedFriends.includes(memberAction.name),
                    id: 'friend',
                    label: addedFriends.includes(memberAction.name)
                      ? '친구 추가됨'
                      : '친구 추가',
                    onSelect: () => addFriend(memberAction),
                  },
                  {
                    description: '채팅 로그와 함께 운영팀에 신고합니다.',
                    id: 'report',
                    label: '신고',
                    onSelect: () => {
                      setMembersSheetOpen(false);
                      setProfileMember(memberAction);
                      setProfileAction('report');
                    },
                    tone: 'danger',
                  },
                  {
                    description: blockedMembers.includes(memberAction.name)
                      ? '이미 차단한 멤버입니다.'
                      : '상대 방과 채팅을 앞으로 숨깁니다.',
                    disabled: blockedMembers.includes(memberAction.name),
                    id: 'block',
                    label: blockedMembers.includes(memberAction.name)
                      ? '차단됨'
                      : '차단',
                    onSelect: () => {
                      setMembersSheetOpen(false);
                      setProfileMember(memberAction);
                      setProfileAction('block');
                    },
                    tone: 'danger',
                  },
                  {
                    description: memberAction.host
                      ? '방장은 강퇴할 수 없습니다.'
                      : '데모에서는 알림만 표시합니다.',
                    disabled: memberAction.host,
                    id: 'kick',
                    label: '강퇴',
                    onSelect: () =>
                      setToast({
                        message: `${memberAction.name} 님 강퇴 액션을 확인했어요`,
                        tone: 'danger',
                      }),
                    tone: 'danger',
                  },
                ]
              : []
          }
          onClose={() => setMemberAction(null)}
          open={memberAction !== null}
          title={memberAction ? `${memberAction.name} 님 작업` : '멤버 작업'}
        />

        <ActionSheet
          actions={
            messageAction
              ? [
                  {
                    description: '메시지 내용을 클립보드에 복사합니다.',
                    id: 'copy',
                    label: '복사',
                    onSelect: () => {
                      void navigator.clipboard
                        ?.writeText(messageAction.text)
                        .catch(() => undefined);
                      setToast({ message: '메시지를 복사했어요' });
                    },
                  },
                  {
                    description: '내 화면에서만 이 메시지를 숨깁니다.',
                    id: 'hide',
                    label: '숨기기',
                    onSelect: () => {
                      setMessages((currentMessages) =>
                        currentMessages.filter(
                          (currentMessage) => currentMessage !== messageAction,
                        ),
                      );
                      setToast({ message: '메시지를 숨겼어요' });
                    },
                  },
                  {
                    description: '운영팀에 채팅 로그와 함께 전달합니다.',
                    id: 'report',
                    label: '신고',
                    onSelect: () => {
                      setToast({
                        message: '메시지 신고가 접수됐어요',
                        tone: 'danger',
                      });
                    },
                    tone: 'danger',
                  },
                ]
              : []
          }
          onClose={() => setMessageAction(null)}
          open={messageAction !== null}
          title="메시지 작업"
        />

        {confirmType === 'leave' ? (
          <ConfirmDialog
            body={<RoomSummaryCard />}
            footnote="채팅 로그는 유지됩니다"
            onCancel={() => setConfirmType(null)}
            onConfirm={() => router.push('/lobby')}
            primary="나가기"
            secondary="머무르기"
            sub="모집 중인 방을 떠나면 다시 들어올 때 자리가 차있을 수 있어요."
            title="방을 나가시겠어요?"
          />
        ) : null}

        {confirmType === 'close' ? (
          <ConfirmDialog
            body={
              <div className="flex flex-col gap-3">
                <RoomSummaryCard />
                <ul className="m-0 list-disc pl-5 text-xs leading-6 text-ink-2">
                  <li>현재 멤버 5명이 즉시 로비로 이동합니다</li>
                  <li>채팅 로그와 초대 코드는 즉시 삭제됩니다</li>
                  <li>
                    &quot;방 종료&quot; 사유가 멤버에게 알림으로 전송됩니다
                  </li>
                </ul>
              </div>
            }
            danger
            footnote="단축키: Cmd+Shift+X"
            onCancel={() => setConfirmType(null)}
            onConfirm={() => router.push('/room/recap')}
            primary="방 종료"
            sub="이 동작은 되돌릴 수 없습니다."
            title="방을 종료하시겠어요?"
          />
        ) : null}

        {profileMember ? (
          <UserProfileModal
            blocked={blockedMembers.includes(profileMember.name)}
            friendAdded={addedFriends.includes(profileMember.name)}
            member={profileMember}
            onAddFriend={() => addFriend(profileMember)}
            onBlock={() => setProfileAction('block')}
            onClose={() => setProfileMember(null)}
            onReport={() => setProfileAction('report')}
          />
        ) : null}

        {profileMember && profileAction === 'report' ? (
          <ReportFormModal
            member={profileMember}
            onCancel={() => setProfileAction(null)}
            onSubmit={(blockAlso) => submitReport(profileMember, blockAlso)}
          />
        ) : null}

        {profileMember && profileAction === 'block' ? (
          <ConfirmDialog
            body={
              <div className="flex flex-col gap-3">
                <div className="surface-hi flex items-center gap-3 p-3">
                  <Avatar
                    nickname={profileMember.name}
                    size={36}
                    userId={profileMember.name}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-semibold">
                      {profileMember.name}
                    </div>
                    <div className="mono mt-1 text-[10px] text-ink-3">
                      같은 방 멤버 · {profileMember.host ? 'HOST' : 'MEMBER'}
                    </div>
                  </div>
                </div>
                <ul className="m-0 list-disc pl-5 text-xs leading-6 text-ink-2">
                  <li>상대가 만든 방은 로비에서 숨겨집니다</li>
                  <li>상대는 내 방에 들어올 수 없습니다</li>
                  <li>상대방에게 차단 사실이 알려지지 않아요</li>
                </ul>
              </div>
            }
            danger
            onCancel={() => setProfileAction(null)}
            onConfirm={() => blockMember(profileMember)}
            primary="차단"
            sub="차단은 양방향으로 적용돼요."
            title={`${profileMember.name} 님을 차단하시겠어요?`}
          />
        ) : null}

        {toast ? (
          <ToastNotice message={toast.message} tone={toast.tone} />
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-60px)] flex-col gap-3 overflow-auto px-page py-4 text-ink xl:h-[calc(100vh-60px)] xl:overflow-hidden">
      <RoomHud
        lifeLeft={lifeLeft}
        onCloseRoom={() => setConfirmType('close')}
        onLeaveRoom={() => setConfirmType('leave')}
        recruitLeft={recruitLeft}
      />

      <div className="grid gap-3 xl:min-h-0 xl:flex-1 xl:grid-cols-[260px_minmax(0,1fr)_300px]">
        <aside className="surface flex flex-col p-3.5 xl:min-h-0">
          <div className="mono caps text-[10px] tracking-[0.16em] text-ink-3">
            CREW · 5/5
          </div>
          <div className="mt-2 max-h-[260px] overflow-auto xl:min-h-0 xl:max-h-none xl:flex-1">
            {MEMBERS.map((member) => (
              <MemberRow
                key={member.name}
                member={member}
                onProfile={(selectedMember) => {
                  setProfileMember(selectedMember);
                  setProfileAction(null);
                }}
              />
            ))}
            <MemberRow
              me
              member={{
                name: session.user.nickname,
                steamPublic: true,
              }}
            />
          </div>
          <div className="mt-2 border-t border-line-2 pt-3">
            <div className="mono caps mb-1.5 text-[9px] tracking-[0.16em] text-ink-3">
              방 설명
            </div>
            <p className="text-[11px] leading-5 text-ink-2">
              플래티넘 이상 환영. 디스코드 음성 필수. 모집 1시간, 방은 최대
              24시간 유지돼요.
            </p>
          </div>
        </aside>

        <section className="surface flex min-h-[520px] flex-col xl:min-h-0">
          <div
            className="flex min-h-[360px] flex-1 flex-col gap-2 overflow-auto p-4 xl:min-h-0"
            ref={scrollRef}
          >
            {messages.map((message, index) => (
              <ChatBubble key={`${index}-${message.text}`} message={message} />
            ))}
          </div>

          <div className="flex flex-col gap-2 border-t border-line-2 p-3 sm:flex-row">
            <input
              className="min-h-[42px] flex-1 border border-line-2 bg-paper-hi px-3 text-sm outline-none placeholder:text-ink-3 focus:border-ink"
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  send();
                }
              }}
              placeholder="메시지를 입력하세요... (Enter로 전송)"
              value={input}
            />
            <button
              className="gns-btn primary"
              disabled={!input.trim()}
              onClick={send}
              type="button"
            >
              전송
            </button>
          </div>

          <div className="mono flex flex-col gap-1 px-4 pb-3 text-[9px] tracking-[0.06em] text-ink-3 sm:flex-row sm:justify-between">
            <span>최대 500자 · 초당 3건</span>
            <span>※ 방 폐쇄 시 채팅 로그 삭제됨</span>
          </div>
        </section>

        <aside className="grid content-start gap-3 xl:min-h-0 xl:overflow-auto">
          <section className="surface p-3.5">
            <div className="mb-2 flex items-center justify-between">
              <div className="mono caps text-[10px] tracking-[0.16em] text-ink-3">
                INVITE
              </div>
            </div>
            <div
              className="bg-ink px-3 py-4 text-center text-paper"
              style={{
                clipPath:
                  'polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px))',
              }}
            >
              <div className="mono caps mb-1 text-[9px] tracking-[0.16em] opacity-50">
                ENTRY CODE
              </div>
              <div className="mono tnum text-[28px] font-bold tracking-[0.2em]">
                A3K7QM
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <button className="gns-btn ghost justify-center" type="button">
                코드
              </button>
              <Link
                className="gns-btn ghost justify-center"
                href="/invite/A3K7QM"
              >
                링크
              </Link>
            </div>
            <Link
              className="mono mt-2 block text-center text-[9px] tracking-[0.06em] text-ink-3 hover:text-ink"
              href="/invite/A3K7QM"
            >
              gns.gg/i/A3K7QM
            </Link>
          </section>

          <section className="surface p-3.5">
            <div className="mono caps mb-2 text-[10px] tracking-[0.16em] text-ink-3">
              STEAM // 같이 시작
            </div>
            <div className="grid gap-1.5">
              {STEAM_ROWS.map((row) => (
                <div
                  className={[
                    'flex items-center gap-2 border px-2 py-1.5',
                    row.muted
                      ? 'border-dashed border-ink-4 bg-paper-2 text-ink-3'
                      : 'border-line-2 bg-paper-hi',
                  ].join(' ')}
                  key={row.name}
                >
                  <Avatar
                    nickname={row.name}
                    role={row.host ? 'host' : null}
                    size={20}
                    userId={row.name}
                  />
                  <span className="min-w-0 flex-1 truncate text-[11px]">
                    {row.name}
                  </span>
                  <span className="mono text-[9px] text-accent">
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="surface p-3.5">
            <div className="mono caps mb-2 text-[10px] tracking-[0.16em] text-ink-3">
              방 수명 // TIMELINE
            </div>
            <div className="relative mb-2 h-8">
              <div className="absolute inset-x-0 top-3.5 h-0.5 bg-paper-2" />
              <div className="absolute left-0 top-3.5 h-0.5 w-[4.2%] bg-ink" />
              <div className="absolute left-[4.2%] top-0 bottom-0 w-0.5 bg-accent" />
              <div className="mono absolute left-[calc(4.2%+4px)] top-0 text-[8px] tracking-[0.08em] text-accent">
                모집 마감
              </div>
              <div className="absolute left-[4.2%] top-2.5 size-2 -translate-x-1 bg-ink" />
            </div>
            <div className="mono flex justify-between text-[10px] tracking-[0.06em] text-ink-3">
              <span>0h · 방 시작</span>
              <span>24h · 자동 폐쇄</span>
            </div>
            <hr className="my-2 border-0 border-t border-dashed border-line-2" />
            <div className="grid gap-1">
              <Stat2 label="모집 마감까지" value={fmtTime(recruitLeft)} />
              <Stat2
                color="var(--ink-2)"
                label="방 폐쇄까지"
                value={fmtLife(lifeLeft)}
              />
            </div>
            <p className="mono mt-2 text-[9px] leading-4 tracking-[0.06em] text-ink-3">
              ※ 방장이 나가면 즉시 폐쇄됩니다
              <br />※ 모집 마감 후 기존 멤버 대화는 계속
            </p>
          </section>
        </aside>
      </div>

      {confirmType === 'leave' ? (
        <ConfirmDialog
          body={<RoomSummaryCard />}
          footnote="채팅 로그는 유지됩니다"
          onCancel={() => setConfirmType(null)}
          onConfirm={() => router.push('/lobby')}
          primary="나가기"
          secondary="머무르기"
          sub="모집 중인 방을 떠나면 다시 들어올 때 자리가 차있을 수 있어요."
          title="방을 나가시겠어요?"
        />
      ) : null}

      {confirmType === 'close' ? (
        <ConfirmDialog
          body={
            <div className="flex flex-col gap-3">
              <RoomSummaryCard />
              <ul className="m-0 list-disc pl-5 text-xs leading-6 text-ink-2">
                <li>현재 멤버 5명이 즉시 로비로 이동합니다</li>
                <li>채팅 로그와 초대 코드는 즉시 삭제됩니다</li>
                <li>&quot;방 종료&quot; 사유가 멤버에게 알림으로 전송됩니다</li>
              </ul>
            </div>
          }
          danger
          footnote="단축키: Cmd+Shift+X"
          onCancel={() => setConfirmType(null)}
          onConfirm={() => router.push('/room/recap')}
          primary="방 종료"
          sub="이 동작은 되돌릴 수 없습니다."
          title="방을 종료하시겠어요?"
        />
      ) : null}

      {profileMember ? (
        <UserProfileModal
          blocked={blockedMembers.includes(profileMember.name)}
          friendAdded={addedFriends.includes(profileMember.name)}
          member={profileMember}
          onAddFriend={() => addFriend(profileMember)}
          onBlock={() => setProfileAction('block')}
          onClose={() => setProfileMember(null)}
          onReport={() => setProfileAction('report')}
        />
      ) : null}

      {profileMember && profileAction === 'report' ? (
        <ReportFormModal
          member={profileMember}
          onCancel={() => setProfileAction(null)}
          onSubmit={(blockAlso) => submitReport(profileMember, blockAlso)}
        />
      ) : null}

      {profileMember && profileAction === 'block' ? (
        <ConfirmDialog
          body={
            <div className="flex flex-col gap-3">
              <div className="surface-hi flex items-center gap-3 p-3">
                <Avatar
                  nickname={profileMember.name}
                  size={36}
                  userId={profileMember.name}
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold">
                    {profileMember.name}
                  </div>
                  <div className="mono mt-1 text-[10px] text-ink-3">
                    같은 방 멤버 · {profileMember.host ? 'HOST' : 'MEMBER'}
                  </div>
                </div>
              </div>
              <ul className="m-0 list-disc pl-5 text-xs leading-6 text-ink-2">
                <li>상대가 만든 방은 로비에서 숨겨집니다</li>
                <li>상대는 내 방에 들어올 수 없습니다</li>
                <li>상대방에게 차단 사실이 알려지지 않아요</li>
              </ul>
            </div>
          }
          danger
          onCancel={() => setProfileAction(null)}
          onConfirm={() => blockMember(profileMember)}
          primary="차단"
          sub="차단은 양방향으로 적용돼요."
          title={`${profileMember.name} 님을 차단하시겠어요?`}
        />
      ) : null}

      {toast ? <ToastNotice message={toast.message} tone={toast.tone} /> : null}
    </div>
  );
}
