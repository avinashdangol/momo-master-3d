import { expect, test } from '@playwright/test';
import { addSauce, pickFromTicket, primary, shot, takeOutWhen, waitForOrder, watchConsole } from './helpers.js';

async function continueWith(page, address, data) {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.addInitScript((progress) => {
    if (!localStorage.getItem('momo-master-3d/progress')) localStorage.setItem('momo-master-3d/progress', JSON.stringify({ version: 2, data: progress }));
  }, { money: 0, platesServed: 9, perfectPlates: 0, customersLost: 0, day: 2, city: 'kathmandu', levels: {}, ...data });
  await page.goto(address);
  await page.getByRole('button', { name: 'Continue' }).click();
}
test('buying in the shop costs money, changes the stall and is saved', async ({ page }) => {
  const problems = watchConsole(page);
  await continueWith(page, '/', { money: 1000 });
  await page.getByRole('button', { name: 'Shop' }).click();
  await page.getByRole('button', { name: 'Buy Better steamer' }).click();
  await page.getByRole('button', { name: 'Buy Chicken steam momo' }).click();
  await expect(page.locator('.shop-money')).toHaveText('You have Rs. 300');
  await expect(page.getByRole('button', { name: 'Buy Chicken jhol momo' })).toBeDisabled();
  await shot(page, 'shop');
  await page.keyboard.press('Escape');
  await expect(page.locator('.money')).toHaveText('Rs. 300');
  await page.reload();
  await expect(page.locator('.saved-note')).toContainText('Day 2, Rs. 300');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Shop' }).click();
  await expect(page.locator('.shop-row', { hasText: 'Chicken steam momo' }).getByRole('button')).toHaveText('Bought');
  expect(problems).toEqual([]);
});

test('new dishes can be cooked, with the sauce from the ticket', async ({ page }) => {
  test.setTimeout(240_000);
  const problems = watchConsole(page);
  await continueWith(page, '/?debug&speed=2', { levels: { chicken_momo: 1, jhol_momo: 1, veg_jhol_momo: 1, fried_momo: 1, steamer: 1, tea: 2 } });
  for (let plate = 0; plate < 3; plate++) {
    await pickFromTicket(page);
    const dish = await page.locator('.ticket-name').textContent();
    const sauce = await page.locator('.ticket-sauce').textContent();
    await primary(page).hover();
    await page.mouse.down();
    await expect(primary(page)).toHaveText('Fold momo', { timeout: 15_000 });
    await page.mouse.up();
    for (let i = 0; i < 5; i++) await primary(page).click();
    await expect(primary(page)).toHaveText(dish === 'Fried momo' ? 'Start frying' : 'Start steaming');
    await primary(page).click();
    await takeOutWhen(page, 'Perfect');
    await shot(page, `dish-${plate}-${dish}-out`);
    await primary(page).click();
    const choice = page.locator('.sauce-row').getByRole('button', { name: sauce });
    // The second plate gets its sauce with the number key shown on the button.
    if (plate === 1) await page.keyboard.press(await choice.locator('kbd').textContent({ timeout: 10_000 }));
    else await choice.click({ timeout: 10_000 });
    await expect(page.locator('.sauce-row')).toBeHidden();
    await page.waitForTimeout(700);
    await shot(page, `dish-${plate}-${dish}`);
    await primary(page).click();
    await expect(page.locator('.receipt-title')).toHaveText('Perfect plate!', { timeout: 20_000 });
  }
  expect(problems).toEqual([]);
});

test('helpers do the routine, the day ends, and the next one starts in Pokhara', async ({ page }) => {
  test.setTimeout(240_000);
  const problems = watchConsole(page);
  await continueWith(page, '/?debug&speed=4', { day: 4, money: 500, levels: { cook: 1, waiter: 1, tables: 1, pokhara: 1 } });
  await pickFromTicket(page);
  await takeOutWhen(page, 'Perfect');
  await expect(page.locator('.receipt-card')).toHaveClass(/visible/, { timeout: 20_000 });
  await expect(page.getByRole('heading', { name: 'Day 4 is done' })).toBeVisible({ timeout: 150_000 });
  await expect(page.locator('.summary-news')).toHaveText('Tomorrow is Dashain');
  await shot(page, 'summary');
  await page.getByRole('button', { name: 'Go to Pokhara' }).click();
  await page.getByRole('button', { name: 'Start day 5, Pokhara' }).click();
  await expect(page.locator('.event')).toHaveText('Happy Dashain!');
  await waitForOrder(page);
  await shot(page, 'pokhara');
  expect(problems).toEqual([]);
});

test('a stall in Chitwan is bought, and one travels from there to Namche', async ({ page }) => {
  test.setTimeout(150_000);
  const problems = watchConsole(page);
  await continueWith(page, '/?debug&speed=4', { day: 6, money: 12_500, levels: { pokhara: 1, namche: 1 } });
  await waitForOrder(page);
  await page.getByRole('button', { name: 'Shop' }).click();
  await page.getByRole('button', { name: 'Buy Stall in Chitwan' }).click();
  await shot(page, 'cities-shop');
  await page.getByRole('button', { name: 'Back to the stall' }).click();
  const closeUp = () => page.evaluate(() => { game.customers.stop(); game.clock.hour = 21; });
  for (const [day, city] of [[7, 'Chitwan'], [8, 'Namche']]) {
    await closeUp();
    await expect(page.getByRole('heading', { name: `Day ${day - 1} is done` })).toBeVisible({ timeout: 20_000 });
    await expect(page.locator('.summary-travel button')).toHaveCount(3);
    await page.locator('.summary-travel').getByRole('button', { name: city }).click();
    await shot(page, `cities-travel-${city}`);
    // Chitwan has a town to walk through, Namche not yet.
    await expect(page.getByRole('button', { name: 'Go out and relax' })).toBeVisible({ visible: city === 'Chitwan' });
    await page.getByRole('button', { name: `Start day ${day}, ${city}` }).click();
    await waitForOrder(page);
    await shot(page, city.toLowerCase());
  }
  expect(await page.evaluate(() => [game.street.userData.city, game.roadside.traffic.items.length])).toEqual(['namche', 0]);
  await page.reload();
  await page.getByRole('button', { name: 'Continue' }).click();
  expect(await page.evaluate(() => game.street.userData.city)).toBe('namche');
  expect(problems).toEqual([]);
});

test('the player answers a customer and serves a drink or side with the momo', async ({ page }) => {
  test.setTimeout(240_000);
  const problems = watchConsole(page);
  await continueWith(page, '/?debug&speed=2', { levels: { extra_tea: 1, extra_lassi: 1, cook: 1, tea: 2 } });
  await waitForOrder(page);
  const order = await page.locator('.speech').textContent();
  await expect(page.locator('.reply')).toHaveCount(3);
  await page.keyboard.press('q');
  await expect(page.locator('.speech')).not.toHaveText(order);
  await expect(page.locator('.replies')).toBeHidden();
  // Not everybody wants a drink, so serve until somebody does.
  const extra = page.locator('.ticket-extra');
  for (let plate = 0; plate < 8; plate++) {
    await pickFromTicket(page);
    const wanted = (await extra.isVisible()) ? await extra.textContent() : null;
    if (wanted) {
      const [other, key] = wanted === 'Lassi' ? ['Masala tea', '4'] : ['Lassi', '1'];
      await page.locator('.extra-row').getByRole('button', { name: other }).click({ timeout: 20_000 });
      await expect(page.locator('.toast')).toHaveText(`${other} is not on the ticket`);
      await page.keyboard.press(key);
      await expect(extra).toHaveClass(/done/);
      await expect(page.locator('.extra-row')).toBeHidden();
    }
    await takeOutWhen(page, 'Perfect');
    await primary(page).click();
    await addSauce(page);
    if (wanted) await shot(page, 'with-drink');
    await primary(page).click();
    if (!wanted) continue;
    await expect(page.locator('.receipt-card')).toContainText(`${wanted}Rs. `, { timeout: 20_000 });
    expect(problems).toEqual([]);
    return;
  }
  throw new Error('Nobody ordered a drink in 8 plates');
});

test('the menu lists every dish, and leads to the shop', async ({ page }) => {
  const problems = watchConsole(page);
  await continueWith(page, '/', { money: 1000 });
  await waitForOrder(page);
  await page.getByRole('button', { name: 'Menu' }).click();
  const dishes = page.locator('.board-group').first().locator('li');
  await expect(dishes).toHaveCount(10);
  await expect(dishes.first()).toContainText('Buff steam momo');
  await expect(dishes.nth(1)).toContainText('Buff jhol momo');
  await expect(page.locator('.board-group .locked').first()).toContainText('Unlock in the shop for Rs. 500');
  await shot(page, 'menu-board');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden();
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('dialog', { name: 'Menu' }).getByRole('button', { name: 'Shop' }).click();
  await page.getByRole('button', { name: 'Buy Chicken steam momo' }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(dishes.filter({ hasText: 'Chicken steam momo' })).not.toHaveClass(/locked/);
  expect(problems).toEqual([]);
});
