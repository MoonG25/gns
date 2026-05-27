import { fireEvent, render, screen } from '@testing-library/react';

import { Banner } from './Banner';

describe('Banner', () => {
  test('uses status role for info severity', () => {
    render(
      <Banner id="lobby-info" severity="info" title="Lobby notice">
        Service is available.
      </Banner>,
    );

    expect(screen.getByRole('status')).toBeVisible();
  });

  test('uses alert role for warn severity', () => {
    render(
      <Banner id="maintenance" severity="warn" title="Maintenance">
        Downtime starts soon.
      </Banner>,
    );

    expect(screen.getByRole('alert')).toBeVisible();
  });

  test('dismissible banners store a 24h dismissal marker', () => {
    render(
      <Banner dismissible id="lobby-alert" severity="critical" title="Critical">
        Read the latest moderation update.
      </Banner>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Dismiss banner' }));

    expect(
      window.localStorage.getItem('gns-banner-dismissed:lobby-alert'),
    ).not.toBeNull();
    expect(
      screen.queryByText('Read the latest moderation update.'),
    ).not.toBeInTheDocument();
  });
});
