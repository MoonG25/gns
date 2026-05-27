import { expect, test } from '@playwright/test';

test('foundation placeholder loads', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'GNS web placeholder' }),
  ).toBeVisible();
  await expect(page.getByText('Responsive 3-tier')).toBeVisible();
});
