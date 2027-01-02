import { expect, test } from '@playwright/test';
import { shot, waitForOrder, watchConsole } from './helpers.js';

const saved = { money: 900, platesServed: 20, perfectPlates: 3, customersLost: 0, day: 5, city: 'kathmandu', levels: { chitwan: 1, namche: 1 } };
const withSave = (page) => page.addInitScript((data) => {
  if (!localStorage.getItem('momo-master-3d/progress')) localStorage.setItem('momo-master-3d/progress', JSON.stringify({ version: 2, data }));
}, saved);

test('the intro plays until the start screen, or until somebody skips it', async ({ page }) => {
  const problems = watchConsole(page);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/?debug&intro');
  await expect(page.locator('.intro-words')).toHaveText('Kathmandu, Nepal', { timeout: 30_000 });
  await expect(page.getByRole('button', { name: 'Start game' })).toBeHidden();
  await expect(page.locator('.intro-title')).toHaveClass(/visible/, { timeout: 30_000 });
  await shot(page, 'intro-title');
  await expect(page.getByRole('button', { name: 'Start game' })).toBeFocused({ timeout: 15_000 });
  await expect(page.locator('.intro')).toHaveCount(0);
  await page.reload();
  await page.getByRole('button', { name: 'Skip' }).click();
  await page.getByRole('button', { name: 'Start game' }).click();
  await waitForOrder(page);
  expect(problems).toEqual([]);
});

test('bought stalls are on the start screen, and the chosen one opens', async ({ page }) => {
  const problems = watchConsole(page);
  await withSave(page);
  await page.goto('/?debug');
  const places = page.getByRole('group', { name: 'Where do you want to play?' }).getByRole('button');
  await expect(places).toHaveText(['Street stall', 'Basantapur', 'Chitwan', 'Namche']);
  await places.filter({ hasText: 'Namche' }).click();
  await expect(places.filter({ hasText: 'Namche' })).toHaveAttribute('aria-pressed', 'true');
  await shot(page, 'start-places');
  await page.reload();
  await expect(places.filter({ hasText: 'Namche' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Continue' }).click();
  await waitForOrder(page);
  expect(await page.evaluate(() => [game.street.userData.city, game.business.day, game.economy.money])).toEqual(['namche', 5, 900]);
  await page.evaluate(() => { game.pause(); game.openMenu(); });
  await places.filter({ hasText: 'Street stall' }).click();
  expect(await page.evaluate(() => [game.street.userData.city, JSON.parse(localStorage.getItem('momo-master-3d/progress')).data.city])).toEqual(['kathmandu', 'kathmandu']);
  await page.getByRole('button', { name: 'New game' }).click();
  await page.getByRole('button', { name: 'Erase and start again' }).click();
  await waitForOrder(page);
  await page.evaluate(() => { game.pause(); game.openMenu(); });
  await expect(places).toHaveText(['Street stall', 'Basantapur']);
  expect(problems).toEqual([]);
});
