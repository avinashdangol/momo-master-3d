import { expect, test } from '@playwright/test';
import { watchConsole } from './helpers.js';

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
  await expect(page.locator('.prompt')).toHaveText('Pick the ingredients on the ticket');
  expect(problems).toEqual([]);
});

test('the game recovers when the graphics driver resets', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Start game' }).click();
  await page.waitForTimeout(400);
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
