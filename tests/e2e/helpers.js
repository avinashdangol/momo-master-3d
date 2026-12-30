import { expect } from '@playwright/test';

/** Records every console problem, so a test can fail on it. */
export function watchConsole(page) {
  const problems = [];
  page.on('console', (message) => {
    // Reading pixels for screenshots makes the graphics driver log performance notes. Those are not game bugs.
    if (/GL Driver Message|GPU stall/.test(message.text())) return;
    if (['error', 'warning'].includes(message.type())) problems.push(message.text());
  });
  page.on('pageerror', (error) => problems.push(String(error)));
  return problems;
}

export const primary = (page) => page.locator('.panel .primary');

export async function prepareAndSteam(page, { wrongFirst = false } = {}) {
  if (wrongFirst) {
    await page.getByRole('button', { name: 'Chicken' }).click();
    await expect(page.locator('.toast')).toHaveText('No chicken in this recipe');
  }
  for (const name of ['Flour', 'Vegetables', 'Spices']) await page.getByRole('button', { name }).click();
  await expect(primary(page)).toHaveText('Hold to mix');
  await primary(page).hover();
  await page.mouse.down();
  await expect(primary(page)).toHaveText('Fold momo', { timeout: 10_000 });
  await page.mouse.up();
  for (let i = 0; i < 5; i++) await primary(page).click();
  await expect(primary(page)).toHaveText('Start steaming');
  await primary(page).click();
}

export async function takeOutWhen(page, state) {
  await expect(page.locator('.steam-state')).toHaveText(state, { timeout: 45_000 });
  await primary(page).click();
}
