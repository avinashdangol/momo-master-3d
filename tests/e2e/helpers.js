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
export const shot = (page, name) => page.screenshot({ path: `test-results/shots/${name}.png` });

export async function waitForOrder(page) {
  await expect(page.locator('.prompt')).toHaveText('Pick the ingredients on the ticket', { timeout: 30_000 });
}

export async function pickFromTicket(page) {
  await waitForOrder(page);
  for (const name of await page.locator('.ticket-list li').allTextContents()) await page.getByRole('button', { name, exact: true }).click();
}

/** Adds the sauce from the ticket. */
export async function addSauce(page) {
  const sauce = await page.locator('.ticket-sauce').textContent();
  await page.locator('.sauce-row').getByRole('button', { name: sauce }).click({ timeout: 10_000 });
}

export async function prepareAndSteam(page) {
  await waitForOrder(page);
  await pickFromTicket(page);
  await expect(primary(page)).toHaveText('Hold to mix');
  await primary(page).hover();
  await page.mouse.down();
  await expect(primary(page)).toHaveText('Fold momo', { timeout: 15_000 });
  await page.mouse.up();
  for (let i = 0; i < 5; i++) await primary(page).click();
  await expect(primary(page)).toHaveText('Start steaming');
  await primary(page).click();
}

export async function takeOutWhen(page, state) {
  // While hidden, the scale still shows the last plate.
  await expect(page.locator('.steam-state')).toBeVisible({ timeout: 60_000 });
  await expect(page.locator('.steam-state')).toHaveText(state, { timeout: 60_000 });
  await primary(page).click();
}
