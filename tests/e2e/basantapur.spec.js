import { expect, test } from '@playwright/test';
import { shot, waitForOrder, watchConsole } from './helpers.js';

const openBasantapur = async (page) => {
  await page.getByRole('button', { name: /^Basantapur/ }).click();
  await expect.poll(() => page.evaluate(() => Boolean(game.district?.root.parent)), { timeout: 40_000 }).toBe(true);
};
const owner = (page) => page.evaluate(() => ({ x: game.explorer.walker.x, z: game.explorer.walker.z }));
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

test('a break on the square: walk away, look around, come back to the same customer', async ({ page }) => {
  const problems = watchConsole(page);
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/?debug');
  await openBasantapur(page);
  await expect(page.getByRole('link', { name: /OpenStreetMap/ })).toBeVisible();
  await page.getByRole('button', { name: 'Start game' }).click();
  await waitForOrder(page);

  await page.getByRole('button', { name: 'Take a break' }).click();
  const patience = () => page.evaluate(() => [game.clock.hour, game.customers.current.timer]);
  const before = await patience();
  await page.evaluate(() => { window.guest = game.customers.current; });
  const start = await owner(page);
  await page.keyboard.down('KeyW');
  await page.keyboard.down('ShiftLeft');
  await expect.poll(async () => distance(start, await owner(page)), { timeout: 20_000 }).toBeGreaterThan(8);
  await page.keyboard.up('KeyW');
  await page.keyboard.up('ShiftLeft');
  await expect(page.getByRole('button', { name: 'Back to work' })).toBeHidden();
  const yaw = await page.evaluate(() => game.explorer.yaw);
  await page.mouse.move(600, 300);
  await page.mouse.down();
  await page.mouse.move(760, 320, { steps: 4 });
  await page.mouse.up();
  expect(Math.abs(await page.evaluate(() => game.explorer.yaw) - yaw)).toBeGreaterThan(0.3);
  await shot(page, 'basantapur-walk');

  // A pause in the middle of a walk leads back to the walk.
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Resume' }).click();
  expect(await page.evaluate(() => game.screen)).toBe('walking');
  // The day stood still, and so did the patience of the customer.
  expect(before.every(Number.isFinite)).toBe(true);
  expect(await patience()).toEqual(before);
  await page.getByRole('button', { name: 'Back to the stall' }).click();
  await waitForOrder(page);
  expect(await page.evaluate(() => game.customers.current === window.guest)).toBe(true);
  expect(problems).toEqual([]);
});

test('the choice is remembered, and the street stall is still there', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/?debug');
  await expect(page.getByRole('button', { name: 'Start game' })).toBeVisible();
  expect(await page.evaluate(() => game.street.userData.city)).toBe('kathmandu');
  await expect(page.getByRole('link', { name: /OpenStreetMap/ })).toBeHidden();
  await openBasantapur(page);
  await page.reload();
  await expect(page.getByRole('button', { name: /^Basantapur/ })).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => page.evaluate(() => Boolean(window.game?.district?.root.parent)), { timeout: 40_000 }).toBe(true);
  await page.getByRole('button', { name: /^Street stall/ }).click();
  const state = await page.evaluate(() => ({ city: game.street.userData.city, town: Boolean(game.district.root.parent), roadside: game.streetLife === game.roadside && Boolean(game.roadside.root.parent) }));
  expect(state).toEqual({ city: 'kathmandu', town: false, roadside: true });
  await page.getByRole('button', { name: 'Start game' }).click();
  await waitForOrder(page);
  await expect(page.getByRole('button', { name: 'Take a break' })).toBeHidden();
  expect(problems).toEqual([]);
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true });

  test('the left thumb walks', async ({ page }) => {
    await page.goto('/?debug');
    await openBasantapur(page);
    await page.getByRole('button', { name: 'Start game' }).click();
    await waitForOrder(page);
    await page.getByRole('button', { name: 'Take a break' }).click();
    const start = await owner(page), touch = await page.context().newCDPSession(page);
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 90, y: 600 }] });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 90, y: 560 }] });
    await expect.poll(async () => distance(start, await owner(page)), { timeout: 20_000 }).toBeGreaterThan(3);
    await shot(page, 'basantapur-phone');
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForTimeout(700);
    const stopped = await owner(page);
    await page.waitForTimeout(300);
    expect(distance(stopped, await owner(page))).toBeLessThan(0.1);
  });
});
