import { ActionSheet } from './ActionSheet';

const meta = {
  title: 'UI/ActionSheet',
  component: ActionSheet,
  args: {
    actions: [
      { id: 'copy', label: 'Copy', description: '메시지 링크를 복사합니다.' },
      {
        id: 'hide',
        label: 'Hide',
        description: '이 사용자의 메시지를 숨깁니다.',
      },
      {
        id: 'report',
        label: 'Report',
        description: '운영자에게 신고합니다.',
        tone: 'danger',
      },
    ],
    onClose: () => {},
    open: true,
    title: 'Message actions',
  },
};

export default meta;

export const Default = {};
