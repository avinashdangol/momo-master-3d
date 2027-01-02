import { expect, test } from '@playwright/test';
import { shot, waitForOrder, watchConsole } from './helpers.js';

const openBasantapur = async (page) => {
  await page.getByRole('button', { name: /^Basantapur/ }).click();
  await expect.poll(() => page.evaluate(() => Boolean(game.district?.root.parent)), { timeout: 40_000 }).toBe(true);
};
const owner = (page) => page.evaluate(() => ({ x: game.explorer.walker.x, z: game.explorer.walker.z }));
const rider = (page) => page.evaluate(() => ({ x: game.explorer.rider.x, z: game.explorer.rider.z }));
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
  await page.getByRole('button', { name: /^On foot/ }).click();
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
  const state = await page.evaluate(() => ({ city: game.street.userData.city, town: Boolean(game.district.root.parent), roadside: game.streetLife === game.roadside && Boolean(game.roadside.root.parent) && game.roadside.root.visible }));
  expect(state).toEqual({ city: 'kathmandu', town: false, roadside: true });
  await page.getByRole('button', { name: 'Start game' }).click();
  await waitForOrder(page);
  await expect(page.getByRole('button', { name: 'Take a break' })).toBeHidden();
  expect(problems).toEqual([]);
});

const hold = async (page, touch, name, until) => {
  const box = await page.getByRole('button', { name, exact: true }).boundingBox();
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: box.x + box.width / 2, y: box.y + box.height / 2 }] });
  await until();
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
};

test('a ride on the scooter, and a rest on the bench that guests notice', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/?debug');
  await openBasantapur(page);
  await page.getByRole('button', { name: 'Start game' }).click();
  await waitForOrder(page);
  await page.keyboard.press('b');
  await page.keyboard.press('2');
  expect(await page.evaluate(() => [game.explorer.mode, game.explorer.ride])).toEqual(['ride', 'scooter']);
  const start = await rider(page);
  await page.keyboard.down('KeyW');
  await expect.poll(async () => distance(start, await rider(page)), { timeout: 20_000 }).toBeGreaterThan(6);
  await page.keyboard.up('KeyW');
  await shot(page, 'ride');
  await page.keyboard.down('KeyS');
  await expect.poll(() => page.evaluate(() => game.explorer.rider.speed), { timeout: 10_000 }).toBeLessThan(0.5);
  await page.keyboard.up('KeyS');

  // Right in front of the bench, without the way there.
  await page.evaluate(() => {
    const { explorer, district: { spots: [{ x, z, turn }] } } = game;
    explorer.rider.place(x + Math.sin(turn) * 1.5, z + Math.cos(turn) * 1.5, turn);
  });
  await page.getByRole('button', { name: /^Sit down and relax/ }).click();
  await expect(page.locator('.toast')).toHaveText('Refreshed! Your next 3 guests tip 15% more', { timeout: 30_000 });
  await shot(page, 'rest');
  await page.getByRole('button', { name: /^Get up/ }).click();
  await page.getByRole('button', { name: 'Back to the stall' }).click();
  await waitForOrder(page);
  expect(await page.evaluate(() => game.rest.tips)).toBeGreaterThan(1);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
  expect(await page.evaluate(() => [game.save.loadProgress().restedGuests, game.audio.settings.ride])).toEqual([3, 'scooter']);
  expect(problems).toEqual([]);
});

test('an evening out after work at the street stall', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/?debug');
  await page.getByRole('button', { name: 'Start game' }).click();
  await page.evaluate(() => { game.customers.stop(); game.clock.hour = 21; });
  await page.getByRole('button', { name: 'Go out and relax' }).click({ timeout: 20_000 });
  await page.getByRole('button', { name: /^Bicycle/ }).click({ timeout: 40_000 });
  expect(await page.evaluate(() => [game.scene, game.explorer.mode, game.place])).toEqual(['basantapur', 'ride', 'street']);
  await page.getByRole('button', { name: 'Home for today' }).first().click();
  await expect(page.getByRole('heading', { name: 'Day 1 is done' })).toBeVisible();
  expect(await page.evaluate(() => [game.scene, game.roadside.root.visible, Boolean(game.district.root.parent)])).toEqual(['kathmandu', true, false]);
  await page.getByRole('button', { name: /^Start day 2/ }).click();
  await waitForOrder(page);
  expect(problems).toEqual([]);
});

test.describe('on a phone held sideways', () => {
  test.use({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });

  test('the joystick walks and turns, and steers while the other thumb goes', async ({ page }) => {
    test.slow();
    const problems = watchConsole(page);
    await page.goto('/?debug');
    await openBasantapur(page);
    await page.getByRole('button', { name: 'Start game' }).tap();
    await waitForOrder(page);
    await page.getByRole('button', { name: 'Take a break' }).tap();
    await page.getByRole('button', { name: /^On foot/ }).tap();
    const touch = await page.context().newCDPSession(page), yaw = () => page.evaluate(() => game.explorer.yaw);
    const looked = await yaw();
    const stick = await page.locator('.walk-stick').boundingBox(), middle = { x: stick.x + stick.width / 2, y: stick.y + stick.height / 2, id: 1 };
    const fingers = (type, ...touchPoints) => touch.send('Input.dispatchTouchEvent', { type, touchPoints });
    await fingers('touchStart', middle);
    await fingers('touchMove', { ...middle, x: middle.x + 60 });
    // Away from the tables. In other directions something stands in the way after four metres.
    await expect.poll(async () => looked - await yaw(), { timeout: 20_000 }).toBeGreaterThan(1.5);
    await fingers('touchEnd');
    let start = await owner(page);
    await hold(page, touch, 'Go forward', () => expect.poll(async () => distance(start, await owner(page)), { timeout: 20_000 }).toBeGreaterThan(3));
    await page.waitForTimeout(700);
    start = await owner(page);
    await page.waitForTimeout(300);
    expect(distance(start, await owner(page))).toBeLessThan(0.1);
    await fingers('touchStart', middle);
    await fingers('touchMove', { ...middle, y: middle.y - 60 });
    await expect.poll(async () => distance(start, await owner(page)), { timeout: 20_000 }).toBeGreaterThan(1);
    await shot(page, 'basantapur-phone');
    await fingers('touchEnd');
    expect(await page.evaluate(() => game.ui.walk.wish)).toMatchObject({ ahead: 0, turn: 0, run: false });

    // Both thumbs on the scooter.
    await page.evaluate(() => game.ride('scooter'));
    const go = await page.getByRole('button', { name: 'Go forward' }).boundingBox(), gas = { x: go.x + go.width / 2, y: go.y + go.height / 2, id: 2 };
    await fingers('touchStart', gas);
    await fingers('touchStart', gas, middle);
    await fingers('touchMove', gas, { ...middle, x: middle.x - 60 });
    await expect.poll(() => page.evaluate(() => { const { ahead, turn } = game.ui.walk.wish, { mode, rider } = game.explorer; return { mode, ahead, left: turn < -0.5, steers: rider.steer < -0.1, goes: rider.speed > 1 }; }), { timeout: 20_000 }).toEqual({ mode: 'ride', ahead: 1, left: true, steers: true, goes: true });
    await shot(page, 'ride-phone');
    await fingers('touchEnd');
    // Everything is on the screen, and nothing covers anything else.
    const boxes = await page.evaluate(() => [...document.querySelectorAll('.walk button, .walk-stick')].filter((button) => button.checkVisibility()).map((button) => { const { left, top, right, bottom } = button.getBoundingClientRect(); return { left, top, right, bottom }; }));
    for (const box of boxes) expect(box.left >= 0 && box.top >= 0 && box.right <= 844 && box.bottom <= 390).toBe(true);
    for (const a of boxes) for (const b of boxes) if (a !== b) expect(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top).toBe(true);
    expect(problems).toEqual([]);
  });

  test('the game stays in landscape on a phone held upright, until the player switches it off', async ({ page }) => {
    const problems = watchConsole(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/?debug&frame');
    const game = page.frameLocator('.turned-frame'), inside = () => page.frames().find((frame) => frame.url().includes('inside'));
    const size = () => inside().evaluate(() => [innerWidth, innerHeight]);
    await expect(game.getByRole('button', { name: 'Start game' })).toBeVisible({ timeout: 30_000 });
    expect(await size()).toEqual([844, 390]);
    await game.getByRole('button', { name: 'Landscape: on' }).tap();
    await expect.poll(size).toEqual([390, 844]);
    await game.getByRole('button', { name: 'Landscape: off' }).tap();
    await expect.poll(size).toEqual([844, 390]);

    // Real touches on the turned picture, and a day that goes on when the phone is turned.
    await expect.poll(() => inside().evaluate(() => window.game.graphicsReady), { timeout: 30_000 }).toBe(true);
    await game.getByRole('button', { name: 'Start game' }).tap();
    await expect(game.locator('.prompt')).toHaveText('Pick the ingredients on the ticket', { timeout: 30_000 });
    for (const name of await game.locator('.ticket-list li').allTextContents()) await game.locator('.ingredient', { hasText: name }).tap();
    await expect(game.locator('.panel .primary')).toHaveText('Hold to mix');
    await shot(page, 'always-landscape');
    await page.setViewportSize({ width: 844, height: 390 });
    await expect.poll(size).toEqual([844, 390]);
    await expect(game.locator('.panel .primary')).toHaveText('Hold to mix');
    expect(problems).toEqual([]);
  });
});
