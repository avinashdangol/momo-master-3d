// Measures frame rate in Edge against the production build. Usage: node tests/measure-fps.mjs [address]
// Runs one page at a time on purpose: parallel pages share the graphics chip and spoil the numbers.
import { chromium } from '@playwright/test';

const address = process.argv[2] ?? 'http://127.0.0.1:4318';
const browser = await chromium.launch({ channel: 'msedge' });
for (const [name, viewport, deviceScaleFactor] of [
  ['1280x720', { width: 1280, height: 720 }, 1],
  ['1920x1080', { width: 1920, height: 1080 }, 1],
  ['phone size', { width: 390, height: 844 }, 3],
]) {
  const page = await browser.newPage({ viewport, deviceScaleFactor });
  await page.goto(`${address}/?debug`);
  await page.getByRole('button', { name: 'Start game' }).click();
  // Wait for the first customer's order, then a little longer for a steady reading.
  await page.waitForFunction(() => document.querySelector('.prompt').textContent.includes('Pick'), null, { timeout: 60_000 });
  await page.waitForTimeout(2500);
  const samples = [];
  for (let i = 0; i < 4; i++) {
    samples.push(await page.locator('.debug').textContent());
    await page.waitForTimeout(1050);
  }
  // Busiest moment: mixing animates the dough and redraws shadows every frame.
  for (const key of ['1', '2', '3']) await page.keyboard.press(key);
  await page.keyboard.down('Space');
  const busy = await page.evaluate(() => new Promise((resolve) => {
    const start = performance.now();
    let frames = 0;
    const count = () => (performance.now() - start < 1800 ? (frames++, requestAnimationFrame(count)) : resolve(Math.round(frames / 1.8)));
    requestAnimationFrame(count);
  }));
  await page.keyboard.up('Space');
  console.log(`${name}: ${samples.map((s) => parseInt(s, 10)).join(', ')} fps idle, ${busy} fps mixing | ${samples.at(-1)}`);
  await page.close();
}
await browser.close();
