import { cn } from '../lib/cn';

export type AvatarRole = 'host' | 'member' | null;
export type AvatarPresence = 'on' | 'off' | null;

export type AvatarProps = {
  avatarUrl?: string | null;
  nickname: string;
  presence?: AvatarPresence;
  role?: AvatarRole;
  size?: number;
  userId: string;
};

const DEFAULT_AVATAR_TONE = 'bg-paper-2 text-ink';

const AVATAR_COLORS = [
  'bg-accent text-accent-on',
  'bg-success text-paper',
  'bg-warn text-ink',
  DEFAULT_AVATAR_TONE,
] as const;

function getInitials(nickname: string): string {
  const trimmed = nickname.trim();
  if (!trimmed) {
    return '?';
  }

  return Array.from(trimmed).slice(0, 2).join('').toUpperCase();
}

function getAvatarTone(userId: string): string {
  const total = Array.from(userId).reduce(
    (sum, char) => sum + char.charCodeAt(0),
    0,
  );
  return AVATAR_COLORS[total % AVATAR_COLORS.length] ?? DEFAULT_AVATAR_TONE;
}

export function Avatar({
  avatarUrl,
  nickname,
  presence = null,
  role = null,
  size = 32,
  userId,
}: AvatarProps) {
  const label = `${nickname} 아바타`;
  const initials = getInitials(nickname);
  const tone = getAvatarTone(userId);

  return (
    <span
      aria-label={label}
      className="relative inline-flex shrink-0 items-center justify-center rounded-full border border-line shadow-card"
      role="img"
      style={{ height: size, width: size }}
    >
      {avatarUrl ? (
        <span
          aria-hidden="true"
          className="inline-block size-full rounded-full bg-cover bg-center"
          style={{ backgroundImage: `url("${avatarUrl}")` }}
        />
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex size-full items-center justify-center rounded-full font-mono text-[0.7em] uppercase',
            tone,
          )}
        >
          {initials}
        </span>
      )}
      {role === 'host' ? (
        <span aria-hidden="true" className="absolute -left-1 -top-1 text-xs">
          👑
        </span>
      ) : null}
      {presence ? (
        <>
          <span
            aria-hidden="true"
            className={cn(
              'absolute bottom-0 right-0 inline-block size-2 rounded-full border-2 border-paper',
              presence === 'on' ? 'bg-success' : 'bg-ink-4',
            )}
          />
          <span className="sr-only">
            {presence === 'on' ? '온라인' : '오프라인'}
          </span>
        </>
      ) : null}
    </span>
  );
}
