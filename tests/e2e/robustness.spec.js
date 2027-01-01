import { expect, test } from '@playwright/test';
import { shot, waitForOrder, watchConsole } from './helpers.js';

test('switching to another tab pauses the game', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Start game' }).click();
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(page.getByRole('heading', { name: 'Paused' })).toBeVisible();
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: false });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.getByRole('button', { name: 'Resume' }).click();
  await waitForOrder(page);
  expect(problems).toEqual([]);
});

test('the game recovers when the graphics driver resets', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Start game' }).click();
  await waitForOrder(page);
  await page.evaluate(async () => {
    const extension = document.querySelector('canvas').getContext('webgl2').getExtension('WEBGL_lose_context');
    extension.loseContext();
    await new Promise((resolve) => setTimeout(resolve, 500));
    extension.restoreContext();
  });
  await expect(page.getByRole('heading', { name: 'Paused' })).toBeVisible();
  await page.getByRole('button', { name: 'Resume' }).click();
  await page.keyboard.press('1');
  await expect(page.locator('.ticket-list li.done')).toHaveCount(1);
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'test-results/shots/9-recovered.png' });
});

test('how to play opens and closes', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'How to play' }).click();
  await expect(page.getByRole('heading', { name: 'How to play' })).toBeVisible();
  await page.screenshot({ path: 'test-results/shots/10-how.png' });
  await page.getByRole('button', { name: 'Got it' }).click();
  await expect(page.getByRole('button', { name: 'Start game' })).toBeVisible();
});

test('fog and reflections can be switched off and on while playing, and stay that way', async ({ page }) => {
  const problems = watchConsole(page);
  await page.addInitScript(() => localStorage.setItem('momo-master-3d/progress', JSON.stringify({
    version: 2, data: { money: 0, platesServed: 9, perfectPlates: 0, customersLost: 0, day: 3, city: 'kathmandu', levels: {} },
  })));
  await page.goto('/?debug&speed=4');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.today')).toContainText('Rainy day');
  await expect.poll(() => page.evaluate(() => window.game.view.effects.wet), { timeout: 20_000 }).toBe(1);
  await shot(page, 'rain');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Settings' }).click();
  for (const name of ['Fog', 'Reflections']) await page.getByRole('checkbox', { name }).uncheck();
  await expect.poll(() => page.evaluate(() => window.game.graphicsReady), { timeout: 20_000 }).toBe(true);
  expect(await page.evaluate(() => window.game.view.effects.active)).toBe(false);
  await shot(page, 'rain-without-effects');
  await page.reload();
  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByRole('checkbox', { name: 'Fog' })).not.toBeChecked();
  await page.getByRole('checkbox', { name: 'Fog' }).check();
  expect(await page.evaluate(() => window.game.view.effects.active)).toBe(true);
  await page.getByRole('button', { name: 'Done' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await waitForOrder(page);
  expect(problems).toEqual([]);
});
