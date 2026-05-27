import { Button } from '../Button';
import { ToastProvider, useToast } from './Toast';

function ToastShowcase() {
  const { pushToast } = useToast();

  return (
    <div className="flex gap-3">
      <Button
        onClick={() =>
          pushToast({
            description: '저장된 설정이 즉시 반영되었습니다.',
            kind: 'success',
            title: 'Saved',
          })
        }
      >
        Success
      </Button>
      <Button
        onClick={() =>
          pushToast({
            description: '이 메시지는 운영자에게 전달됩니다.',
            kind: 'danger',
            title: 'Reported',
          })
        }
        variant="danger"
      >
        Danger
      </Button>
    </div>
  );
}

const meta = {
  title: 'UI/Toast',
  component: ToastProvider,
  render: () => (
    <ToastProvider>
      <ToastShowcase />
    </ToastProvider>
  ),
};

export default meta;

export const Default = {};
