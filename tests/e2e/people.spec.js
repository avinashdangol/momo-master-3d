import { expect, test } from '@playwright/test';
import { shot, waitForOrder, watchConsole } from './helpers.js';

const openBasantapur = async (page) => {
  await page.getByRole('button', { name: /^Basantapur/ }).click();
  await expect.poll(() => page.evaluate(() => Boolean(game.district?.root.parent)), { timeout: 40_000 }).toBe(true);
};

test('the player chooses who they are and what they wear, and it is remembered', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/?debug');
  await page.getByRole('button', { name: 'My character' }).first().click();
  await page.getByRole('button', { name: 'Next person' }).click();
  await page.getByRole('button', { name: 'Newar', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Newar', exact: true })).toHaveAttribute('aria-pressed', 'true');
  const who = await page.locator('.wardrobe-name').textContent();
  await shot(page, 'character');
  await page.getByRole('button', { name: 'Done' }).click();
  await expect(page.getByRole('button', { name: 'Start game' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Start game' })).toBeVisible();
  expect(await page.evaluate(() => [game.audio.settings.who, game.audio.settings.dress])).toEqual([who, 'newar']);

  // Also in the middle of a walk. Afterwards one is back in the same break, in new clothes.
  await openBasantapur(page);
  await page.getByRole('button', { name: 'Start game' }).click();
  await waitForOrder(page);
  await page.keyboard.press('b');
  await page.getByRole('button', { name: /^On foot/ }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'My character' }).last().click();
  await page.getByRole('button', { name: 'Tamang', exact: true }).click();
  await page.keyboard.press('Escape');
  expect(await page.evaluate(() => [game.screen, game.explorer.person.kind.includes('tamang')])).toEqual(['paused', true]);
  await page.getByRole('button', { name: 'Resume' }).click();
  expect(await page.evaluate(() => game.screen)).toBe('walking');
  expect(problems).toEqual([]);
});

test('a shopkeeper tells the price, and the player buys or leaves', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/?debug');
  await openBasantapur(page);
  await page.evaluate(() => game.play({ money: 1000 }));
  await waitForOrder(page);
  await page.getByRole('button', { name: 'Take a break' }).click();
  await page.getByRole('button', { name: /^On foot/ }).click();
  // Right in front of the stall, without the way there.
  await page.evaluate(() => { const { x, z } = game.district.shops[1]; Object.assign(game.explorer.walker, { x, z }); });
  await page.getByRole('button', { name: /^Ask the shopkeeper/ }).click();
  const shop = page.getByRole('dialog', { name: 'At the market' });
  await expect(shop.locator('.market-says')).toContainText('Namaste!');
  await expect(shop.getByRole('button', { name: /^Buy/ })).toBeHidden();
  await shop.getByRole('button', { name: /bamboo flute/ }).click();
  await expect(shop.locator('.market-says')).toContainText('Yo 240 rupaiya ho');
  await shop.getByRole('button', { name: 'Ask for less' }).click();
  await expect(shop.locator('.market-says')).toContainText('190');
  await expect(shop.getByRole('button', { name: 'Ask for less' })).toBeHidden();
  await shot(page, 'market');
  await shop.getByRole('button', { name: /^Buy/ }).click();
  await expect(shop.locator('.market-money')).toHaveText('Rs. 810');
  await expect(shop.getByRole('button', { name: /bamboo flute/ })).toContainText('Yours');

  // Asking costs nothing.
  await shop.getByRole('button', { name: /puppet/ }).click();
  await page.keyboard.press('Escape');
  await expect(shop).toBeHidden();
  expect(await page.evaluate(() => [game.screen, game.economy.money])).toEqual(['walking', 810]);
  await page.getByRole('button', { name: 'Back to the stall' }).click();
  await waitForOrder(page);
  await shot(page, 'shelf');
  await page.reload();
  await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
  expect(await page.evaluate(() => { const { money, souvenirs } = game.save.loadProgress(); return { money, souvenirs }; })).toEqual({ money: 810, souvenirs: ['flute'] });
  expect(problems).toEqual([]);
});

test('Nepali guests speak Nepali with the meaning below, and tourists speak English', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/?debug');
  await page.getByRole('button', { name: 'Start game' }).click();
  await waitForOrder(page);
  const said = await page.evaluate(() => {
    const { type } = game.customers.current.customer, [text, small] = [document.querySelector('.speech')].flatMap((bubble) => [bubble.textContent, bubble.querySelector('small')?.textContent ?? null]);
    return { speaks: type.speaks, text, small };
  });
  if (said.speaks === 'ne') {
    expect(said.text).toMatch(/momo/i);
    expect(said.small).toBeTruthy();
  } else expect(said.small).toBe(null);
  expect(problems).toEqual([]);
});
