import { render, screen } from '@testing-library/react';

import { Input } from './Input';

describe('Input', () => {
  test('renders label, helper text, and value counter', () => {
    render(
      <Input
        helper="닉네임을 입력해 주세요"
        label="Nickname"
        maxLength={12}
        value="leo"
        readOnly
      />,
    );

    expect(screen.getByLabelText('Nickname')).toHaveValue('leo');
    expect(screen.getByText('닉네임을 입력해 주세요')).toBeVisible();
    expect(screen.getByText('3/12')).toBeVisible();
  });

  test('checking status marks the input busy', () => {
    render(<Input label="Code" readOnly status="checking" value="ABCD" />);

    expect(screen.getByLabelText('Code')).toHaveAttribute('aria-busy', 'true');
  });

  test('error status links helper text with aria attributes', () => {
    render(
      <Input
        helper="이미 사용 중인 닉네임입니다"
        label="Nickname"
        status="error"
        value="taken"
        readOnly
      />,
    );

    const input = screen.getByLabelText('Nickname');
    const helper = screen.getByText('이미 사용 중인 닉네임입니다');

    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', helper.id);
  });
});
