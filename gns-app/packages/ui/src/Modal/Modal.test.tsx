import { fireEvent, render, screen } from '@testing-library/react';

import { Modal } from './Modal';

function setViewportWidth(width: number): void {
  Object.defineProperty(window, 'innerWidth', {
    configurable: true,
    value: width,
    writable: true,
  });
  window.dispatchEvent(new Event('resize'));
}

describe('Modal', () => {
  test('renders a dialog by default on desktop', () => {
    setViewportWidth(1280);

    render(
      <Modal onClose={() => {}} open title="Join room">
        준비된 안내 문구
      </Modal>,
    );

    expect(screen.getByRole('dialog', { name: 'Join room' })).toBeVisible();
    expect(screen.getByText('Modal')).toBeVisible();
  });

  test('switches to a sheet on mobile when variant is auto', () => {
    setViewportWidth(390);

    render(
      <Modal onClose={() => {}} open title="Join room">
        준비된 안내 문구
      </Modal>,
    );

    expect(screen.getByRole('dialog', { name: 'Join room' })).toBeVisible();
    expect(screen.getByText('Sheet')).toBeVisible();
  });

  test('closes on escape when dismissible', () => {
    const onClose = vi.fn();

    render(
      <Modal onClose={onClose} open title="Join room">
        준비된 안내 문구
      </Modal>,
    );

    fireEvent.keyDown(window, { key: 'Escape' });

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
