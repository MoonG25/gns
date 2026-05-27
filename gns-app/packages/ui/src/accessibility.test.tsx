import { render } from '@testing-library/react';
import { axe } from 'jest-axe';

import { ActionSheet } from './ActionSheet';
import { Button } from './Button';
import { Input } from './Input';
import { Modal } from './Modal';

describe('UI accessibility', () => {
  test('button and input surface expose no obvious violations', async () => {
    const { container } = render(
      <div className="space-y-4">
        <Button variant="primary">Create room</Button>
        <Input
          defaultValue="NovaHost"
          helper="닉네임은 공개 프로필에 바로 반영됩니다."
          label="Nickname"
        />
      </div>,
    );

    const results = await axe(container);

    expect(results.violations).toHaveLength(0);
  });

  test('dialog modal exposes no obvious violations', async () => {
    const { container } = render(
      <Modal onClose={() => {}} open title="Join ranked squad" variant="dialog">
        <p>방에 참가하기 전에 마지막 확인을 보여 줍니다.</p>
      </Modal>,
    );

    const results = await axe(container);

    expect(results.violations).toHaveLength(0);
  });

  test('action sheet menu exposes no obvious violations', async () => {
    const { container } = render(
      <ActionSheet
        actions={[
          { id: 'copy', label: 'Copy invite' },
          { id: 'mute', label: 'Mute notifications' },
          { id: 'report', label: 'Report room', tone: 'danger' },
        ]}
        onClose={() => {}}
        open
        title="Message actions"
      />,
    );

    const results = await axe(container);

    expect(results.violations).toHaveLength(0);
  });
});
