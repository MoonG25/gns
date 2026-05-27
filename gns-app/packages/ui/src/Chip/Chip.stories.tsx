import { Chip } from './Chip';

const meta = {
  title: 'UI/Chip',
  component: Chip,
  args: {
    children: 'PC',
    variant: 'default',
  },
};

export default meta;

export const Default = {};

export const Selected = {
  args: {
    selected: true,
  },
};

export const Removable = {
  args: {
    children: 'Ranked',
    onRemove: () => undefined,
    removableLabel: 'Remove ranked',
  },
};
