import { fireEvent, render, screen } from '@testing-library/react';

import { Drawer } from './Drawer';

describe('Drawer', () => {
  test('renders a left drawer by default', () => {
    render(
      <Drawer onClose={() => {}} open title="Navigation">
        메뉴 묶음
      </Drawer>,
    );

    expect(screen.getByRole('dialog', { name: 'Navigation' })).toBeVisible();
    expect(screen.getByText('Drawer')).toBeVisible();
  });

  test('supports custom width and right side placement', () => {
    render(
      <Drawer
        onClose={() => {}}
        open
        side="right"
        title="Notifications"
        width={320}
      >
        알림 묶음
      </Drawer>,
    );

    expect(screen.getByRole('dialog', { name: 'Notifications' })).toHaveStyle({
      width: '320px',
    });
  });

  test('closes on backdrop click', () => {
    const onClose = vi.fn();

    render(
      <Drawer onClose={onClose} open title="Navigation">
        메뉴 묶음
      </Drawer>,
    );

    const backdrop = document.querySelector('button[aria-hidden="true"]');

    expect(backdrop).not.toBeNull();
    fireEvent.click(backdrop!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
