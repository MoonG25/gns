import { fireEvent, render, screen } from '@testing-library/react';

import { Tabs } from './Tabs';

const items = [
  { id: 'profile', label: 'Profile' },
  { id: 'activity', label: 'Activity', count: 2 },
  { id: 'reports', label: 'Reports' },
];

describe('Tabs', () => {
  test('renders tabs with the active item selected', () => {
    render(<Tabs active="profile" onChange={() => undefined} tabs={items} />);

    expect(screen.getByRole('tab', { name: 'Profile' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  test('calls onChange when a tab is clicked', () => {
    const handleChange = vi.fn();

    render(<Tabs active="profile" onChange={handleChange} tabs={items} />);

    fireEvent.click(screen.getByRole('tab', { name: 'Activity 2' }));

    expect(handleChange).toHaveBeenCalledWith('activity');
  });

  test('supports keyboard navigation with arrow keys', () => {
    const handleChange = vi.fn();

    render(<Tabs active="profile" onChange={handleChange} tabs={items} />);

    fireEvent.keyDown(screen.getByRole('tab', { name: 'Profile' }), {
      key: 'ArrowRight',
    });

    expect(handleChange).toHaveBeenCalledWith('activity');
  });
});
