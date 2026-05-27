import { fireEvent, render, screen } from '@testing-library/react';

import { ActionSheet } from './ActionSheet';

const actions = [
  { id: 'copy', label: 'Copy' },
  { id: 'hide', label: 'Hide' },
  { id: 'report', label: 'Report', tone: 'danger' as const },
];

describe('ActionSheet', () => {
  test('renders a menu with menuitems', () => {
    render(
      <ActionSheet
        actions={actions}
        onClose={() => {}}
        open
        title="Message actions"
      />,
    );

    expect(screen.getByRole('menu')).toBeVisible();
    expect(screen.getAllByRole('menuitem')).toHaveLength(3);
  });

  test('moves focus with arrow keys', () => {
    render(
      <ActionSheet
        actions={actions}
        onClose={() => {}}
        open
        title="Message actions"
      />,
    );

    const firstItem = screen.getByRole('menuitem', { name: 'Copy' });
    firstItem.focus();
    fireEvent.keyDown(firstItem, { key: 'ArrowDown' });

    expect(screen.getByRole('menuitem', { name: 'Hide' })).toHaveFocus();
  });

  test('calls action and closes after selection', () => {
    const onClose = vi.fn();
    const onSelect = vi.fn();

    render(
      <ActionSheet
        actions={[
          ...actions.slice(0, 2),
          { id: 'report', label: 'Report', onSelect, tone: 'danger' },
        ]}
        onClose={onClose}
        open
        title="Message actions"
      />,
    );

    fireEvent.click(screen.getByRole('menuitem', { name: 'Report' }));

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
