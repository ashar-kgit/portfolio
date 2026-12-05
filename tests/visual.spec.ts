import { mkdirSync, writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { FIXED_NOW, pages, WAIT_UNTIL } from './pages';

for (const p of pages) {
  test(`visual: ${p.name}`, async ({ page }, info) => {
    await page.clock.setFixedTime(FIXED_NOW);
    await page.goto(p.path, { waitUntil: WAIT_UNTIL });
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${p.name}.png`, { fullPage: true });

    // Only reached when the diff passed. Read by scripts/record-audit.mjs.
    mkdirSync('test-results/visual', { recursive: true });
    writeFileSync(
      `test-results/visual/${info.project.name}-${p.name}.json`,
      JSON.stringify({ page: p.path, project: info.project.name, width: page.viewportSize()?.width }),
    );
  });
}
