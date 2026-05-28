import { expect, test } from '@playwright/test';

test('unauthenticated protected routes redirect to landing', async ({
  page,
}) => {
  await page.goto('/lobby');

  await page.waitForURL('**/?redirectTo=%2Flobby');
  await expect(
    page.getByRole('heading', {
      name: 'Find your next squad in one calm flow',
    }),
  ).toBeVisible();
  await expect(page.getByText('Sign in to continue to /lobby')).toBeVisible();
});

test('marketing landing loads with auth demo entry points', async ({
  page,
}) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', {
      name: 'Find your next squad in one calm flow',
    }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Discord signup demo' }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Open UI showcase' }),
  ).toBeVisible();
});

test('existing user demo reaches the lobby shell', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Google returning demo' }).click();

  await expect(page.getByText('Returning user')).toBeVisible();
  await page.waitForURL('**/lobby', { timeout: 5000 });

  await expect(
    page.getByRole('heading', {
      name: 'Welcome back, QueueKeeper',
    }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'GNS' })).toBeVisible();
});

test('failed auth demo reaches the failure state without a session', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Failed sign-in demo' }).click();

  await expect(page.getByText('Provider failure')).toBeVisible();
  await page.waitForURL('**/auth/signin-failed', { timeout: 5000 });
  await expect(
    page.getByRole('heading', {
      name: 'We could not finish the provider sign-in',
    }),
  ).toBeVisible();
});

test('authenticated sessions are redirected away from onboarding routes', async ({
  page,
}) => {
  await page.context().addCookies([
    {
      name: 'gns_session',
      url: 'http://127.0.0.1:3000',
      value: 'active',
    },
    {
      name: 'gns_session',
      url: 'http://localhost:3000',
      value: 'active',
    },
  ]);

  await page.goto('/onboarding?provider=discord');
  await page.waitForURL('**/lobby', { timeout: 5000 });
  await expect(
    page.getByRole('heading', {
      name: 'Welcome back, NovaHost',
    }),
  ).toBeVisible();
});

test('redirect target survives the new user flow', async ({ page }) => {
  await page.goto('/profile');
  await page.waitForURL('**/?redirectTo=%2Fprofile');

  await page.getByRole('link', { name: 'Discord signup demo' }).click();
  await page.waitForURL(
    '**/auth/consent?provider=discord&redirectTo=%2Fprofile',
    {
      timeout: 5000,
    },
  );

  await page.getByRole('switch', { name: /old enough to use gns/i }).click();
  await page.getByRole('switch', { name: /terms of service/i }).click();
  await page.getByRole('switch', { name: /privacy policy/i }).click();
  await page.getByRole('button', { name: 'Continue to onboarding' }).click();

  await page.waitForURL(
    '**/onboarding?provider=discord&redirectTo=%2Fprofile',
    {
      timeout: 5000,
    },
  );
  await page.getByRole('button', { name: 'Next step' }).click();
  await page.getByRole('button', { name: 'Next step' }).click();
  await page.getByRole('button', { name: 'Enter lobby' }).click();

  await page.waitForURL('**/profile', { timeout: 5000 });
  await expect(page.getByRole('heading', { name: 'NovaHost' })).toBeVisible();
});

test('new user demo completes consent and onboarding before entering lobby', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Discord signup demo' }).click();

  await expect(page.getByText('New user')).toBeVisible();
  await page.waitForURL('**/auth/consent?provider=discord', { timeout: 5000 });

  await page.getByRole('switch', { name: /old enough to use gns/i }).click();
  await page.getByRole('switch', { name: /terms of service/i }).click();
  await page.getByRole('switch', { name: /privacy policy/i }).click();
  await page.getByRole('button', { name: 'Continue to onboarding' }).click();

  await page.waitForURL('**/onboarding?provider=discord', { timeout: 5000 });
  await page.getByRole('button', { name: 'Next step' }).click();
  await page.getByRole('button', { name: 'Next step' }).click();
  await page.getByRole('button', { name: 'Enter lobby' }).click();

  await page.waitForURL('**/lobby', { timeout: 5000 });
  await expect(
    page.getByRole('heading', {
      name: 'Welcome back, NovaHost',
    }),
  ).toBeVisible();
});

test('ui showcase supports responsive primitive checks', async ({
  page,
}, testInfo) => {
  await page.goto('/ui');

  await expect(
    page.getByRole('heading', {
      name: 'GNS primitives in one responsive surface',
    }),
  ).toBeVisible();
  await expect(page.getByText('Showcase route is ready')).toBeVisible();

  await page.getByRole('button', { name: /auto dialog \/ sheet/i }).click();

  if (testInfo.project.name === 'mobile') {
    await expect(page.getByLabel('Close sheet')).toBeVisible();
  } else {
    await expect(page.getByLabel('Close modal')).toBeVisible();
  }

  await page.keyboard.press('Escape');
  await expect(page.getByText('Join ranked squad')).not.toBeVisible();

  await page.getByRole('button', { name: /push feedback/i }).click();
  await expect(page.getByText('Viewport aware toast')).toBeVisible();
});

test('ui showcase covers drawers, action sheet, segmented control, and toast stacking', async ({
  page,
}) => {
  await page.goto('/ui');

  const segmentedAll = page.getByRole('tab', { name: 'All 18' });
  const segmentedMine = page.getByRole('tab', { name: 'Mine 5' });

  await expect(segmentedAll).toHaveAttribute('aria-selected', 'true');
  await segmentedMine.click();
  await expect(segmentedMine).toHaveAttribute('aria-selected', 'true');

  await page.getByRole('button', { name: /left drawer/i }).click();
  const navigationDrawer = page.getByRole('dialog', { name: 'Navigation' });
  await expect(navigationDrawer).toBeVisible();
  await expect(navigationDrawer.getByText('Friends')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(navigationDrawer).not.toBeVisible();

  await page.getByRole('button', { name: /right drawer/i }).click();
  const notificationsDrawer = page.getByRole('dialog', {
    name: 'Notifications',
  });
  await expect(notificationsDrawer).toBeVisible();
  await expect(
    notificationsDrawer.getByText('팀 초대가 도착했습니다.'),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(notificationsDrawer).not.toBeVisible();

  await page.getByRole('button', { name: /message actions/i }).click();
  const copyInvite = page.getByRole('menuitem', { name: 'Copy invite' });
  const focusChat = page.getByRole('menuitem', { name: 'Focus chat' });
  const reportRoom = page.getByRole('menuitem', { name: 'Report room' });

  await copyInvite.focus();
  await page.keyboard.press('ArrowDown');
  await expect(focusChat).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(reportRoom).toBeFocused();
  await reportRoom.click();
  await expect(page.getByText('Report started')).toBeVisible();

  const toastTrigger = page.getByRole('button', { name: /push feedback/i });
  await toastTrigger.click();
  await toastTrigger.click();
  await toastTrigger.click();
  await toastTrigger.click();

  await expect(page.getByText('Viewport aware toast')).toHaveCount(3);
});
