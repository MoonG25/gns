import { fireEvent, render, screen } from '@testing-library/react';

import { SegmentedControl } from './SegmentedControl';

describe('SegmentedControl', () => {
  test('renders the active option', () => {
    render(
      <SegmentedControl
        onChange={() => {}}
        options={[
          { id: 'all', label: 'All' },
          { id: 'mine', label: 'Mine' },
        ]}
        value="all"
      />,
    );

    expect(screen.getByRole('tab', { name: 'All' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  test('changes value on click and arrow navigation', () => {
    const onChange = vi.fn();

    render(
      <SegmentedControl
        onChange={onChange}
        options={[
          { id: 'all', label: 'All' },
          { id: 'mine', label: 'Mine' },
        ]}
        value="all"
      />,
    );

    const activeTab = screen.getByRole('tab', { name: 'All' });
    fireEvent.click(screen.getByRole('tab', { name: 'Mine' }));
    fireEvent.keyDown(activeTab, { key: 'ArrowRight' });

    expect(onChange).toHaveBeenNthCalledWith(1, 'mine');
    expect(onChange).toHaveBeenNthCalledWith(2, 'mine');
  });

  test('falls back to tabs when there are five or more options', () => {
    render(
      <SegmentedControl
        onChange={() => {}}
        options={[
          { id: '1', label: 'One' },
          { id: '2', label: 'Two' },
          { id: '3', label: 'Three' },
          { id: '4', label: 'Four' },
          { id: '5', label: 'Five' },
        ]}
        value="1"
      />,
    );

    expect(screen.getByLabelText('Tabs')).toBeVisible();
  });
});
