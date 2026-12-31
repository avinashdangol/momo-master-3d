import { expect, test } from '@playwright/test';

test('says so when the customers cannot be loaded', async ({ page }) => {
  await page.route('**/people*.bin', (route) => route.abort());
  await page.goto('/');
  await expect(page.getByRole('alert')).toContainText('could not be loaded completely');
  await expect(page.locator('.loading')).toHaveCount(0);
});

test('shows a loading message until the menu is ready', async ({ page }) => {
  let release;
  const held = new Promise((resolve) => { release = resolve; });
  await page.route('**/people*.bin', async (route) => { await held; await route.continue(); });
  await page.goto('/');
  await expect(page.locator('.loading')).toBeVisible();
  release();
  await expect(page.getByRole('button', { name: 'Start game' })).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('.loading')).toHaveCount(0);
});
