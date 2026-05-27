import type {
  AppSession,
  AuthProvider,
  CreateDemoSessionInput,
  SessionUser,
} from '@gns/types';

export const SESSION_COOKIE_NAME = 'gns_session';
export const SESSION_PROFILE_COOKIE_NAME = 'gns_profile';
export const SESSION_COOKIE_VALUE = 'active';
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24;

const DEFAULT_USER_BY_PROVIDER: Record<
  AuthProvider,
  Omit<SessionUser, 'favoriteGames' | 'notificationsEnabled'>
> = {
  discord: {
    id: 'user-discord-novahost',
    nickname: 'NovaHost',
    presence: 'on',
    provider: 'discord',
    role: 'host',
  },
  google: {
    id: 'user-google-queuekeeper',
    nickname: 'QueueKeeper',
    presence: 'busy',
    provider: 'google',
    role: 'member',
  },
  steam: {
    id: 'user-steam-patchscout',
    nickname: 'PatchScout',
    presence: 'away',
    provider: 'steam',
    role: 'member',
  },
};

const DEFAULT_GAMES_BY_PROVIDER: Record<AuthProvider, string[]> = {
  discord: ['Valorant', 'TFT'],
  google: ['LoL', 'Valorant'],
  steam: ['Apex', 'Overwatch'],
};

export function buildDemoSessionUser(
  input: CreateDemoSessionInput,
): SessionUser {
  const baseProfile = DEFAULT_USER_BY_PROVIDER[input.provider];
  const nickname = input.nickname?.trim() || baseProfile.nickname;
  const favoriteGames =
    input.favoriteGames && input.favoriteGames.length > 0
      ? input.favoriteGames
      : DEFAULT_GAMES_BY_PROVIDER[input.provider];

  return {
    ...baseProfile,
    favoriteGames,
    nickname,
    notificationsEnabled: input.notificationsEnabled ?? true,
  };
}

export function buildSessionFromUser(user: SessionUser): AppSession {
  return {
    notificationCount: user.notificationsEnabled ? 3 : 1,
    status: 'authenticated',
    user,
  };
}

export function serializeSessionUser(user: SessionUser): string {
  return encodeURIComponent(JSON.stringify(user));
}

export function parseSessionUser(
  serializedUser: string | undefined,
): SessionUser | null {
  if (!serializedUser) {
    return null;
  }

  try {
    const parsedValue = JSON.parse(
      decodeURIComponent(serializedUser),
    ) as Partial<SessionUser>;

    if (
      typeof parsedValue.id !== 'string' ||
      typeof parsedValue.nickname !== 'string' ||
      typeof parsedValue.provider !== 'string' ||
      typeof parsedValue.role !== 'string' ||
      typeof parsedValue.presence !== 'string' ||
      typeof parsedValue.notificationsEnabled !== 'boolean' ||
      !Array.isArray(parsedValue.favoriteGames)
    ) {
      return null;
    }

    return {
      favoriteGames: parsedValue.favoriteGames.filter(
        (game): game is string => typeof game === 'string',
      ),
      id: parsedValue.id,
      nickname: parsedValue.nickname,
      notificationsEnabled: parsedValue.notificationsEnabled,
      presence: parsedValue.presence,
      provider: parsedValue.provider,
      role: parsedValue.role,
    };
  } catch {
    return null;
  }
}
