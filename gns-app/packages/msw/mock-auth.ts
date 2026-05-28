import type {
  AppExperience,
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

export function buildExperienceFromSession(session: AppSession): AppExperience {
  const favoriteGames = session.user.favoriteGames;
  const primaryGame = favoriteGames[0] ?? 'Valorant';
  const secondaryGame = favoriteGames[1] ?? 'LoL';

  return {
    friends: {
      groups: [
        {
          label: 'Ready now',
          people: [
            {
              game: primaryGame,
              nickname: 'LunaSupport',
              presence: 'on',
            },
            {
              game: secondaryGame,
              nickname: 'DraftFox',
              presence: 'on',
            },
          ],
          summary: `Best matches for ${favoriteGames.join(' / ')}`,
        },
        {
          label: 'Follow up later',
          people: [
            {
              game: 'LoL',
              nickname: 'QueueMint',
              presence: 'off',
            },
            {
              game: 'Apex',
              nickname: 'PatchScout',
              presence: 'off',
            },
          ],
          summary: `${session.user.nickname} can nudge these players after the current session.`,
        },
      ],
      heading: `${session.user.nickname}'s squad radar`,
      intro:
        'Friends now reflect the active session persona. The next API batch can replace these cards with live relationship edges and invite status.',
    },
    lobby: {
      bannerDescription:
        'Mobile now has a 56px top bar with left and right drawers, while desktop gets the 72px top bar and profile / notification affordances. Redirect recovery and session hydration are both active in this batch.',
      bannerTitle: `${session.notificationCount} session updates are waiting`,
      ctaLabel: session.user.role === 'host' ? 'Host room' : 'Join with code',
      filters: [
        {
          id: 'ranked',
          label: 'Ranked',
          selected: true,
        },
        {
          id: 'voice',
          label: 'Voice chat',
          selected: session.user.notificationsEnabled,
        },
        {
          id: 'newbie',
          label: 'Newbie friendly',
          selected: false,
        },
      ],
      heading: `Welcome back, ${session.user.nickname}`,
      intro: `Your ${session.user.provider} session is live. Favorite games, notification preference, and role now feed directly into the lobby shell so the next batch can swap mock data for the real API without changing the layout contract.`,
      rooms: [
        {
          game: primaryGame,
          host: session.user.nickname,
          id: 'room-hosting',
          isHostedByUser: true,
          members: session.user.role === 'host' ? '4 / 5' : '2 / 5',
          title: `${session.user.nickname}'s next ${primaryGame} push`,
        },
        {
          game: secondaryGame,
          host: 'LunaSupport',
          id: 'room-2',
          isHostedByUser: false,
          members: '2 / 5',
          title: 'Chill normals with voice',
        },
        {
          game: 'Apex',
          host: 'PixelTank',
          id: 'room-3',
          isHostedByUser: false,
          members: '1 / 3',
          title: 'Looking for one more carry',
        },
      ],
      tabs: [
        {
          count: 12 + favoriteGames.length,
          id: 'discover',
          label: 'Discover',
        },
        {
          count: favoriteGames.length + 2,
          id: 'saved',
          label: 'Saved',
        },
        {
          count: session.user.role === 'host' ? 3 : 1,
          id: 'hosting',
          label: 'Hosting',
        },
      ],
    },
    profile: {
      favoriteGamesHeading: 'Favorite games',
      heading: session.user.nickname,
      notificationDescription: 'Session-backed preference preview',
      notificationHeading: 'Room invites and reminder notifications',
    },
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
