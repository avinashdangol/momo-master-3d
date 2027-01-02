import { expect, test } from '@playwright/test';
import { watchConsole } from './helpers.js';

test('a canoe goes from the stall in Chitwan to the jungle, where deer run away and a rhino stays', async ({ page }) => {
  test.slow();
  const problems = watchConsole(page);
  await page.addInitScript(() => localStorage.setItem('momo-master-3d/progress', JSON.stringify({ version: 2, data: { money: 900, platesServed: 90, perfectPlates: 0, customersLost: 0, day: 3, city: 'chitwan', levels: { chitwan: 1 } } })));
  await page.goto('/?debug&speed=3');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Take a break' }).click();
  await expect.poll(() => page.evaluate(() => game.screen), { timeout: 60000 }).toBe('walking');
  await page.evaluate(() => { game.ui.walk.choose(false); const [boat] = game.district.boats; game.explorer.walker.place(boat.x, boat.z, 0); });
  await page.getByRole('button', { name: /^Boat to Jungle of Chitwan, Rs\. 100/ }).click();
  expect(await page.evaluate(() => [game.economy.money, game.district.obstacles.wet(game.explorer.walker.x, game.explorer.walker.z)])).toEqual([800, false]);
  const step = (kind) => page.evaluate(async (kind) => {
    const { wildlife, obstacles } = game.district, { mesh } = wildlife.animals.find((animal) => animal.kind === kind), { x, z } = mesh.position;
    game.explorer.walker.place(...obstacles.free(x + 5, z, 0.34), 0);
    await new Promise((done) => setTimeout(done, 1500));
    return Math.hypot(mesh.position.x - x, mesh.position.z - z);
  }, kind);
  expect(await step('deer')).toBeGreaterThan(3);
  await expect(page.locator('.walk-place')).toHaveText('Jungle of Chitwan');
  expect(await step('rhino')).toBe(0);
  await page.getByRole('button', { name: 'Back to the stall' }).click();
  await expect.poll(() => page.evaluate(() => [game.screen, game.scene])).toEqual(['playing', 'chitwan']);
  expect(problems).toEqual([]);
});
