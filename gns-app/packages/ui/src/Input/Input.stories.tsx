import { Input } from './Input';

const meta = {
  title: 'UI/Input',
  component: Input,
  args: {
    label: 'Nickname',
    placeholder: 'Enter your nickname',
  },
};

export default meta;

export const Default = {};

export const Checking = {
  args: {
    helper: '중복 확인 중',
    status: 'checking',
    value: 'leo',
  },
};

export const Error = {
  args: {
    helper: '이미 사용 중인 닉네임입니다',
    status: 'error',
    value: 'taken-name',
  },
};

export const WithPrefixSuffix = {
  args: {
    label: 'Invite code',
    maxLength: 6,
    prefix: '#',
    suffix: 'KR',
    value: 'AB12',
  },
};
