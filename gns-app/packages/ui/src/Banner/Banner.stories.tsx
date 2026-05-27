import { Banner } from './Banner';

const meta = {
  title: 'UI/Banner',
  component: Banner,
  args: {
    children: 'Service is available and running normally.',
    id: 'lobby-notice',
    severity: 'info',
    title: 'Lobby notice',
  },
};

export default meta;

export const Info = {};

export const Warn = {
  args: {
    children: 'Maintenance starts in 10 minutes.',
    severity: 'warn',
    title: 'Maintenance',
  },
};

export const Critical = {
  args: {
    children: 'A moderation action requires review.',
    dismissible: true,
    severity: 'critical',
    title: 'Critical alert',
  },
};
