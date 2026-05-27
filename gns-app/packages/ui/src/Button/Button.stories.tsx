import { Button } from './Button';

const meta = {
  title: 'UI/Button',
  component: Button,
  args: {
    children: 'Create room',
    size: 'md',
    variant: 'default',
  },
};

export default meta;

export const Default = {};

export const Primary = {
  args: {
    children: 'Start now',
    variant: 'primary',
  },
};

export const Danger = {
  args: {
    children: 'Delete room',
    variant: 'danger',
  },
};

export const IconOnly = {
  args: {
    'aria-label': 'Open notifications',
    children: undefined,
    icon: '!',
    iconOnly: true,
    variant: 'ghost',
  },
};

export const Loading = {
  args: {
    children: 'Joining',
    loading: true,
    variant: 'primary',
  },
};
