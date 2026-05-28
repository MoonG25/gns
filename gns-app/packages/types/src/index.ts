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

export type CreateDemoSessionInput = {
  favoriteGames?: string[];
  nickname?: string;
  notificationsEnabled?: boolean;
  provider: AuthProvider;
  scenario?: Extract<DemoAuthScenario, 'existing' | 'new'>;
};
