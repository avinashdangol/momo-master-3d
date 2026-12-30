import { expect, test } from '@playwright/test';
import { prepareAndSteam, primary, takeOutWhen, watchConsole } from './helpers.js';

const shot = (page, name) => page.screenshot({ path: `test-results/shots/${name}.png` });

test('a perfect plate with the mouse, then another plate, then restart', async ({ page }) => {
  const problems = watchConsole(page);
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Momo Master' })).toBeVisible();
  await page.waitForTimeout(500);
  await shot(page, '1-menu');
  await page.getByRole('button', { name: 'Start game' }).click();
  await page.waitForTimeout(500);
  await shot(page, '2-ingredients');
  await prepareAndSteam(page);
  await page.waitForTimeout(1500);
  await shot(page, '3-steaming');
  await takeOutWhen(page, 'Perfect');
  await expect(page.locator('.prompt')).toContainText('Perfect!');
  await page.waitForTimeout(500);
  await shot(page, '4-taken-out');
  await primary(page).click();
  await page.waitForTimeout(1200);
  await page.getByRole('button', { name: 'Add achar' }).click();
  await page.waitForTimeout(500);
  await shot(page, '5-plated');
  await primary(page).click();
  await page.waitForTimeout(700);
  await shot(page, '6-served');
  await expect(page.getByRole('heading', { name: 'Perfect plate!' })).toBeVisible();
  await expect(page.locator('.money')).toHaveText('Rs. 150');
  await shot(page, '7-result');

  await page.getByRole('button', { name: 'Cook another plate' }).click();
  await expect(page.locator('.money')).toHaveText('Rs. 150');
  await expect(page.locator('.prompt')).toHaveText('Pick the ingredients on the ticket');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Restart' }).click();
  await expect(page.locator('.money')).toHaveText('Rs. 0');
  expect(problems).toEqual([]);
});

test('keyboard only, with a mistake and no achar', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/');
  await page.keyboard.press('Enter');
  for (const key of ['4', '1', '2', '3']) await page.keyboard.press(key);
  await page.keyboard.down('Space');
  await expect(primary(page)).toHaveText('Fold momo', { timeout: 10_000 });
  await page.keyboard.up('Space');
  for (let i = 0; i < 5; i++) await page.keyboard.press('Space');
  await page.keyboard.press('Space');
  await expect(page.locator('.steam-state')).toHaveText('Good', { timeout: 30_000 });
  await page.keyboard.press('Space');
  await page.keyboard.press('Space');
  await page.keyboard.press('Space');
  await expect(page.getByRole('heading', { name: 'Needs practice' })).toBeVisible();
  await expect(page.locator('.money')).toHaveText('Rs. 90');
  expect(problems).toEqual([]);
});

test('pause freezes the steamer, and a forgotten steamer burns the momos', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Start game' }).click();
  await prepareAndSteam(page, { wrongFirst: true });
  await page.waitForTimeout(1500);
  await page.keyboard.press('Escape');
  const progress = () => page.locator('.marker').evaluate((marker) => marker.style.left);
  const before = await progress();
  await page.waitForTimeout(2500);
  expect(await progress()).toBe(before);
  await page.getByRole('button', { name: 'Resume' }).click();
  await takeOutWhen(page, 'Burnt');
  await page.waitForTimeout(500);
  await shot(page, '8-burnt');
  await primary(page).click();
  await page.getByRole('button', { name: 'Add achar' }).click();
  await primary(page).click();
  await expect(page.getByRole('heading', { name: 'Oh no, the momos!' })).toBeVisible();
  await expect(page.locator('.money')).toHaveText('Rs. 0');
  expect(problems).toEqual([]);
});

for (const [name, width, height] of [['phone', 390, 844], ['phone-landscape', 844, 390], ['tablet', 820, 1180], ['wide', 1920, 1080]]) {
  test(`layout fits on ${name}`, async ({ page }) => {
    const problems = watchConsole(page);
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.waitForTimeout(400);
    await shot(page, `size-${name}-menu`);
    await page.getByRole('button', { name: 'Start game' }).click();
    await page.waitForTimeout(400);
    await shot(page, `size-${name}`);
    for (const selector of ['.ticket', '.corner', '.panel']) {
      const box = await page.locator(selector).boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      expect(box.y + box.height).toBeLessThanOrEqual(height);
    }
    expect(problems).toEqual([]);
  });
}

test('the 3D objects can be clicked directly', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Start game' }).click();
  // Sweep the row of bowls until the label under the pointer says "Flour", like a player would.
  const label = page.locator('.object-label');
  let found = false;
  for (let y = 300; y <= 480 && !found; y += 15) {
    for (let x = 200; x <= 560 && !found; x += 20) {
      await page.mouse.move(x, y);
      await page.evaluate(() => new Promise(requestAnimationFrame));
      found = (await label.textContent()) === 'Flour' && (await label.evaluate((e) => e.classList.contains('visible')));
    }
  }
  expect(found).toBe(true);
  await page.mouse.down();
  await page.mouse.up();
  await expect(page.locator('.ticket-list li').first()).toHaveClass('done');
});
