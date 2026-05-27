import { Sheet } from './Sheet';

const meta = {
  title: 'UI/Sheet',
  component: Sheet,
  args: {
    children: '모바일에서 모달을 대체하는 바텀시트 예시입니다.',
    onClose: () => {},
    open: true,
    title: 'Members',
  },
};

export default meta;

export const Default = {};

export const TwoSnapPoints = {
  args: {
    snapPoints: ['40%', '90%'],
  },
};
