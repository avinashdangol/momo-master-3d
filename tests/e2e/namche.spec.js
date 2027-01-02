import { expect, test } from '@playwright/test';
import { watchConsole } from './helpers.js';

test('in Namche one walks up and down the real slope, eats there, and nobody offers a scooter', async ({ page }) => {
  test.slow();
  const problems = watchConsole(page);
  await page.addInitScript(() => localStorage.setItem('momo-master-3d/progress', JSON.stringify({ version: 2, data: { money: 900, platesServed: 90, perfectPlates: 0, customersLost: 0, day: 3, city: 'namche', levels: { namche: 1 } } })));
  await page.goto('/?debug&speed=3');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Take a break' }).click();
  await expect.poll(() => page.evaluate(() => game.screen), { timeout: 60000 }).toBe('walking');
  await expect(page.getByRole('button', { name: 'Ride', exact: true })).toBeHidden();
  await page.keyboard.press('r');
  expect(await page.evaluate(() => [game.explorer.mode, game.ui.walk.choosing])).toEqual(['walk', false]);

  // Up the main steps.
  const height = () => page.evaluate(() => game.explorer.person.root.position.y);
  await page.evaluate(() => { const at = game.district.toScene(-189, 115), to = game.district.toScene(-157, 70), turn = Math.atan2(to[0] - at[0], to[1] - at[1]); game.explorer.walker.place(...at, turn); game.explorer.yaw = turn; });
  await page.waitForTimeout(300);
  const before = await height();
  await page.keyboard.down('w');
  await expect.poll(height, { timeout: 20000 }).toBeGreaterThan(before + 3);
  await page.keyboard.up('w');

  const caravan = () => page.evaluate(() => { const { mesh } = game.district.wildlife.animals.find(({ trail }) => trail); return [mesh.position.x, mesh.position.z]; });
  const yak = await caravan();
  await expect.poll(caravan).not.toEqual(yak);

  await page.evaluate(() => { const meal = game.district.spots.find(({ food }) => food === 'dalbhat'); game.explorer.walker.place(meal.x + Math.sin(meal.turn + 2.6) * 1.2, meal.z + Math.cos(meal.turn + 2.6) * 1.2, 0); });
  await page.getByRole('button', { name: /dal bhat/i }).click();
  expect(await page.evaluate(() => game.economy.money)).toBeLessThan(900);
  await page.getByRole('button', { name: 'Back to the stall' }).click();
  await expect.poll(() => page.evaluate(() => [game.screen, game.scene])).toEqual(['playing', 'namche']);
  expect(problems).toEqual([]);
});
