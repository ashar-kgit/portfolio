import { mkdirSync, writeFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { FIXED_NOW, pages, WAIT_UNTIL } from './pages';

// WCAG 2.0/2.1/2.2 A + AA. color-contrast enforces 4.5:1 for body text.
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const p of pages) {
  test(`a11y: ${p.name}`, async ({ page }, info) => {
    await page.clock.setFixedTime(FIXED_NOW);
    await page.goto(p.path, { waitUntil: WAIT_UNTIL });
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();

    mkdirSync('test-results/axe', { recursive: true });
    writeFileSync(
      `test-results/axe/${info.project.name}-${p.name}.json`,
      JSON.stringify({ page: p.path, project: info.project.name, violations: results.violations.length, passes: results.passes.length }),
    );

    const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
    expect(summary, summary.join('\n')).toEqual([]);
  });
}

// Not a11y strictly, but it needs all three widths: the CV button must be on screen without scrolling.
for (const p of pages) {
  test(`cv button above the fold: ${p.name}`, async ({ page }) => {
    await page.goto(p.path);
    await expect(page.locator('.site-header a[data-cv="header"]')).toBeInViewport({ ratio: 1 });
  });
}
