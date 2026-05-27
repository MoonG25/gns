import { Toggle } from './Toggle';

const meta = {
  title: 'UI/Toggle',
  component: Toggle,
  args: {
    label: 'Push notifications',
  },
};

export default meta;

export const Default = {};

export const Checked = {
  args: {
    checked: true,
  },
};

export const IconOnly = {
  args: {
    'aria-label': 'Mute room',
  },
};
