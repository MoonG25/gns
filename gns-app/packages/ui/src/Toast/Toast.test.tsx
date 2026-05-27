import { act, fireEvent, render, screen } from '@testing-library/react';

import { Button } from '../Button';
import { ToastProvider, useToast } from './Toast';

function ToastHarness() {
  const { pushToast } = useToast();

  return (
    <div>
      <Button
        onClick={() =>
          pushToast({
            description: '모달이 성공적으로 저장되었습니다.',
            kind: 'success',
            title: 'Saved',
          })
        }
      >
        push success
      </Button>
      <Button
        onClick={() =>
          pushToast({
            kind: 'danger',
            title: 'Blocked',
          })
        }
      >
        push danger
      </Button>
      <Button
        onClick={() => {
          pushToast({ title: 'One' });
          pushToast({ title: 'Two' });
          pushToast({ title: 'Three' });
          pushToast({ title: 'Four' });
        }}
      >
        push many
      </Button>
    </div>
  );
}

describe('ToastProvider', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test('renders a success toast and auto dismisses it', () => {
    render(
      <ToastProvider>
        <ToastHarness />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'push success' }));
    expect(screen.getByRole('status')).toBeVisible();

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(screen.queryByText('Saved')).not.toBeInTheDocument();
  });

  test('keeps only the latest three toasts', () => {
    render(
      <ToastProvider>
        <ToastHarness />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'push many' }));

    expect(screen.queryByText('One')).not.toBeInTheDocument();
    expect(screen.getByText('Two')).toBeVisible();
    expect(screen.getByText('Three')).toBeVisible();
    expect(screen.getByText('Four')).toBeVisible();
  });

  test('uses alert role for danger toasts', () => {
    render(
      <ToastProvider>
        <ToastHarness />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'push danger' }));

    expect(screen.getByRole('alert')).toBeVisible();
  });
});
