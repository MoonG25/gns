import { fireEvent, render, screen } from '@testing-library/react';

import { Chip } from './Chip';

describe('Chip', () => {
  test('renders as a pressed button when selected', () => {
    render(<Chip selected>PC</Chip>);

    expect(screen.getByRole('button', { name: 'PC' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  test('invokes remove callback from the dismiss button', () => {
    const handleRemove = vi.fn();

    render(
      <Chip onRemove={handleRemove} removableLabel="Remove PC">
        PC
      </Chip>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Remove PC' }));

    expect(handleRemove).toHaveBeenCalledTimes(1);
  });

  test('Backspace removes the chip when removable', () => {
    const handleRemove = vi.fn();

    render(<Chip onRemove={handleRemove}>Ranked</Chip>);

    fireEvent.keyDown(screen.getByRole('button', { name: 'Ranked' }), {
      key: 'Backspace',
    });

    expect(handleRemove).toHaveBeenCalledTimes(1);
  });
});
