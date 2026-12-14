import { mkdirSync, writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { FIXED_NOW, pages, WAIT_UNTIL } from './pages';

for (const p of pages) {
  test(`visual: ${p.name}`, async ({ page }, info) => {
    await page.clock.setFixedTime(FIXED_NOW);
    await page.goto(p.path, { waitUntil: WAIT_UNTIL });
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${p.name}.png`, { fullPage: true });

    // The full-page tolerance (0.5% of a very tall page) can swallow small but important
    // changes such as the logo. The header is shared by every page, so diff it once, on its own.
    if (p.name === 'home') {
      await expect(page.locator('.site-header')).toHaveScreenshot('header.png');
      await expect(page.locator('#results')).toHaveScreenshot('results.png');
    }
    // Charts are small relative to a whole page, so diff them on their own too.
    if (await page.locator('.numbers').count()) {
      await expect(page.locator('.numbers')).toHaveScreenshot(`${p.name}-numbers.png`);
    }

    // Only reached when the diff passed. Read by scripts/record-audit.mjs.
    mkdirSync('test-results/visual', { recursive: true });
    writeFileSync(
      `test-results/visual/${info.project.name}-${p.name}.json`,
      JSON.stringify({ page: p.path, project: info.project.name, width: page.viewportSize()?.width }),
    );
  });
}
