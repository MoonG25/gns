import { Tabs } from './Tabs';

const meta = {
  title: 'UI/Tabs',
  component: Tabs,
  args: {
    active: 'profile',
    onChange: () => undefined,
    tabs: [
      { id: 'profile', label: 'Profile' },
      { id: 'activity', label: 'Activity', count: 2 },
      { id: 'reports', label: 'Reports' },
    ],
  },
};

export default meta;

export const Default = {};
