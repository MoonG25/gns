import { Drawer } from './Drawer';

const meta = {
  title: 'UI/Drawer',
  component: Drawer,
  args: {
    children: '햄버거 메뉴와 알림 패널의 모바일 베이스입니다.',
    onClose: () => {},
    open: true,
    title: 'Navigation',
  },
};

export default meta;

export const Left = {};

export const Right = {
  args: {
    side: 'right',
    title: 'Notifications',
  },
};
