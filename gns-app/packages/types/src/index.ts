export type AuthProvider = 'discord' | 'google' | 'steam';

export type DemoAuthScenario = 'existing' | 'failed' | 'new' | 'suspended';

export type DemoAuthOutcome = {
  callbackDescription: string;
  callbackLabel: string;
  createsSession: boolean;
  defaultProvider: AuthProvider;
  landingDescription: string;
  landingLabel: string;
  nextStep: 'consent' | 'failed' | 'session' | 'suspended';
  scenario: DemoAuthScenario;
  statusLabel: string;
};

export const DEMO_AUTH_OUTCOMES = {
  existing: {
    callbackDescription:
      'The provider already has a GNS profile, so the callback creates a session and sends the user back into the app.',
    callbackLabel: 'Returning user',
    createsSession: true,
    defaultProvider: 'google',
    landingDescription:
      '콜백 직후 세션 쿠키를 심고 바로 로비로 들어가는 기존 사용자 흐름입니다.',
    landingLabel: 'Google returning demo',
    nextStep: 'session',
    scenario: 'existing',
    statusLabel: 'Session ready',
  },
  failed: {
    callbackDescription:
      'The provider exchange failed before a GNS session could be created.',
    callbackLabel: 'Provider failure',
    createsSession: false,
    defaultProvider: 'discord',
    landingDescription:
      'provider 교환 실패 후 전용 실패 화면으로 떨어지는 예외 흐름입니다.',
    landingLabel: 'Failed sign-in demo',
    nextStep: 'failed',
    scenario: 'failed',
    statusLabel: 'Sign-in failed',
  },
  new: {
    callbackDescription:
      'The provider identity is valid but the user still needs consent and onboarding before entering GNS.',
    callbackLabel: 'New user',
    createsSession: false,
    defaultProvider: 'discord',
    landingDescription:
      '약관 동의와 온보딩을 거쳐 로비로 들어가는 신규 사용자 흐름입니다.',
    landingLabel: 'Discord signup demo',
    nextStep: 'consent',
    scenario: 'new',
    statusLabel: 'Needs onboarding',
  },
  suspended: {
    callbackDescription:
      'The provider identity maps to a suspended GNS account and must stop before session creation.',
    callbackLabel: 'Suspended account',
    createsSession: false,
    defaultProvider: 'steam',
    landingDescription: '정지된 계정 분기를 바로 확인하는 예외 시나리오입니다.',
    landingLabel: 'Suspended account demo',
    nextStep: 'suspended',
    scenario: 'suspended',
    statusLabel: 'Access paused',
  },
} as const satisfies Record<DemoAuthScenario, DemoAuthOutcome>;

export function resolveDemoAuthScenario(
  scenario: string | undefined,
): DemoAuthScenario {
  if (
    scenario === 'existing' ||
    scenario === 'failed' ||
    scenario === 'new' ||
    scenario === 'suspended'
  ) {
    return scenario;
  }

  return 'new';
}

export type SessionPresence = 'away' | 'busy' | 'on';

export type SessionRole = 'host' | 'member';

export type SessionUser = {
  favoriteGames: string[];
  id: string;
  nickname: string;
  notificationsEnabled: boolean;
  presence: SessionPresence;
  provider: AuthProvider;
  role: SessionRole;
};

export type AppSession = {
  notificationCount: number;
  status: 'authenticated';
  user: SessionUser;
};

export type LobbyTab = {
  count: number;
  id: 'discover' | 'hosting' | 'saved';
  label: string;
};

export type LobbyFilter = {
  id: 'newbie' | 'ranked' | 'voice';
  label: string;
  selected: boolean;
};

export type LobbyRoom = {
  game: string;
  host: string;
  id: string;
  isHostedByUser: boolean;
  members: string;
  title: string;
};

export type LobbyExperience = {
  bannerDescription: string;
  bannerTitle: string;
  ctaLabel: string;
  filters: LobbyFilter[];
  heading: string;
  intro: string;
  rooms: LobbyRoom[];
  tabs: LobbyTab[];
};

export type FriendMatch = {
  game: string;
  nickname: string;
  presence: 'off' | 'on';
};

export type FriendGroup = {
  label: string;
  people: FriendMatch[];
  summary: string;
};

export type FriendsExperience = {
  groups: FriendGroup[];
  heading: string;
  intro: string;
};

export type ProfileExperience = {
  favoriteGamesHeading: string;
  heading: string;
  notificationDescription: string;
  notificationHeading: string;
};

export type AppExperience = {
  friends: FriendsExperience;
  lobby: LobbyExperience;
  profile: ProfileExperience;
};

export type SessionResponse = {
  experience: AppExperience | null;
  session: AppSession | null;
};

export type ProviderExchangeInput = {
  provider: AuthProvider;
  redirectTo?: string;
  scenario: DemoAuthScenario;
};

export type ProviderExchangeResponse = {
  nextHref: string;
  outcome: DemoAuthOutcome;
  sessionResponse: SessionResponse;
};

export type CreateDemoSessionInput = {
  favoriteGames?: string[];
  nickname?: string;
  notificationsEnabled?: boolean;
  provider: AuthProvider;
  scenario?: Extract<DemoAuthScenario, 'existing' | 'new'>;
};
