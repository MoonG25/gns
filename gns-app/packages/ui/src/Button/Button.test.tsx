import { fireEvent, render, screen } from '@testing-library/react';

import { Button } from './Button';

describe('Button', () => {
  test('primary variant button invokes click handler', () => {
    const handleClick = vi.fn();

    render(
      <Button variant="primary" onClick={handleClick}>
        Create room
      </Button>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Create room' }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('loading state disables interaction and marks the button busy', () => {
    const handleClick = vi.fn();

    render(
      <Button loading onClick={handleClick}>
        Join
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Join' });

    fireEvent.click(button);

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(handleClick).not.toHaveBeenCalled();
  });

  test('icon-only button exposes the provided aria-label', () => {
    render(
      <Button
        aria-label="Open notifications"
        icon={<span>!</span>}
        iconOnly
        variant="ghost"
      />,
    );

    expect(
      screen.getByRole('button', { name: 'Open notifications' }),
    ).toBeVisible();
  });

  test('submit buttons fill the available width by default', () => {
    render(<Button type="submit">Continue</Button>);

    expect(
      screen.getByRole('button', { name: 'Continue' }).className,
    ).toContain('w-full');
  });
});
