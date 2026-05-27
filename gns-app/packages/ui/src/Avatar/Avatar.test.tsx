import { render, screen } from '@testing-library/react';

import { Avatar } from './Avatar';

describe('Avatar', () => {
  test('renders a fallback avatar with initials', () => {
    render(<Avatar nickname="leo" userId="user-1" />);

    expect(screen.getByRole('img', { name: 'leo 아바타' })).toBeVisible();
    expect(screen.getByText('LE')).toBeVisible();
  });

  test('renders host crown and online presence', () => {
    render(
      <Avatar nickname="host" presence="on" role="host" userId="user-2" />,
    );

    expect(screen.getByText('온라인')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'host 아바타' })).toBeVisible();
  });

  test('renders an image when avatarUrl is provided', () => {
    render(
      <Avatar
        avatarUrl="https://example.com/avatar.png"
        nickname="nova"
        userId="user-3"
      />,
    );

    const avatar = screen.getByRole('img', { name: 'nova 아바타' });
    const imageLayer = avatar.firstElementChild;

    expect(imageLayer).not.toBeNull();
    expect(imageLayer).toHaveStyle({
      backgroundImage: 'url("https://example.com/avatar.png")',
    });
  });
});
