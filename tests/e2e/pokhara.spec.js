import { expect, test } from '@playwright/test';
import { watchConsole } from './helpers.js';

/** Pokhara: a break at the lake, the boat to the island, and an evening at home. */
async function openPokhara(page, speed) {
  await page.addInitScript(() => {
    if (!localStorage.getItem('momo-master-3d/progress')) localStorage.setItem('momo-master-3d/progress', JSON.stringify({ version: 2, data: { money: 900, platesServed: 90, perfectPlates: 0, customersLost: 0, day: 3, city: 'pokhara', levels: { pokhara: 1 } } }));
  });
  await page.goto(`/?debug&speed=${speed}`);
  await page.getByRole('button', { name: 'Continue' }).click();
}
const screen = (page) => page.evaluate(() => game.screen);

test('a break in Pokhara leads to the lake, and a boat to Tal Barahi', async ({ page }) => {
  test.slow();
  const problems = watchConsole(page);
  await openPokhara(page, 3);
  await page.getByRole('button', { name: 'Take a break' }).click();
  await expect.poll(() => screen(page), { timeout: 60000 }).toBe('walking');
  await page.evaluate(() => game.ui.walk.choose(false));
  await expect(page.locator('.walk-place')).toHaveText('Barahi Ghat');
  // Nobody walks into the lake.
  expect(await page.evaluate(() => { const { obstacles, toScene } = game.district; return obstacles.wet(...obstacles.free(...toScene(-262, 60), 0.34)); })).toBe(false);
  await page.evaluate(() => { const [boat] = game.district.boats; game.explorer.walker.place(boat.x, boat.z, 0); });
  await page.getByRole('button', { name: /^Boat to Tal Barahi, Rs\. 100/ }).click();
  await expect(page.locator('.walk-place')).toHaveText('Tal Barahi');
  expect(await page.evaluate(() => game.economy.money)).toBe(800);
  await page.getByRole('button', { name: 'Open the map' }).click();
  await expect(page.getByRole('heading', { name: 'Map of Pokhara' })).toBeVisible();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  // Back at work, the day goes on where it stopped.
  await page.getByRole('button', { name: 'Back to the stall' }).click();
  await expect.poll(() => page.evaluate(() => [game.screen, game.scene])).toEqual(['playing', 'pokhara']);
  expect(problems).toEqual([]);
});

test('the player has a home in Pokhara and sleeps there', async ({ page }) => {
  test.slow();
  const problems = watchConsole(page);
  await openPokhara(page, 8);
  await page.evaluate(() => { game.clock.hour = game.clock.config.closes; });
  await expect.poll(() => screen(page), { timeout: 60000 }).toBe('summary');
  await page.locator('.go-out').click();
  await expect.poll(() => screen(page), { timeout: 60000 }).toBe('walking');
  await page.evaluate(() => {
    game.ui.walk.choose(false);
    game.settle(-60, -60);
    game.closeMap();
    const { explorer, district: { home } } = game;
    explorer.walker.place(home.x + Math.sin(home.turn) * 1.5, home.z + Math.cos(home.turn) * 1.5, home.turn + Math.PI);
  });
  await page.getByRole('button', { name: /^Go inside/ }).click();
  await expect.poll(() => screen(page)).toBe('home');
  await page.locator('.home .primary').click();
  await expect.poll(() => page.evaluate(() => [game.screen, game.clock.day, game.scene]), { timeout: 30000 }).toEqual(['playing', 4, 'pokhara']);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('momo-master-3d/progress')).data)).toMatchObject({ home: null, homes: { pokhara: [expect.any(Number), expect.any(Number), expect.any(Number)] } });
  expect(problems).toEqual([]);
});
