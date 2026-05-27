import { Avatar } from './Avatar';

const meta = {
  title: 'UI/Avatar',
  component: Avatar,
  args: {
    nickname: 'leo',
    size: 40,
    userId: 'user-1',
  },
};

export default meta;

export const Fallback = {};

export const HostOnline = {
  args: {
    nickname: 'host',
    presence: 'on',
    role: 'host',
  },
};

export const Image = {
  args: {
    avatarUrl: 'https://example.com/avatar.png',
    nickname: 'nova',
  },
};
