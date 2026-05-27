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
