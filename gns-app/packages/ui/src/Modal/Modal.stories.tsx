import { Button } from '../Button';
import { Modal } from './Modal';

const meta = {
  title: 'UI/Modal',
  component: Modal,
  args: {
    children: '게임 참가 전에 안내 문구를 한 번 더 보여 줍니다.',
    footer: <Button variant="primary">확인</Button>,
    onClose: () => {},
    open: true,
    title: 'Join room',
  },
};

export default meta;

export const Dialog = {};

export const SheetMode = {
  args: {
    variant: 'sheet',
  },
};
