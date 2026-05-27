import { SegmentedControl } from './SegmentedControl';

const meta = {
  title: 'UI/SegmentedControl',
  component: SegmentedControl,
  args: {
    onChange: () => {},
    options: [
      { id: 'all', label: 'All', count: 12 },
      { id: 'mine', label: 'Mine', count: 4 },
      { id: 'saved', label: 'Saved', count: 2 },
    ],
    value: 'all',
  },
};

export default meta;

export const Default = {};

export const Compact = {
  args: {
    fullWidth: false,
  },
};
