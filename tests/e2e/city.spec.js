import { expect, test } from '@playwright/test';
import { watchConsole } from './helpers.js';

/** Kathmandu around the square: the map, food, the home and the music. */
async function goOut(page, query = '?debug&speed=3') {
  await page.goto(`/${query}`);
  await page.getByRole('button', { name: /^Basantapur/ }).click();
  await expect.poll(() => page.evaluate(() => Boolean(game.district?.root.parent)), { timeout: 60000 }).toBe(true);
  await page.getByRole('button', { name: 'Start game' }).click();
  await page.evaluate(() => { game.takeBreak(); game.ui.walk.choose(false); });
  await expect.poll(() => page.evaluate(() => game.screen)).toBe('walking');
}

/** Puts the player somewhere on the map, as if they had walked there. */
const standAt = (page, x, y) => page.evaluate(async ([mx, my]) => {
  const { toScene } = game.district.places ?? {}, turn = (-38 * Math.PI) / 180, dx = mx - 40, dy = my - 74;
  const [sx, sz] = toScene ? toScene(mx, my) : [dx * Math.cos(turn) + dy * Math.sin(turn), -dx * Math.sin(turn) + dy * Math.cos(turn)];
  game.explorer.walker.place(...game.district.obstacles.free(sx, sz, 0.34), 0);
  await new Promise((done) => setTimeout(done, 1500));
}, [x, y]);

test('the city stands around the player at Dharahara and on the hill of Swayambhu', async ({ page }) => {
  test.slow();
  const problems = watchConsole(page);
  await goOut(page);
  for (const [x, y, name] of [[512, 440, 'Dharahara'], [-1612, -1200, 'Swayambhu']]) {
    await standAt(page, x, y);
    await expect(page.locator('.walk-place')).toHaveText(name);
    await expect.poll(() => page.evaluate(() => game.district.city.standing.size)).toBeGreaterThan(8);
    await expect.poll(() => page.evaluate(() => game.streetLife.walking.items.length)).toBeGreaterThan(0);
  }
  expect(await page.evaluate(() => game.district.ground.height(game.explorer.walker.x, game.explorer.walker.z))).toBeGreaterThan(20);
  expect(problems).toEqual([]);
});

test('the player finds a place on the map and eats dal bhat there', async ({ page }) => {
  test.slow();
  const problems = watchConsole(page);
  await goOut(page);
  await page.getByRole('button', { name: 'Open the map' }).click();
  await page.locator('.map-side').getByRole('button', { name: /Dal bhat, Jhochhen/ }).click();
  // Choosing a place closes the map.
  await expect(page.locator('.map-side')).toBeHidden();
  await expect(page.getByText(/^Dal bhat, Jhochhen, \d+ m/)).toBeVisible();
  const money = await page.evaluate(() => {
    game.economy.money = 1000;
    const s = game.district.spots.find(({ food }) => food === 'dalbhat');
    game.explorer.walker.place(s.x - Math.sin(s.turn), s.z - Math.cos(s.turn), s.turn);
    return game.economy.money;
  });
  await page.getByRole('button', { name: /Dal bhat, Rs\. 320/ }).click();
  await expect.poll(() => page.evaluate(() => game.economy.money)).toBe(money - 320);
  await expect.poll(() => page.evaluate(() => game.rest.guests), { timeout: 20000 }).toBeGreaterThan(0);
  expect(problems).toEqual([]);
});

test('without enough money there is no meal', async ({ page }) => {
  await goOut(page);
  await page.evaluate(() => {
    game.economy.money = 10;
    const s = game.district.spots.find(({ food }) => food === 'dalbhat');
    game.explorer.walker.place(s.x - Math.sin(s.turn), s.z - Math.cos(s.turn), s.turn);
  });
  await page.getByRole('button', { name: /Dal bhat, Rs\. 320/ }).click();
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => [game.economy.money, game.explorer.mode])).toEqual([10, 'walk']);
});

test('the player goes home after closing, sleeps there and wakes up on the next day', async ({ page }) => {
  test.slow();
  const problems = watchConsole(page);
  await page.goto('/?debug&speed=8');
  await page.getByRole('button', { name: /^Basantapur/ }).click();
  await expect.poll(() => page.evaluate(() => Boolean(game.district?.root.parent)), { timeout: 60000 }).toBe(true);
  await page.getByRole('button', { name: 'Start game' }).click();
  // Closing time. The guest who is still there loses patience and leaves.
  await page.evaluate(() => { game.clock.hour = game.clock.config.closes; });
  await expect.poll(() => page.evaluate(() => game.screen), { timeout: 60000 }).toBe('summary');
  await page.locator('.go-out').click();
  await expect.poll(() => page.evaluate(() => game.screen), { timeout: 30000 }).toBe('walking');
  await page.evaluate(() => game.ui.walk.choose(false));
  await page.getByRole('button', { name: 'Open the map' }).click();
  await page.getByRole('button', { name: 'Choose my home' }).click();
  const view = await page.locator('.map-view').boundingBox();
  await page.mouse.click(view.x + view.width * 0.3, view.y + view.height * 0.72);
  await expect.poll(() => page.evaluate(() => game.home.door)).not.toBeNull();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await page.evaluate(() => {
    const { explorer, district: { home } } = game;
    explorer.walker.place(home.x + Math.sin(home.turn) * 1.5, home.z + Math.cos(home.turn) * 1.5, home.turn + Math.PI);
  });
  await page.getByRole('button', { name: /^Go inside/ }).click();
  await expect.poll(() => page.evaluate(() => game.screen)).toBe('home');
  await page.locator('.home .primary').click();
  await expect.poll(() => page.evaluate(() => [game.screen, game.clock.day]), { timeout: 20000 }).toEqual(['playing', 2]);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('momo-master-3d/progress')).data.home)).toHaveLength(3);
  expect(problems).toEqual([]);
});

test('both tunes can be heard at their temples, and not in between', async ({ page }) => {
  test.slow();
  const problems = watchConsole(page);
  await goOut(page);
  const volume = (name) => page.evaluate((name) => { const tune = game.audio.music.tunes.get(name); return tune?.source ? tune.gain.gain.value : 0; }, name);
  for (const [name, x, y] of [['newari', 9, -38], ['mani', -1612, -1200]]) {
    await standAt(page, x, y);
    await expect.poll(() => volume(name), { timeout: 40000 }).toBeGreaterThan(0.2);
    // The tune itself: neither silent, nor so loud that it cracks.
    const [peak, mean] = await page.evaluate((name) => {
      const data = game.audio.music.tunes.get(name).buffer.getChannelData(0);
      let peak = 0, sum = 0;
      for (const value of data) { peak = Math.max(peak, Math.abs(value)); sum += value * value; }
      return [peak, Math.sqrt(sum / data.length)];
    }, name);
    expect(peak).toBeLessThan(1.6);
    expect(mean).toBeGreaterThan(0.02);
  }
  await standAt(page, 503, 112);
  await expect.poll(async () => await volume('newari') + await volume('mani'), { timeout: 15000 }).toBeLessThan(0.01);
  expect(problems).toEqual([]);
});
