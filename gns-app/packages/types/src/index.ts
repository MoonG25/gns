export type AuthProvider = 'discord' | 'google' | 'steam';

export type DemoAuthScenario = 'existing' | 'failed' | 'new' | 'suspended';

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

export type SessionResponse = {
  session: AppSession | null;
};

export type CreateDemoSessionInput = {
  favoriteGames?: string[];
  nickname?: string;
  notificationsEnabled?: boolean;
  provider: AuthProvider;
  scenario?: Extract<DemoAuthScenario, 'existing' | 'new'>;
};
