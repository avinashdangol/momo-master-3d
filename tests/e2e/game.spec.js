import { expect, test } from '@playwright/test';
import { addSauce, prepareAndSteam, primary, shot, takeOutWhen, waitForOrder, watchConsole } from './helpers.js';

test('a customer orders, eats and pays, and progress is saved', async ({ page }) => {
  const problems = watchConsole(page);
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Continue' })).toBeHidden();
  await page.getByRole('button', { name: 'Start game' }).click();
  await expect(page.locator('.speech')).toHaveClass(/visible/, { timeout: 30_000 });
  await waitForOrder(page);
  await shot(page, '1-order');
  await prepareAndSteam(page);
  await takeOutWhen(page, 'Perfect');
  await expect(page.locator('.prompt')).toContainText('Perfect!');
  await primary(page).click();
  await addSauce(page);
  await primary(page).click();
  await expect(page.locator('.prompt')).toContainText('Served!');
  await page.waitForTimeout(1500);
  await shot(page, '3-eating');
  await expect(page.locator('.receipt-card')).toHaveClass(/visible/, { timeout: 20_000 });
  await expect(page.locator('.receipt-title')).toHaveText('Perfect plate!');
  await page.waitForTimeout(350);
  await shot(page, '4-paid');
  const money = await page.locator('.money').textContent();
  expect(Number(money.replace(/\D/g, ''))).toBeGreaterThanOrEqual(120);

  // The next customer comes without pressing anything, and a reload keeps the money.
  await waitForOrder(page);
  await page.reload();
  await expect(page.locator('.saved-note')).toHaveText(`Day 1, ${money}, 1 plates served`);
  await shot(page, '5-continue');
  await page.getByRole('button', { name: 'New game' }).click();
  await page.getByRole('button', { name: 'Keep my game' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.money')).toHaveText(money);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'New game' }).click();
  await page.getByRole('button', { name: 'Erase and start again' }).click();
  await expect(page.locator('.money')).toHaveText('Rs. 0');
  expect(problems).toEqual([]);
});

test('keyboard only, with a mistake and no achar', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Start game' })).toBeFocused({ timeout: 30_000 });
  await page.keyboard.press('Enter');
  await waitForOrder(page);
  const wanted = (await page.locator('.ticket-list li').allTextContents()).map((name) => ({ Flour: '1', Vegetables: '2', Spices: '3', Buffalo: '5' })[name]);
  const price = { 'Buff steam momo': 200, 'Buff jhol momo': 260, 'Veg steam momo': 120 }[await page.locator('.ticket-name').textContent()];
  for (const key of ['4', ...wanted]) await page.keyboard.press(key);
  await page.keyboard.down('Space');
  await expect(primary(page)).toHaveText('Fold momo', { timeout: 15_000 });
  await page.keyboard.up('Space');
  for (let i = 0; i < 6; i++) await page.keyboard.press('Space');
  await expect(page.locator('.steam-state')).toHaveText('Good', { timeout: 40_000 });
  await page.waitForTimeout(200);
  await shot(page, '2-temperature');
  for (let i = 0; i < 3; i++) await page.keyboard.press('Space');
  await expect(page.locator('.receipt-title')).toHaveText('Needs practice', { timeout: 20_000 });
  await expect(page.locator('.money')).toHaveText(`Rs. ${price - 30}`);
  expect(problems).toEqual([]);
});

test('pause freezes the steamer, and forgotten momos burn', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/?debug&speed=2');
  await page.getByRole('button', { name: 'Start game' }).click();
  await prepareAndSteam(page);
  await page.waitForTimeout(700);
  await page.keyboard.press('Escape');
  const temperature = () => page.locator('.temperature').textContent();
  const before = await temperature();
  expect(before).toMatch(/^\d+ °C$/);
  await page.waitForTimeout(1500);
  expect(await temperature()).toBe(before);
  await page.getByRole('button', { name: 'Resume' }).click();
  await takeOutWhen(page, 'Burnt');
  await primary(page).click();
  await addSauce(page);
  await primary(page).click();
  await expect(page.locator('.receipt-title')).toHaveText('Oh no, the momos!', { timeout: 20_000 });
  await expect(page.locator('.money')).toHaveText('Rs. 0');
  await shot(page, '6-burnt');
  expect(problems).toEqual([]);
});

test('a customer who waits too long leaves, and the next one comes', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/?debug&speed=8');
  await page.getByRole('button', { name: 'Start game' }).click();
  await waitForOrder(page);
  await page.getByRole('button', { name: 'Flour' }).click();
  await expect(page.locator('.patience-text')).toHaveText('About to leave!', { timeout: 40_000 });
  // At this speed the message is short, so look at every frame.
  await page.waitForFunction(() => document.querySelector('.prompt').textContent.includes('The customer had to go')
    && document.querySelector('.ticket').hidden, null, { timeout: 15_000 });
  await waitForOrder(page);
  await expect(page.locator('.ticket-list li.done')).toHaveCount(0);
  expect(problems).toEqual([]);
});

test('sound settings work and are remembered', async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByLabel('Street sounds').fill('20');
  await page.getByLabel('Mute all sound').check();
  await shot(page, '7-sound');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Start game' })).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByLabel('Street sounds')).toHaveValue('20');
  await expect(page.getByLabel('Mute all sound')).toBeChecked();
  expect(problems).toEqual([]);
});

for (const [name, width, height] of [['phone', 390, 844], ['phone-landscape', 844, 390], ['small-phone-landscape', 667, 331], ['tablet', 820, 1180], ['wide', 1920, 1080]]) {
  test(`layout fits on ${name}`, async ({ page }) => {
    const problems = watchConsole(page);
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.waitForTimeout(400);
    await shot(page, `size-${name}-menu`);
    await page.getByRole('button', { name: 'Start game' }).click();
    await waitForOrder(page);
    await shot(page, `size-${name}`);
    for (const selector of ['.ticket', '.corner', '.panel']) {
      const box = await page.locator(selector).boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      expect(box.y + box.height).toBeLessThanOrEqual(height);
    }
    if (height < 480) {
      // Held sideways, the buttons stand beside the counter and never on it.
      const panel = await page.locator('.panel').boundingBox(), ticket = await page.locator('.ticket').boundingBox(), facts = await page.locator('.corner').boundingBox();
      expect(panel.x).toBeGreaterThan(width * 0.55);
      expect(ticket.x + ticket.width).toBeLessThan(facts.x);
      expect(facts.y + facts.height).toBeLessThanOrEqual(panel.y);
    }
    expect(problems).toEqual([]);
  });
}

test('the 3D objects can be clicked directly', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Start game' }).click();
  await waitForOrder(page);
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

test.describe('on a phone, with touch only', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  test('a whole plate can be made, with neat folds', async ({ page }) => {
    const problems = watchConsole(page);
    await page.goto('/?debug');
    await page.getByRole('button', { name: 'Play upright' }).tap();
    await page.getByRole('button', { name: 'Start game' }).tap();
    await waitForOrder(page);
    // Everything that can be pressed is large enough for a fingertip.
    const small = await page.evaluate(() => [...document.querySelectorAll('button')].filter((button) => button.checkVisibility())
      .map((button) => [button.textContent, button.getBoundingClientRect()]).filter(([, { width, height }]) => width < 44 || height < 44).map(([text]) => text));
    expect(small).toEqual([]);
    for (const name of await page.locator('.ticket-list li').allTextContents()) await page.getByRole('button', { name, exact: true }).tap();
    const press = (down) => primary(page).dispatchEvent(down ? 'pointerdown' : 'pointerup', { isPrimary: true, button: 0, pointerType: 'touch', bubbles: true });
    await press(true);
    await expect(primary(page)).toHaveText('Fold momo', { timeout: 15_000 });
    await press(false);
    // Folds like somebody with good timing, in the page itself because test commands are slower than a finger.
    await page.evaluate(() => new Promise((done) => {
      const step = () => {
        const { cooking } = window.game;
        if (cooking.stage !== 'folding') return done();
        if (cooking.foldPosition > 0.45 && cooking.foldPosition < 0.6) cooking.fold();
        requestAnimationFrame(step);
      };
      step();
    }));
    expect(await page.evaluate(() => window.game.cooking.neatFolds)).toBe(5);
    await shot(page, 'phone-folded');
    await primary(page).tap();
    await expect(page.locator('.steam-state')).toHaveText('Perfect', { timeout: 60_000 });
    await primary(page).tap();
    await primary(page).tap();
    await page.locator('.sauce-row').getByRole('button', { name: await page.locator('.ticket-sauce').textContent() }).tap();
    await primary(page).tap();
    await expect(page.locator('.receipt-title')).toHaveText('Perfect plate!', { timeout: 20_000 });
    await shot(page, 'phone-paid');
    expect(problems).toEqual([]);
  });
});
