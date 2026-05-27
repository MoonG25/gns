import { expect, test } from '@playwright/test';

test('foundation placeholder loads', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'GNS web placeholder' }),
  ).toBeVisible();
  await expect(page.getByText('Responsive 3-tier')).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Open UI showcase' }),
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
