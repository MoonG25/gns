import { fireEvent, render, screen } from '@testing-library/react';

import { Toggle } from './Toggle';

describe('Toggle', () => {
  test('renders with a visible label and switch role', () => {
    render(<Toggle label="Push notifications" />);

    expect(
      screen.getByRole('switch', { name: 'Push notifications' }),
    ).toBeVisible();
  });

  test('calls onCheckedChange when toggled', () => {
    const handleChange = vi.fn();

    render(
      <Toggle label="Push notifications" onCheckedChange={handleChange} />,
    );

    fireEvent.click(screen.getByRole('switch', { name: 'Push notifications' }));

    expect(handleChange).toHaveBeenCalledWith(true);
  });

  test('icon-only toggle requires aria-label and reflects checked state', () => {
    render(<Toggle aria-label="Mute room" checked />);

    expect(screen.getByRole('switch', { name: 'Mute room' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
  });
});
