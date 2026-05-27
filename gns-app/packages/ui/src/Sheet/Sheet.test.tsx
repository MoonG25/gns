import { fireEvent, render, screen } from '@testing-library/react';

import { Sheet } from './Sheet';

function setViewportWidth(width: number): void {
  Object.defineProperty(window, 'innerWidth', {
    configurable: true,
    value: width,
    writable: true,
  });
  window.dispatchEvent(new Event('resize'));
}

describe('Sheet', () => {
  test('renders a bottom sheet on mobile', () => {
    setViewportWidth(390);

    render(
      <Sheet onClose={() => {}} open title="Members">
        팀원 목록
      </Sheet>,
    );

    expect(screen.getByRole('dialog', { name: 'Members' })).toBeVisible();
    expect(screen.getByText('Sheet')).toBeVisible();
  });

  test('closes when the backdrop is pressed', () => {
    const onClose = vi.fn();
    setViewportWidth(390);

    render(
      <Sheet onClose={onClose} open title="Members">
        팀원 목록
      </Sheet>,
    );

    const backdrop = document.querySelector('button[aria-hidden="true"]');

    expect(backdrop).not.toBeNull();
    fireEvent.click(backdrop!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('falls back to a dialog layout on desktop', () => {
    setViewportWidth(1280);

    render(
      <Sheet onClose={() => {}} open title="Members">
        팀원 목록
      </Sheet>,
    );

    expect(screen.getByRole('dialog', { name: 'Members' })).toBeVisible();
    expect(screen.getByLabelText('Close sheet')).toBeVisible();
  });
});
